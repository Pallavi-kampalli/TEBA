"""
Telangana Electricity Bill Assistant (TEBA)
Consumption Trend & Responsible Forecasting Engine (See it coming)
Compliant with SRS FR-FOR-01 to FR-FOR-12, BR-01, BR-04, BR-09.
"""

from typing import List, Dict, Any, Optional
import statistics
from backend.tariff_engine import calculate_supported_bill
from backend.config import SYSTEM_CONFIG


def generate_forecast(
    history: List[Dict[str, Any]],
    forecast_days: int = 30,
    tariff_version_id: Optional[str] = None,
    gruha_jyothi_enrolled: bool = False
) -> Dict[str, Any]:
    """
    Computes consumption trend and responsible range forecast (lower, central, upper).
    Requires at least N_min historical cycles (FR-FOR-02, FR-FOR-03).
    """
    n_min = SYSTEM_CONFIG["min_forecast_cycles"]
    num_cycles = len(history)

    # FR-FOR-01: Consumption Trend
    trend_points = []
    for item in history:
        units = float(item.get("units_consumed", 0.0))
        days = max(1, int(item.get("billing_days", 30)))
        total = float(item.get("total_amount_payable", 0.0))
        date_str = item.get("bill_date", "Unknown")
        daily = round(units / days, 2)
        trend_points.append({
            "date": date_str,
            "units": units,
            "days": days,
            "daily_avg": daily,
            "total": total
        })

    # FR-FOR-03: Abstain if insufficient history
    if num_cycles < n_min:
        return {
            "can_forecast": False,
            "history_length": num_cycles,
            "required_cycles": n_min,
            "trend": trend_points,
            "message_te": (
                f"విశ్వసనీయమైన అంచనా కోసం కనీసం {n_min} నెలల బిల్లుల వివరాలు అవసరం "
                f"(ప్రస్తుతం {num_cycles} మాత్రమే ఉన్నాయి). మరింత ఖచ్చితమైన అంచనా కోసం దయచేసి మునుపటి బిల్లును కూడా అప్‌లోడ్ చేయండి."
            ),
            "message_en": (
                f"A reliable forecast requires at least {n_min} billing cycles "
                f"(currently only {num_cycles} available). Please upload an earlier bill to enable forecasting."
            )
        }

    # Statistical baseline (FR-FOR-07)
    daily_averages = [pt["daily_avg"] for pt in trend_points]
    mean_daily = statistics.mean(daily_averages)
    
    if len(daily_averages) >= 2:
        std_daily = statistics.stdev(daily_averages)
    else:
        std_daily = mean_daily * 0.12  # 12% heuristic fallback for minimal data

    # 1 standard error band for 80% confidence interval
    lower_daily = max(0.5, mean_daily - 1.28 * (std_daily / (len(daily_averages) ** 0.5)))
    upper_daily = mean_daily + 1.28 * (std_daily / (len(daily_averages) ** 0.5))

    lower_units = round(lower_daily * forecast_days, 1)
    central_units = round(mean_daily * forecast_days, 1)
    upper_units = round(upper_daily * forecast_days, 1)

    # Compute bills deterministically through the tariff engine (FR-FOR-05)
    lower_calc = calculate_supported_bill(
        units=lower_units,
        billing_days=forecast_days,
        tariff_version_id=tariff_version_id,
        gruha_jyothi_enrolled=gruha_jyothi_enrolled
    )
    central_calc = calculate_supported_bill(
        units=central_units,
        billing_days=forecast_days,
        tariff_version_id=tariff_version_id,
        gruha_jyothi_enrolled=gruha_jyothi_enrolled
    )
    upper_calc = calculate_supported_bill(
        units=upper_units,
        billing_days=forecast_days,
        tariff_version_id=tariff_version_id,
        gruha_jyothi_enrolled=gruha_jyothi_enrolled
    )

    # Plain text explanation of forecast (FR-FOR-06, FR-FOR-10)
    summary_te = (
        f"మునుపటి {num_cycles} నెలల వినియోగం ఆధారంగా, వచ్చే నెల సుమారు {forecast_days} రోజులకు "
        f"మీ వినియోగం {lower_units:.0f} నుండి {upper_units:.0f} యూనిట్లు ఉండే అవకాశం ఉంది. "
        f"అంచనా బిల్లు మొత్తం: ₹{lower_calc['net_supported_total']:.0f} నుండి ₹{upper_calc['net_supported_total']:.0f} "
        f"(సగటు అంచనా: ₹{central_calc['net_supported_total']:.0f})."
    )
    summary_en = (
        f"Based on your past {num_cycles} cycles, over {forecast_days} days your estimated consumption is "
        f"between {lower_units:.0f} and {upper_units:.0f} units. "
        f"Estimated bill range: ₹{lower_calc['net_supported_total']:.0f} to ₹{upper_calc['net_supported_total']:.0f} "
        f"(central estimate: ₹{central_calc['net_supported_total']:.0f})."
    )

    return {
        "can_forecast": True,
        "history_length": num_cycles,
        "trend": trend_points,
        "assumptions": {
            "forecast_days": forecast_days,
            "mean_daily_units": round(mean_daily, 2),
            "std_daily_units": round(std_daily, 2),
            "tariff_version": central_calc["tariff_version_id"],
            "gruha_jyothi_considered": gruha_jyothi_enrolled
        },
        "range": {
            "units": {
                "lower": lower_units,
                "central": central_units,
                "upper": upper_units
            },
            "bill_amount": {
                "lower": lower_calc["net_supported_total"],
                "central": central_calc["net_supported_total"],
                "upper": upper_calc["net_supported_total"]
            }
        },
        "summary_te": summary_te,
        "summary_en": summary_en,
        "breakdown_central": central_calc
    }


