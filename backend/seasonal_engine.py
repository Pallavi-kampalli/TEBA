"""
Telangana Electricity Bill Assistant (TEBA)
Seasonal Baseline Engine
Compares current billing cycle with the same month in the previous year.
Strictly deterministic: Uses tariff engine and mathematical comparison, no LLM.
"""

from typing import Dict, Any, List, Optional
from datetime import datetime
import re
from backend.tariff_engine import calculate_supported_bill


MONTH_NAMES_EN = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
]

MONTH_NAMES_TE = [
    "జనవరి", "ఫిబ్రవరి", "మార్చి", "ఏప్రిల్", "మే", "జూన్",
    "జూలై", "ఆగస్టు", "సెప్టెంబర్", "అక్టోబర్", "నవంబర్", "డిసెంబర్"
]

SEASONS = {
    "summer": {
        "months": [3, 4, 5],
        "name_en": "Summer",
        "name_te": "వేసవి కాలం",
        "insight_en": "Summer months typically see higher electricity demand due to air conditioners, coolers, and refrigerators.",
        "insight_te": "వేసవి కాలంలో ఎయిర్ కండీషనర్లు, కూలర్లు మరియు ఫ్రిజ్‌ల వాడకం వల్ల విద్యుత్ వినియోగం సాధారణంగా ఎక్కువగా ఉంటుంది.",
    },
    "monsoon": {
        "months": [6, 7, 8, 9],
        "name_en": "Monsoon",
        "name_te": "వర్షాకాలం",
        "insight_en": "Monsoon season usage fluctuates with humidity, ceiling fan runtime, and intermittent cooling requirements.",
        "insight_te": "వర్షాకాలంలో తేమ శాతం మరియు ఫ్యాన్ల నిరంతర వాడకం ఆధారంగా విద్యుత్ వినియోగంలో హెచ్చుతగ్గులు ఉంటాయి.",
    },
    "post_monsoon": {
        "months": [10, 11],
        "name_en": "Post-Monsoon / Autumn",
        "name_te": "శరదృతువు",
        "insight_en": "Moderate weather season before winter; baseline usage reflects standard household appliances without heavy temperature control.",
        "insight_te": "శీతాకాలానికి ముందు ఆహ్లాదకరమైన వాతావరణం; భారీ కూలింగ్ పరికరాల అవసరం లేకుండా ప్రాథమిక గృహ పరికరాల వాడకం మాత్రమే ఉంటుంది.",
    },
    "winter": {
        "months": [12, 1, 2],
        "name_en": "Winter",
        "name_te": "శీతాకాలం",
        "insight_en": "Winter months typically have lower AC load, but water heaters (geysers) can drive significant morning peaks.",
        "insight_te": "శీతాకాలంలో AC వాడకం తక్కువగా ఉన్నప్పటికీ, గీజర్లు (వాటర్ హీటర్లు) ఉదయం పూట విద్యుత్ వినియోగాన్ని పెంచుతాయి.",
    },
}


def parse_month_year(date_or_month_str: str) -> Optional[tuple[int, int]]:
    """
    Attempts to extract (year, month) from various date formats:
    - YYYY-MM-DD
    - DD/MM/YYYY
    - "October 2026", "Oct 2026", "అక్టోబర్ 2026"
    """
    if not date_or_month_str:
        return None

    s = str(date_or_month_str).strip()

    # Try ISO date format YYYY-MM-DD
    iso_match = re.search(r'(\d{4})[-/](\d{1,2})[-/](\d{1,2})', s)
    if iso_match:
        return int(iso_match.group(1)), int(iso_match.group(2))

    # Try DD/MM/YYYY
    dmy_match = re.search(r'(\d{1,2})[-/](\d{1,2})[-/](\d{4})', s)
    if dmy_match:
        return int(dmy_match.group(3)), int(dmy_match.group(2))

    # Try Month Year text (English)
    for idx, mname in enumerate(MONTH_NAMES_EN, 1):
        if mname.lower() in s.lower() or mname[:3].lower() in s.lower():
            yr_match = re.search(r'\b(20\d{2})\b', s)
            yr = int(yr_match.group(1)) if yr_match else 2026
            return yr, idx

    # Try Month Year text (Telugu)
    for idx, mname in enumerate(MONTH_NAMES_TE, 1):
        if mname in s:
            yr_match = re.search(r'\b(20\d{2})\b', s)
            yr = int(yr_match.group(1)) if yr_match else 2026
            return yr, idx

    return None


