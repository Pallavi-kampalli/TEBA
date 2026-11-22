"""
Telangana Electricity Bill Assistant (TEBA)
Savings Goal Engine
Calculates the daily unit budget and monthly unit cap required to meet a target bill amount.
Strictly deterministic: Uses binary search with the official TGERC tariff engine. No LLM.
"""

from typing import Dict, Any, Optional
from backend.tariff_engine import calculate_supported_bill


def compute_savings_goal(
    target_bill: float,
    billing_days: int = 30,
    current_daily_units: Optional[float] = None,
    tariff_version_id: Optional[str] = None,
    gruha_jyothi_enrolled: bool = False,
) -> Dict[str, Any]:
    """
    Finds the maximum allowable units for a given billing cycle such that
    calculate_supported_bill(units)["net_supported_total"] <= target_bill.

    Returns the daily unit budget, monthly unit limit, slab breakdown,
    and required reduction from current usage if provided.
    """
    target = max(0.0, float(target_bill))
    days = max(1, int(billing_days))

    # Base minimum bill check: even for 0 units, fixed customer charges apply
    zero_calc = calculate_supported_bill(
        units=0.0,
        billing_days=days,
        tariff_version_id=tariff_version_id,
        gruha_jyothi_enrolled=gruha_jyothi_enrolled,
    )
    min_possible_bill = zero_calc["net_supported_total"]

    if target < min_possible_bill and not gruha_jyothi_enrolled:
        # User entered an amount less than minimum fixed charges
        return {
            "success": True,
            "target_bill": target,
            "billing_days": days,
            "achievable": False,
            "min_possible_bill": min_possible_bill,
            "message_en": f"Minimum statutory customer charge is ₹{min_possible_bill:.2f}. A bill below this amount is not achievable without subsidies.",
            "message_te": f"కనీస చట్టబద్ధమైన కస్టమర్ ఛార్జీ ₹{min_possible_bill:.2f}. రాయితీలు లేకుండా దీని కంటే తక్కువ బిల్లు సాధ్యం కాదు.",
            "max_units": 0.0,
            "daily_budget": 0.0,
        }

    # Special case: Target is ₹0 with Gruha Jyothi
    if target == 0.0 and gruha_jyothi_enrolled:
        max_units = 200.0
        daily_budget = round(max_units / days, 2)
        calc_at_cap = calculate_supported_bill(
            units=max_units,
            billing_days=days,
            tariff_version_id=tariff_version_id,
            gruha_jyothi_enrolled=True,
        )
        return {
            "success": True,
            "target_bill": 0.0,
            "billing_days": days,
            "achievable": True,
            "max_units": max_units,
            "daily_budget": daily_budget,
            "calculated_bill": calc_at_cap["net_supported_total"],
            "slab_category": calc_at_cap["assigned_slab_category"],
            "is_gruha_jyothi_zero": True,
            "message_en": f"Under Gruha Jyothi, keeping usage up to 200 units ({daily_budget} units/day) yields a ₹0 energy charge bill.",
            "message_te": f"గృహజ్యోతి కింద 200 యూనిట్ల లోపు ({daily_budget} యూనిట్లు/రోజు) వాడితే కరెంట్ వాడకం ఛార్జీలు పూర్తిగా ఉచితం.",
        }

    # Binary search to find max units matching target bill
    low = 0.0
    high = 2500.0  # High upper bound for residential
    best_units = 0.0
    best_calc = zero_calc

    for _ in range(40):  # 40 iterations yields extreme precision
        mid = round((low + high) / 2.0, 2)
        calc = calculate_supported_bill(
            units=mid,
            billing_days=days,
            tariff_version_id=tariff_version_id,
            gruha_jyothi_enrolled=gruha_jyothi_enrolled,
        )
        bill_val = calc["net_supported_total"]

        if bill_val <= target:
            best_units = mid
            best_calc = calc
            low = mid
        else:
            high = mid

    daily_budget = round(best_units / days, 2)

    # Reduction analysis if current daily usage is provided
    reduction_needed = 0.0
    reduction_pct = 0.0
    if current_daily_units and current_daily_units > daily_budget:
        reduction_needed = round(current_daily_units - daily_budget, 2)
        reduction_pct = round((reduction_needed / current_daily_units) * 100, 1)

    # Context message in both languages
    if reduction_needed > 0:
        msg_en = (
            f"To reach your target bill of ₹{target:.0f}, your daily usage budget is {daily_budget} units/day "
            f"(max {best_units:.0f} units for {days} days). Reduce daily usage by {reduction_needed} units/day ({reduction_pct}%)."
        )
        msg_te = (
            f"మీ లక్ష్య బిల్లు ₹{target:.0f} చేరడానికి, మీ రోజువారీ విద్యుత్ బడ్జెట్ {daily_budget} యూనిట్లు/రోజు "
            f"({days} రోజులకు గరిష్టంగా {best_units:.0f} యూనిట్లు). రోజుకు {reduction_needed} యూనిట్లు ({reduction_pct}%) తగ్గించుకోవాల్సి ఉంటుంది."
        )
    else:
        msg_en = (
            f"To keep your bill within ₹{target:.0f}, maintain daily usage under {daily_budget} units/day "
            f"({best_units:.0f} units for {days} days)."
        )
        msg_te = (
            f"మీ బిల్లు ₹{target:.0f} లోపు ఉండాలంటే, రోజువారీ వినియోగాన్ని {daily_budget} యూనిట్ల లోపు ఉంచండి "
            f"({days} రోజులకు {best_units:.0f} యూనిట్లు)."
        )

    return {
        "success": True,
        "target_bill": target,
        "billing_days": days,
        "achievable": True,
        "max_units": best_units,
        "daily_budget": daily_budget,
        "calculated_bill": best_calc["net_supported_total"],
        "slab_category": best_calc["assigned_slab_category"],
        "energy_charges": best_calc["energy_charges"],
        "customer_charges": best_calc["customer_charges"],
        "electricity_duty": best_calc["electricity_duty"],
        "current_daily_units": current_daily_units,
        "reduction_needed": reduction_needed,
        "reduction_pct": reduction_pct,
        "message_en": msg_en,
        "message_te": msg_te,
    }