def simulate_what_if_scenario(
    base_daily_units: float,
    percentage_change: float = 0.0,
    absolute_daily_change: float = 0.0,
    billing_days: int = 30,
    tariff_version_id: Optional[str] = None,
    gruha_jyothi_enrolled: bool = False
) -> Dict[str, Any]:
    """
    Simulates what-if scenario (FR-FOR-08) and recomputes the expected bill deterministically.
    Labelled strictly as a scenario, not a guarantee or prediction.
    """
    if percentage_change != 0.0:
        new_daily = max(0.1, base_daily_units * (1.0 + percentage_change / 100.0))
    else:
        new_daily = max(0.1, base_daily_units + absolute_daily_change)

    simulated_units = round(new_daily * billing_days, 1)
    base_units = round(base_daily_units * billing_days, 1)

    base_calc = calculate_supported_bill(
        units=base_units,
        billing_days=billing_days,
        tariff_version_id=tariff_version_id,
        gruha_jyothi_enrolled=gruha_jyothi_enrolled
    )
    sim_calc = calculate_supported_bill(
        units=simulated_units,
        billing_days=billing_days,
        tariff_version_id=tariff_version_id,
        gruha_jyothi_enrolled=gruha_jyothi_enrolled
    )

    bill_delta = round(sim_calc["net_supported_total"] - base_calc["net_supported_total"], 2)

    return {
        "scenario_type": "USER_SIMULATION",
        "base_units": base_units,
        "simulated_units": simulated_units,
        "base_daily": round(base_daily_units, 2),
        "simulated_daily": round(new_daily, 2),
        "percentage_change": round(percentage_change, 1),
        "billing_days": billing_days,
        "base_bill": base_calc["net_supported_total"],
        "simulated_bill": sim_calc["net_supported_total"],
        "estimated_savings_or_cost": abs(bill_delta),
        "is_saving": bill_delta < 0,
        "simulated_slab": sim_calc["assigned_slab_category"],
        "message_te": (
            f"మీరు రోజువారీ వినియోగాన్ని {new_daily:.1f} యూనిట్లకు సర్దుబాటు చేస్తే, "
            f"నెలవారీ బిల్లు సుమారు ₹{sim_calc['net_supported_total']:.2f} అవుతుంది "
            f"(వ్యత్యాసం: ₹{abs(bill_delta):.2f})."
        ),
        "message_en": (
            f"If daily usage is adjusted to {new_daily:.1f} units/day, "
            f"estimated bill is ₹{sim_calc['net_supported_total']:.2f} "
            f"({ 'Savings of' if bill_delta < 0 else 'Additional cost of' } ₹{abs(bill_delta):.2f})."
        )
    }
