"""
Telangana Electricity Bill Assistant (TEBA)
Provenance-Checked Bilingual Explanation Engine (Explain it)
Compliant with SRS FR-EXP-01 to FR-EXP-12, FR-LNG-01 to FR-LNG-09, BR-02, BR-12, AT-06, AT-15.
"""

from typing import Dict, Any, List, Set, Optional, Tuple
import re

# Curated Approved Telugu Glossary (FR-EXP-02, FR-LNG-02)
TELUGU_GLOSSARY: Dict[str, Dict[str, str]] = {
    "energy_charges": {
        "term_te": "విద్యుత్ వినియోగ ఛార్జీలు",
        "term_en": "Energy Charges",
        "desc_te": "మీరు నెలలో వినియోగించిన యూనిట్లకు (kWh) టారిఫ్ స్లాబ్ ప్రకారం విధించే ప్రాథమిక ఛార్జీ.",
        "desc_en": "The consumption-based charge per unit (kWh) calculated as per TGERC slab rates."
    },
    "customer_charges": {
        "term_te": "మీటర్ సర్వీస్ ఛార్జీలు",
        "term_en": "Fixed Charges",
        "desc_te": "మీటర్ నిర్వహణ మరియు విద్యుత్ లైన్ల భద్రత కోసం ప్రతినెలా చెల్లించవలసిన స్థిరమైన మొత్తం.",
        "desc_en": "Fixed monthly service charge for meter maintenance and distribution infrastructure."
    },
    "electricity_duty": {
        "term_te": "ప్రభుత్వ విద్యుత్ పన్ను",
        "term_en": "Electricity Duty",
        "desc_te": "తెలంగాణ ప్రభుత్వం నిర్ణయించిన సుంకం (ప్రతి యూనిట్‌కు 6 పైసలు).",
        "desc_en": "State statutory duty levied at 6 paise per unit consumed."
    },
    "units_consumed": {
        "term_te": "వినియోగించిన యూనిట్లు",
        "term_en": "Units Consumed",
        "desc_te": "ఈ బిల్లింగ్ కాలంలో మీ గృహంలో ఖర్చయిన మొత్తం విద్యుత్ పరిమాణం.",
        "desc_en": "Total electricity consumed in kiloWatt-hours (kWh) during this billing cycle."
    },
    "billing_period": {
        "term_te": "బిల్లింగ్ కాలం (రోజులు)",
        "term_en": "Billing Period",
        "desc_te": "మునుపటి మీటర్ రీడింగ్ నుండి ప్రస్తుత రీడింగ్ వరకు గల రోజుల సంఖ్య.",
        "desc_en": "The exact number of days between previous and current meter readings."
    },
    "subsidy": {
        "term_te": "ప్రభుత్వ రాయితీ (గృహజ్యోతి)",
        "term_en": "Govt Subsidy (Gruha Jyothi)",
        "desc_te": "తెలంగాణ ప్రభుత్వం ద్వారా 200 యూనిట్ల వరకు అందించే ఉచిత విద్యుత్ ప్రయోజనం.",
        "desc_en": "Financial subsidy provided under Telangana Gruha Jyothi scheme."
    },
    "arrears": {
        "term_te": "పాత బకాయిలు",
        "term_en": "Arrears / Previous Balance",
        "desc_te": "మునుపటి బిల్లులలో ఇంకా చెల్లించని మిగిలిన మొత్తం.",
        "desc_en": "Unpaid balance carried forward from earlier billing cycles."
    },
    "adjustments": {
        "term_te": "సర్దుబాటు ఛార్జీలు",
        "term_en": "Adjustments",
        "desc_te": "ఇంధన ఖర్చుల సర్దుబాటు లేదా గత సైకిల్ సవరణలు.",
        "desc_en": "Fuel cost adjustments, true-up charges, or administrative corrections."
    }
}


