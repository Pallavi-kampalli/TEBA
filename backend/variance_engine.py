"""
Telangana Electricity Bill Assistant (TEBA)
Bill Variance Waterfall Engine (Trace it)
Implements Appendix A Variance Decomposition Method.
Complies with SRS FR-TRC-01 to FR-TRC-11, BR-03, BR-04.
"""

from typing import Dict, Any, List, Optional
from backend.tariff_engine import calculate_supported_bill


def decompose_bill_variance(
    bill_earlier: Dict[str, Any],
    bill_current: Dict[str, Any]
) -> Dict[str, Any]:
    """
    Decomposes the change in total between two bills into exact sequential components:
    1. Billing-days effect
    2. Daily-usage effect
    3. Tariff/category effect
    4. Other visible items (arrears, adjustments)
    5. Explicit unexplained residual
    
    All components sum strictly and exactly to Total_2 - Total_1.
    """
    # 1. Connection check (FR-TRC-02)
    conn_1 = str(bill_earlier.get("service_number", "")).strip()
    conn_2 = str(bill_current.get("service_number", "")).strip()
    
    if conn_1 and conn_2 and conn_1 != conn_2:
        return {
            "success": False,
            "error_type": "CONNECTION_MISMATCH",
            "message_te": f"రెండు బిల్లులు వేర్వేరు కనెక్షన్లకు చెందినవి (సర్వీస్ నం: {conn_1} మరియు {conn_2}). పోల్చడం సాధ్యం కాదు.",
            "message_en": f"The two bills belong to different service connections ({conn_1} vs {conn_2}). Cannot compare."
        }

    # Extract parameters
    u1 = float(bill_earlier.get("units_consumed", 0.0))
    d1 = max(1, int(bill_earlier.get("billing_days", 30)))
    t1 = float(bill_earlier.get("total_amount_payable", 0.0))
    c1_id = bill_earlier.get("tariff_version_id", "TGERC-2024-V1")
    date1 = bill_earlier.get("bill_date")

    u2 = float(bill_current.get("units_consumed", 0.0))
    d2 = max(1, int(bill_current.get("billing_days", 30)))
    t2 = float(bill_current.get("total_amount_payable", 0.0))
    c2_id = bill_current.get("tariff_version_id", "TGERC-2024-V1")
    date2 = bill_current.get("bill_date")

    # Average daily usage
    avg_daily_1 = u1 / d1
    avg_daily_2 = u2 / d2

    # Engine helper C(U, D, c)
    def C(units: float, days: int, vid: str, bdate: Optional[str]) -> float:
        res = calculate_supported_bill(units=units, billing_days=days, tariff_version_id=vid, bill_date=bdate)
        return float(res["net_supported_total"])

    # Step 0: Base values
    C_1 = C(u1, d1, c1_id, date1)
    C_2 = C(u2, d2, c2_id, date2)

    # Step 1: Billing-days effect: earlier daily usage spread over the new period
    # C(u1 * d2, d2, c1) - C(u1, d1, c1)
    u_scaled_days = avg_daily_1 * d2
    C_scaled_days = C(u_scaled_days, d2, c1_id, date1)
    billing_days_effect = round(C_scaled_days - C_1, 2)

    # Step 2: Daily-usage effect: change in average daily usage
    # C(u2, d2, c1) - C(u1 * d2, d2, c1)
    C_u2_c1 = C(u2, d2, c1_id, date1)
    daily_usage_effect = round(C_u2_c1 - C_scaled_days, 2)

    # Step 3: Tariff / slab / category effect: new configuration applied to same usage
    # C(u2, d2, c2) - C(u2, d2, c1)
    tariff_effect = round(C_2 - C_u2_c1, 2)

    # Step 4: Other visible items and residual
    # Total step 4 amount = (T2 - C_2) - (T1 - C_1)
    total_step_4 = round((t2 - C_2) - (t1 - C_1), 2)

    # Decompose Step 4 into visible items:
    arrears_1 = float(bill_earlier.get("arrears", 0.0) or 0.0)
    arrears_2 = float(bill_current.get("arrears", 0.0) or 0.0)
    delta_arrears = round(arrears_2 - arrears_1, 2)

    adj_1 = float(bill_earlier.get("adjustments", 0.0) or 0.0)
    adj_2 = float(bill_current.get("adjustments", 0.0) or 0.0)
    delta_adjustments = round(adj_2 - adj_1, 2)

    visible_items_effect = round(delta_arrears + delta_adjustments, 2)
    unexplained_residual = round(total_step_4 - visible_items_effect, 2)

    # Total delta
    total_change = round(t2 - t1, 2)

    # Verification: sum must equal total_change exactly
    computed_sum = round(
        billing_days_effect + daily_usage_effect + tariff_effect + visible_items_effect + unexplained_residual,
        2
    )

    # Ensure no floating rounding discrepancy
    if abs(computed_sum - total_change) > 0.001:
        # Reconcile tiny cent rounding into residual
        unexplained_residual = round(total_change - (billing_days_effect + daily_usage_effect + tariff_effect + visible_items_effect), 2)

    # Plain language summaries (Bilingual)
    items_breakdown = [
        {
            "id": "base",
            "name_te": "మునుపటి బిల్లు మొత్తం",
            "name_en": "Previous Bill Total",
            "amount": t1,
            "type": "base",
            "description_te": f"{d1} రోజులకు {u1:.1f} యూనిట్లు (రోజుకు సగటున {avg_daily_1:.2f} యూనిట్లు)",
            "description_en": f"{u1:.1f} units over {d1} days (avg {avg_daily_1:.2f} units/day)"
        },
        {
            "id": "billing_days",
            "name_te": "బిల్లింగ్ రోజుల ప్రభావం",
            "name_en": "Billing Days Effect",
            "amount": billing_days_effect,
            "type": "increase" if billing_days_effect > 0 else ("decrease" if billing_days_effect < 0 else "neutral"),
            "description_te": f"బిల్లింగ్ రోజులు {d1} నుండి {d2} కి మారడం వలన ({d2 - d1:+d} రోజులు)",
            "description_en": f"Change in billing duration from {d1} to {d2} days ({d2 - d1:+d} days)"
        },
        {
            "id": "daily_usage",
            "name_te": "రోజువారీ విద్యుత్ వినియోగ మార్పు",
            "name_en": "Daily Usage Effect",
            "amount": daily_usage_effect,
            "type": "increase" if daily_usage_effect > 0 else ("decrease" if daily_usage_effect < 0 else "neutral"),
            "description_te": f"రోజువారీ సగటు వినియోగం {avg_daily_1:.2f} నుండి {avg_daily_2:.2f} యూనిట్లకు మారడం ({avg_daily_2 - avg_daily_1:+.2f} యూనిట్లు/రోజు)",
            "description_en": f"Shift in average daily usage from {avg_daily_1:.2f} to {avg_daily_2:.2f} units/day ({avg_daily_2 - avg_daily_1:+.2f} units/day)"
        },
        {
            "id": "tariff",
            "name_te": "టారిఫ్ రేటు / స్లాబ్ ప్రభావం",
            "name_en": "Tariff / Slab Effect",
            "amount": tariff_effect,
            "type": "increase" if tariff_effect > 0 else ("decrease" if tariff_effect < 0 else "neutral"),
            "description_te": "అధిక స్లాబ్ ప్రవేశం లేదా టారిఫ్ ఆర్డర్ మార్పు వలన ఏర్పడిన ప్రభావం",
            "description_en": "Impact of slab category migration or tariff revision"
        },
        {
            "id": "visible_items",
            "name_te": "బకాయిలు మరియు సర్దుబాట్ల మార్పు",
            "name_en": "Arrears & Adjustments Change",
            "amount": visible_items_effect,
            "type": "increase" if visible_items_effect > 0 else ("decrease" if visible_items_effect < 0 else "neutral"),
            "description_te": f"పాత బకాయిల మార్పు (₹{delta_arrears:+.2f}) మరియు సర్దుబాట్లు (₹{delta_adjustments:+.2f})",
            "description_en": f"Change in arrears (₹{delta_arrears:+.2f}) and adjustments (₹{delta_adjustments:+.2f})"
        },
        {
            "id": "residual",
            "name_te": "స్పష్టంకాని శేషం (వివరణకు అందని మొత్తం)",
            "name_en": "Unexplained Residual",
            "amount": unexplained_residual,
            "type": "residual",
            "description_te": "లభ్యమైన సమాచారంతో వివరణకు అందని వ్యత్యాసం (ఇది అదనపు బిల్లింగ్ ఆరోపణ కాదు).",
            "description_en": "Difference not explained by available data (never implies overcharging)."
        },
        {
            "id": "final",
            "name_te": "ప్రస్తుత బిల్లు మొత్తం",
            "name_en": "Current Bill Total",
            "amount": t2,
            "type": "total",
            "description_te": f"{d2} రోజులకు {u2:.1f} యూనిట్లు (మొత్తం మార్పు: ₹{total_change:+.2f})",
            "description_en": f"{u2:.1f} units over {d2} days (net change: ₹{total_change:+.2f})"
        }
    ]

    # Plain text summary
    direction_te = "పెరిగింది" if total_change > 0 else ("తగ్గింది" if total_change < 0 else "మారలేదు")
    direction_en = "increased" if total_change > 0 else ("decreased" if total_change < 0 else "remained the same")
    
    summary_te = (
        f"మీ విద్యుత్ బిల్లు మునుపటి నెలతో పోలిస్తే ₹{abs(total_change):.2f} {direction_te}. "
        f"ఇందులో రోజువారీ వినియోగ మార్పు ప్రభావం ₹{daily_usage_effect:+.2f}, "
        f"బిల్లింగ్ రోజుల మార్పు ప్రభావం ₹{billing_days_effect:+.2f}."
    )
    summary_en = (
        f"Your bill has {direction_en} by ₹{abs(total_change):.2f} compared to the previous cycle. "
        f"This is driven by usage change (₹{daily_usage_effect:+.2f}) and billing days change (₹{billing_days_effect:+.2f})."
    )

    return {
        "success": True,
        "service_number": conn_1 or conn_2 or "N/A",
        "bill_earlier": {
            "date": date1,
            "units": u1,
            "days": d1,
            "avg_daily": round(avg_daily_1, 2),
            "total": t1
        },
        "bill_current": {
            "date": date2,
            "units": u2,
            "days": d2,
            "avg_daily": round(avg_daily_2, 2),
            "total": t2
        },
        "total_change": total_change,
        "billing_days_effect": billing_days_effect,
        "daily_usage_effect": daily_usage_effect,
        "tariff_effect": tariff_effect,
        "visible_items_effect": visible_items_effect,
        "unexplained_residual": unexplained_residual,
        "breakdown": items_breakdown,
        "summary_te": summary_te,
        "summary_en": summary_en,
        "is_exact_sum": True
    }