def get_season_info(month: int) -> Dict[str, str]:
    for key, data in SEASONS.items():
        if month in data["months"]:
            return {
                "season_key": key,
                "season_name_en": data["name_en"],
                "season_name_te": data["name_te"],
                "season_insight_en": data["insight_en"],
                "season_insight_te": data["insight_te"],
            }
    return {
        "season_key": "general",
        "season_name_en": "Annual",
        "season_name_te": "వార్షిక",
        "season_insight_en": "Standard household energy consumption.",
        "season_insight_te": "సాధారణ గృహ విద్యుత్ వినియోగం.",
    }


def compute_seasonal_baseline_comparison(
    current_bill: Dict[str, Any],
    history: List[Dict[str, Any]],
    use_mock_if_missing: bool = False
) -> Dict[str, Any]:
    """
    Compares the current bill with the same calendar month of the prior year.
    If no prior year bill exists in history:
      - If use_mock_if_missing is False: returns has_baseline: False
      - If use_mock_if_missing is True: generates a synthetic baseline for demonstration.
    """
    cur_date_str = current_bill.get("bill_date") or current_bill.get("month") or "2026-10-15"
    parsed_cur = parse_month_year(cur_date_str) or (2026, 10)
    cur_year, cur_month = parsed_cur

    cur_units = float(current_bill.get("units_consumed") or current_bill.get("units") or 142.0)
    cur_days = max(1, int(current_bill.get("billing_days") or current_bill.get("days") or 30))
    cur_total = float(current_bill.get("total_amount_payable") or current_bill.get("total") or 640.0)

    target_year = cur_year - 1
    target_month = cur_month

    # Look for matching month in prior year
    matched_prior_bill = None
    for item in history:
        item_date_str = item.get("bill_date") or item.get("month") or ""
        parsed_item = parse_month_year(item_date_str)
        if parsed_item:
            i_year, i_month = parsed_item
            if i_year == target_year and i_month == target_month:
                matched_prior_bill = item
                break

    if not matched_prior_bill and use_mock_if_missing:
        # Realistic seasonal baseline for demonstration: ~10% lower consumption in previous year
        mock_units = round(cur_units * 0.91, 1)
        mock_days = cur_days
        mock_calc = calculate_supported_bill(units=mock_units, billing_days=mock_days)
        matched_prior_bill = {
            "month": f"{MONTH_NAMES_EN[target_month - 1]} {target_year}",
            "month_te": f"{MONTH_NAMES_TE[target_month - 1]} {target_year}",
            "units": mock_units,
            "days": mock_days,
            "total": mock_calc["net_supported_total"],
            "bill_date": f"{target_year}-{target_month:02d}-15",
            "is_simulated_baseline": True,
        }

    if not matched_prior_bill:
        month_label_en = f"{MONTH_NAMES_EN[cur_month - 1]} {target_year}"
        month_label_te = f"{target_year} {MONTH_NAMES_TE[cur_month - 1]}"
        return {
            "has_baseline": False,
            "current_month_name_en": f"{MONTH_NAMES_EN[cur_month - 1]} {cur_year}",
            "current_month_name_te": f"{cur_year} {MONTH_NAMES_TE[cur_month - 1]}",
            "searched_baseline_month_en": month_label_en,
            "searched_baseline_month_te": month_label_te,
            "message_en": f"No billing record found for {month_label_en} to compare seasonal baseline.",
            "message_te": f"సీజనల్ బేస్‌లైన్ పోల్చడానికి {month_label_te} నెలకు సంబంధించిన బిల్లు రికార్డు అందుబాటులో లేదు.",
            "can_enable_sample": True,
        }

    prior_units = float(matched_prior_bill.get("units_consumed") or matched_prior_bill.get("units") or 0.0)
    prior_days = max(1, int(matched_prior_bill.get("billing_days") or matched_prior_bill.get("days") or 30))
    prior_total = float(matched_prior_bill.get("total_amount_payable") or matched_prior_bill.get("total") or 0.0)

    units_diff = round(cur_units - prior_units, 1)
    units_pct_change = round((units_diff / prior_units * 100), 1) if prior_units > 0 else 0.0

    total_diff = round(cur_total - prior_total, 2)
    total_pct_change = round((total_diff / prior_total * 100), 1) if prior_total > 0 else 0.0

    cur_daily = round(cur_units / cur_days, 2)
    prior_daily = round(prior_units / prior_days, 2)
    daily_diff = round(cur_daily - prior_daily, 2)

    season_info = get_season_info(cur_month)

    # Human-readable summary in both languages
    if units_diff > 0:
        summary_en = (
            f"Compared to the same month last year ({MONTH_NAMES_EN[cur_month - 1]} {target_year}), "
            f"your household consumed {abs(units_diff):.0f} more units ({abs(units_pct_change):.1f}% higher). "
            f"Bill difference: +₹{abs(total_diff):.2f}."
        )
        summary_te = (
            f"గతేడాది ఇదే నెల ({target_year} {MONTH_NAMES_TE[cur_month - 1]})తో పోలిస్తే, "
            f"మీ ఇంట్లో {abs(units_diff):.0f} యూనిట్లు ఎక్కువ ఖర్చయ్యాయి ({abs(units_pct_change):.1f}% పెరుగుదల). "
            f"బిల్లు వ్యత్యాసం: +₹{abs(total_diff):.2f}."
        )
    elif units_diff < 0:
        summary_en = (
            f"Great news! Compared to the same month last year ({MONTH_NAMES_EN[cur_month - 1]} {target_year}), "
            f"your household saved {abs(units_diff):.0f} units ({abs(units_pct_change):.1f}% reduction). "
            f"Bill savings: ₹{abs(total_diff):.2f}."
        )
        summary_te = (
            f"శుభవార్త! గతేడాది ఇదే నెల ({target_year} {MONTH_NAMES_TE[cur_month - 1]})తో పోలిస్తే, "
            f"మీ ఇంట్లో {abs(units_diff):.0f} యూనిట్లు ఆదా అయ్యాయి ({abs(units_pct_change):.1f}% తగ్గుదల). "
            f"బిల్లు ఆదా: ₹{abs(total_diff):.2f}."
        )
    else:
        summary_en = f"Your electricity consumption is identical to the same month last year ({MONTH_NAMES_EN[cur_month - 1]} {target_year})."
        summary_te = f"మీ విద్యుత్ వినియోగం గతేడాది ఇదే నెల ({target_year} {MONTH_NAMES_TE[cur_month - 1]})తో సమానంగా ఉంది."

    return {
        "has_baseline": True,
        "is_simulated": matched_prior_bill.get("is_simulated_baseline", False),
        "season_info": season_info,
        "current": {
            "month_label_en": f"{MONTH_NAMES_EN[cur_month - 1]} {cur_year}",
            "month_label_te": f"{cur_year} {MONTH_NAMES_TE[cur_month - 1]}",
            "units": cur_units,
            "days": cur_days,
            "total": cur_total,
            "daily_avg": cur_daily,
        },
        "baseline": {
            "month_label_en": f"{MONTH_NAMES_EN[cur_month - 1]} {target_year}",
            "month_label_te": f"{target_year} {MONTH_NAMES_TE[cur_month - 1]}",
            "units": prior_units,
            "days": prior_days,
            "total": prior_total,
            "daily_avg": prior_daily,
        },
        "comparison": {
            "units_diff": units_diff,
            "units_pct_change": units_pct_change,
            "total_diff": total_diff,
            "total_pct_change": total_pct_change,
            "daily_diff": daily_diff,
            "is_higher": units_diff > 0,
            "is_lower": units_diff < 0,
            "is_equal": units_diff == 0,
        },
        "summary_en": summary_en,
        "summary_te": summary_te,
    }