def extract_numbers_from_text(text: str) -> Set[float]:
    """
    Extracts all numeric tokens from a text string for provenance verification.
    """
    # Match numbers like 142, 640.00, 3.40, 8.52, etc.
    matches = re.findall(r"(?:₹|\b)(\d+(?:\.\d+)?)\b", text)
    nums = set()
    for m in matches:
        try:
            val = float(m)
            nums.add(round(val, 2))
            nums.add(round(val, 1))
            nums.add(round(val, 0))
        except ValueError:
            pass
    return nums


def verify_numeric_provenance(
    generated_text: str,
    allowed_numbers: Set[float],
    tolerance: float = 1.0
) -> Tuple[bool, List[float]]:
    """
    Provenance Check (FR-EXP-05, AT-06, BR-02):
    Compares every number in generated text against allowed values supplied by the engine.
    If an unauthorized/hallucinated number is found, blocks output.
    """
    found_numbers = extract_numbers_from_text(generated_text)
    violations = []

    # Common non-data numbers allowed in prose (like 1, 2, 24, 7, 100 for percentage/slabs, 200 for Gruha Jyothi)
    whitelist = {0.0, 1.0, 2.0, 3.0, 4.0, 5.0, 6.0, 7.0, 8.0, 9.0, 10.0, 24.0, 30.0, 31.0, 50.0, 100.0, 200.0, 300.0, 400.0, 800.0}

    for num in found_numbers:
        if num in whitelist:
            continue
        # Check against allowed numbers
        is_allowed = False
        for allowed in allowed_numbers:
            if abs(num - allowed) <= tolerance:
                is_allowed = True
                break
        if not is_allowed:
            violations.append(num)

    return len(violations) == 0, violations


def build_allowed_numbers_set(calc_result: Dict[str, Any], extracted_fields: Dict[str, Any]) -> Set[float]:
    """
    Aggregates all valid numbers from deterministic engine and confirmed extracted values.
    """
    nums = set()
    
    # From calculation
    comp = calc_result.get("computed_components", {})
    for k in ["units", "billing_days", "energy_charges", "customer_charges", "electricity_duty", "subtotal", "subsidy_amount", "net_supported_total"]:
        if k in comp and comp[k] is not None:
            v = float(comp[k])
            nums.add(round(v, 2))
            nums.add(round(v, 0))
    
    for tier in comp.get("slab_breakdown", []):
        for k in ["units", "rate", "amount"]:
            if k in tier:
                v = float(tier[k])
                nums.add(round(v, 2))
                nums.add(round(v, 0))

    # From extracted & grand totals
    for k in ["printed_total", "grand_computed_total", "difference", "arrears", "adjustments"]:
        if k in calc_result and calc_result[k] is not None:
            v = float(calc_result[k])
            nums.add(round(v, 2))
            nums.add(round(v, 0))

    for k, f_data in extracted_fields.items():
        val = f_data["value"] if isinstance(f_data, dict) and "value" in f_data else f_data
        if isinstance(val, (int, float)):
            nums.add(round(float(val), 2))
            nums.add(round(float(val), 0))

    # Add meter readings difference if readings present
    prev_r = extracted_fields.get("previous_reading")
    curr_r = extracted_fields.get("current_reading")
    if prev_r is not None and curr_r is not None:
        try:
            p_val = float(prev_r["value"] if isinstance(prev_r, dict) else prev_r)
            c_val = float(curr_r["value"] if isinstance(curr_r, dict) else curr_r)
            diff_r = abs(c_val - p_val)
            nums.add(round(p_val, 0))
            nums.add(round(c_val, 0))
            nums.add(round(diff_r, 0))
        except (ValueError, TypeError):
            pass

    return nums


def generate_bill_explanation(
    calc_result: Dict[str, Any],
    extracted_fields: Dict[str, Any],
    simulated_hallucinated_text: Optional[str] = None
) -> Dict[str, Any]:
    """
    Produces bilingual explanations for every component, applies provenance check (AT-06),
    and formats itemized view with certitude badges (verified, calculated, estimated).
    """
    allowed_numbers = build_allowed_numbers_set(calc_result, extracted_fields)
    comp = calc_result.get("computed_components", {})

    units = float(comp.get("units", 0.0))
    days = int(comp.get("billing_days", 30))
    printed_total = float(calc_result.get("printed_total", 0.0))
    grand_total = float(calc_result.get("grand_computed_total", 0.0))
    match_status = calc_result.get("match_status", "Match")
    
    energy_chg = float(comp.get("energy_charges", 0.0))
    cust_chg = float(comp.get("customer_charges", 0.0))
    duty = float(comp.get("electricity_duty", 0.0))
    subsidy = float(comp.get("subsidy_amount", 0.0))
    arrears = float(calc_result.get("arrears", 0.0))
    adjustments = float(calc_result.get("adjustments", 0.0))

    # Extract meter reading context if available
    prev_field = extracted_fields.get("previous_reading")
    curr_field = extracted_fields.get("current_reading")
    readings_prefix_en = ""
    readings_prefix_te = ""
    if prev_field is not None and curr_field is not None:
        try:
            pv = float(prev_field["value"] if isinstance(prev_field, dict) else prev_field)
            cv = float(curr_field["value"] if isinstance(curr_field, dict) else curr_field)
            diff_u = round(abs(cv - pv), 1)
            readings_prefix_en = f"Your previous meter reading was {pv:.0f} and your current reading is {cv:.0f}. This means the difference between the readings is {diff_u:.0f} units. "
            readings_prefix_te = f"మీ మునుపటి మీటర్ రీడింగ్ {pv:.0f} మరియు ప్రస్తుత రీడింగ్ {cv:.0f}. రీడింగుల మధ్య వ్యత్యాసం {diff_u:.0f} యూనిట్లు. "
        except (ValueError, TypeError):
            pass

    # Generate Candidate Text (Simulating LLM constrained explanation)
    if simulated_hallucinated_text:
        candidate_summary_en = simulated_hallucinated_text
        candidate_summary_te = simulated_hallucinated_text
    else:
        if subsidy > 0 and grand_total <= 0:
            candidate_summary_te = (
                f"{readings_prefix_te}"
                f"నమస్కారం! ఈ {days} రోజుల కాలంలో మీరు {units:.0f} యూనిట్ల కరెంట్ వాడారు. "
                f"తెలంగాణ ప్రభుత్వ గృహజ్యోతి పథకం కింద 200 యూనిట్ల లోపు ఉన్నందున ₹{subsidy:.2f} మొత్తం ప్రభుత్వమే చెల్లించింది! "
                f"అందువల్ల మీరు చెల్లించవలసిన బిల్లు ₹{grand_total:.2f} (పూర్తిగా ఉచితం, సున్నా బిల్లు)."
            )
            candidate_summary_en = (
                f"{readings_prefix_en}"
                f"Hello! During this {days}-day period, you consumed {units:.0f} units of electricity. "
                f"Under the Telangana Gruha Jyothi scheme, your full charges of ₹{subsidy:.2f} are subsidized by the government! "
                f"Your total payable bill is ₹{grand_total:.2f} (Zero Bill)."
            )
        else:
            candidate_summary_te = (
                f"{readings_prefix_te}"
                f"నమస్కారం! ఈ {days} రోజుల కాలంలో మీరు {units:.0f} యూనిట్ల కరెంట్ వాడారు. "
                f"1. ఫ్యాన్లు, లైట్లు వాడిన కరెంట్ ఖర్చు: ₹{energy_chg:.2f}. "
                f"2. మీటర్ సర్వీస్ ఛార్జీ: ₹{cust_chg:.2f}. "
                f"3. ప్రభుత్వ పన్ను: ₹{duty:.2f}. "
                f"ఈ నెల మీరు మొత్తం చెల్లించవలసిన బిల్లు: ₹{grand_total:.2f}."
            )
            candidate_summary_en = (
                f"{readings_prefix_en}"
                f"Hello! During this {days}-day period, you consumed {units:.0f} units of electricity. "
                f"1. Electricity usage charges: ₹{energy_chg:.2f}. "
                f"2. Meter service charge: ₹{cust_chg:.2f}. "
                f"3. Government duty: ₹{duty:.2f}. "
                f"Total payable bill amount is ₹{grand_total:.2f}."
            )

    # Perform Provenance Check (AT-06)
    prov_pass_en, violations_en = verify_numeric_provenance(candidate_summary_en, allowed_numbers)
    prov_pass_te, violations_te = verify_numeric_provenance(candidate_summary_te, allowed_numbers)

    provenance_passed = prov_pass_en and prov_pass_te
    fallback_used = not provenance_passed

    if fallback_used:
        # Fall back to safe deterministic template
        final_summary_te = (
            f"{readings_prefix_te}"
            f"కరెంట్ వాడకం {units:.0f} యూనిట్లు. వాడినందుకు ₹{energy_chg:.2f}, "
            f"మీటర్ ఛార్జీ ₹{cust_chg:.2f}, ప్రభుత్వ పన్ను ₹{duty:.2f}. "
            f"మొత్తం చెల్లించవలసినది: ₹{grand_total:.2f}."
        )
        final_summary_en = (
            f"{readings_prefix_en}"
            f"Units consumed {units:.0f}, Energy charges ₹{energy_chg:.2f}, "
            f"Customer charges ₹{cust_chg:.2f}, Duty ₹{duty:.2f}. "
            f"Total payable: ₹{grand_total:.2f}."
        )
    else:
        final_summary_te = candidate_summary_te
        final_summary_en = candidate_summary_en

    # Itemized Charge Explanations with Certitude Badges (FR-EXP-08, EIR-UI-04)
    # Badges: 'verified' (from bill image), 'calculated' (by deterministic tariff engine), 'estimated'
    def _get_region(f_key: str) -> Dict[str, Any]:
        f = extracted_fields.get(f_key)
        if isinstance(f, dict) and "region" in f:
            return f["region"]
        return {}

    prev_r = extracted_fields.get("previous_reading")
    curr_r = extracted_fields.get("current_reading")
    prev_val = float(prev_r["value"] if isinstance(prev_r, dict) else prev_r) if prev_r is not None else None
    curr_val = float(curr_r["value"] if isinstance(curr_r, dict) else curr_r) if curr_r is not None else None
    if prev_val is not None and curr_val is not None:
        units_formula = f"({curr_val:.0f} [Current] - {prev_val:.0f} [Previous]) × 1.0 (MF) = {units:.0f} units"
        units_formula_te = f"({curr_val:.0f} [ప్రస్తుత రీడింగ్] - {prev_val:.0f} [మునుపటి రీడింగ్]) × 1.0 = {units:.0f} యూనిట్లు"
    else:
        units_formula = f"Units = {units:.0f} kWh"
        units_formula_te = f"వినియోగం = {units:.0f} యూనిట్లు"

    slab_bd = comp.get("slab_breakdown", [])
    energy_formula_parts = [f"({s['units']:.0f} u × ₹{s['rate']:.2f})" for s in slab_bd]
    energy_formula = " + ".join(energy_formula_parts) + f" = ₹{energy_chg:.2f}" if energy_formula_parts else f"₹{energy_chg:.2f}"

    items: List[Dict[str, Any]] = [
        {
            "id": "units",
            "field_key": "units_consumed",
            "label_te": "వినియోగించిన యూనిట్లు",
            "label_en": "Units Consumed",
            "value_display": f"{units:.0f} kWh",
            "badge": "verified",
            "amount": units,
            "formula_en": units_formula,
            "formula_te": units_formula_te,
            "region": _get_region("units_consumed") or {"x": 68, "y": 33, "w": 22, "h": 8},
            "explanation_te": f"ఈ కాలంలో మీటర్ ద్వారా నమోదైన విద్యుత్ పరిమాణం {units:.0f} యూనిట్లు (రోజుకు సగటున {units/max(1, days):.1f} యూనిట్లు).",
            "explanation_en": f"Net energy registered across {days} days: {units:.0f} units (avg {units/max(1, days):.1f} units/day).",
            "glossary": TELUGU_GLOSSARY["units_consumed"]
        },
        {
            "id": "energy_charges",
            "field_key": "energy_charges",
            "label_te": "విద్యుత్ వినియోగ ఛార్జీలు",
            "label_en": "Energy Charges",
            "value_display": f"₹{energy_chg:.2f}",
            "badge": "calculated",
            "amount": energy_chg,
            "formula_en": energy_formula,
            "formula_te": energy_formula,
            "region": _get_region("energy_charges") or {"x": 50, "y": 46, "w": 42, "h": 6},
            "explanation_te": f"TGERC స్లాబ్ రేట్ల ప్రకారం {comp.get('assigned_slab_category', 'Domestic')} పరిధిలో లెక్కించబడిన ప్రాథమిక ఛార్జీ.",
            "explanation_en": f"Base consumption charges computed under TGERC {comp.get('assigned_slab_category', 'Domestic')} slabs.",
            "slab_breakdown": comp.get("slab_breakdown", []),
            "glossary": TELUGU_GLOSSARY["energy_charges"]
        },
        {
            "id": "customer_charges",
            "field_key": "customer_charges",
            "label_te": "కస్టమర్ / స్థిర ఛార్జీలు",
            "label_en": "Customer / Fixed Charges",
            "value_display": f"₹{cust_chg:.2f}",
            "badge": "calculated",
            "amount": cust_chg,
            "formula_en": f"Fixed statutory charge for {comp.get('assigned_slab_category', 'Domestic')} slab = ₹{cust_chg:.2f}",
            "formula_te": f"{comp.get('assigned_slab_category', 'గృహ')} స్లాబ్ కోసం డిస్కం నిర్ణయించిన స్థిర సేవా రుసుము = ₹{cust_chg:.2f}",
            "region": _get_region("customer_charges") or {"x": 50, "y": 53, "w": 42, "h": 6},
            "explanation_te": f"మీ స్లాబ్ పరిధికి ప్రభుత్వం మరియు డిస్కం నిర్ణయించిన నెలవారీ స్థిర సేవా రుసుము.",
            "explanation_en": "Fixed monthly service and infrastructure charge mandated by regulatory commission.",
            "glossary": TELUGU_GLOSSARY["customer_charges"]
        },
        {
            "id": "electricity_duty",
            "field_key": "electricity_duty",
            "label_te": "విద్యుత్ సుంకం (ED)",
            "label_en": "Electricity Duty",
            "value_display": f"₹{duty:.2f}",
            "badge": "calculated",
            "amount": duty,
            "formula_en": f"{units:.0f} units × ₹0.06 state duty rate = ₹{duty:.2f}",
            "formula_te": f"{units:.0f} యూనిట్లు × ₹0.06 రాష్ట్ర ప్రభుత్వ సుంకం = ₹{duty:.2f}",
            "region": _get_region("electricity_duty") or {"x": 50, "y": 60, "w": 42, "h": 5},
            "explanation_te": "రాష్ట్ర ప్రభుత్వం విధించే చట్టబద్ధమైన సుంకం (యూనిట్‌కు 6 పైసలు).",
            "explanation_en": "State statutory levy mandated at 6 paise (₹0.06) per unit consumed.",
            "glossary": TELUGU_GLOSSARY["electricity_duty"]
        }
    ]

    # Add Gruha Jyothi benefit line if present
    if subsidy > 0:
        items.append({
            "id": "subsidy",
            "field_key": "subsidy",
            "label_te": "గృహజ్యోతి ప్రభుత్వ రాయితీ",
            "label_en": "Gruha Jyothi Govt Subsidy",
            "value_display": f"- ₹{subsidy:.2f}",
            "badge": "calculated",
            "amount": -subsidy,
            "formula_en": f"100% of Energy Charges (<= 200 units) = -₹{subsidy:.2f}",
            "formula_te": f"200 యూనిట్ల లోపు విద్యుత్ ఛార్జీలు 100% ఉచిత రాయితీ = -₹{subsidy:.2f}",
            "region": _get_region("subsidy") or {"x": 48, "y": 66, "w": 46, "h": 7},
            "explanation_te": "గృహజ్యోతి పథకం క్రింద అర్హత కలిగిన 200 యూనిట్ల లోపు వినియోగానికి ప్రభుత్వం అందించిన 100% విద్యుత్ రాయితీ.",
            "explanation_en": "100% subsidy on energy charges provided by Telangana Govt for eligible consumption under 200 units.",
            "glossary": TELUGU_GLOSSARY["subsidy"]
        })

    # Add visible external items
    if adjustments != 0:
        items.append({
            "id": "adjustments",
            "field_key": "adjustments",
            "label_te": "సర్దుబాటు ఛార్జీలు",
            "label_en": "Adjustments / Surcharges",
            "value_display": f"₹{adjustments:.2f}",
            "badge": "verified",
            "amount": adjustments,
            "formula_en": f"Fuel adjustment / true-up surcharge = ₹{adjustments:.2f}",
            "formula_te": f"ఇంధన సర్దుబాటు / ట్రూ-అప్ ఛార్జీ = ₹{adjustments:.2f}",
            "region": _get_region("adjustments") or {"x": 50, "y": 70, "w": 42, "h": 5},
            "explanation_te": "బిల్లులో పేర్కొనబడిన సర్దుబాట్లు లేదా ఇంధన సర్దుబాటు ఛార్జీలు (FSA).",
            "explanation_en": "Additional adjustments or fuel surcharge noted on printed bill.",
            "glossary": TELUGU_GLOSSARY["adjustments"]
        })

    if arrears != 0:
        items.append({
            "id": "arrears",
            "field_key": "arrears",
            "label_te": "పాత బకాయిలు",
            "label_en": "Arrears / Past Due",
            "value_display": f"₹{arrears:.2f}",
            "badge": "verified",
            "amount": arrears,
            "formula_en": f"Previous unpaid billing balance carried forward = ₹{arrears:.2f}",
            "formula_te": f"మునుపటి నెలల నుండి చెల్లించని బకాయి = ₹{arrears:.2f}",
            "region": _get_region("arrears") or {"x": 50, "y": 70, "w": 42, "h": 5},
            "explanation_te": "మునుపటి నెలల నుండి చెల్లించకుండా మిగిలి ఉన్న బకాయి మొత్తం.",
            "explanation_en": "Unpaid balance carried forward from previous cycles.",
            "glossary": TELUGU_GLOSSARY["arrears"]
        })

    # Total Amount
    items.append({
        "id": "total",
        "field_key": "total_amount_payable",
        "label_te": "మొత్తం చెల్లించవలసినది",
        "label_en": "Total Amount Payable",
        "value_display": f"₹{printed_total:.2f}",
        "badge": "verified",
        "amount": printed_total,
        "formula_en": f"₹{energy_chg:.2f} (Energy) + ₹{cust_chg:.2f} (Customer) + ₹{duty:.2f} (Duty) - ₹{subsidy:.2f} (Subsidy) + ₹{arrears + adjustments:.2f} (Other) = ₹{grand_total:.2f}",
        "formula_te": f"₹{energy_chg:.2f} (వాడకం) + ₹{cust_chg:.2f} (కస్టమర్) + ₹{duty:.2f} (సుంకం) - ₹{subsidy:.2f} (రాయితీ) + ₹{arrears + adjustments:.2f} (ఇతర) = ₹{grand_total:.2f}",
        "region": _get_region("total_amount_payable") or {"x": 48, "y": 78, "w": 46, "h": 9},
        "explanation_te": calc_result.get("explanation_note_te", ""),
        "explanation_en": calc_result.get("explanation_note_en", ""),
        "match_status": match_status
    })

    return {
        "summary_te": final_summary_te,
        "summary_en": final_summary_en,
        "provenance_passed": provenance_passed,
        "fallback_used": fallback_used,
        "violations": violations_en + violations_te,
        "items": items,
        "match_status": match_status,
        "difference": calc_result.get("difference", 0.0),
        "tolerance": calc_result.get("tolerance", 2.5),
        "explanation_note_te": calc_result.get("explanation_note_te"),
        "explanation_note_en": calc_result.get("explanation_note_en")
    }
