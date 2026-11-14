"""
Telangana Electricity Bill Assistant (TEBA)
Deterministic Tariff Rules Engine
Compliant with SRS FR-CAL-01 through FR-CAL-13, BR-01, BR-02, BR-03, BR-04.
Strictly deterministic: Never uses LLM for arithmetic.
"""

from typing import Dict, Any, List, Optional, Tuple
from backend.config import get_tariff_version, GRUHA_JYOTHI_CONFIG, SYSTEM_CONFIG


def compute_energy_charges(units: float, tariff_config: Dict[str, Any]) -> Tuple[float, List[Dict[str, Any]], str]:
    """
    Computes energy charges according to TGERC Domestic LT-I slab rules.
    Returns:
      (total_energy_charges, breakdown_steps, category_name)
    """
    slabs = tariff_config["slabs"]
    breakdown: List[Dict[str, Any]] = []
    total_charge = 0.0
    category = "CAT_A"

    if units <= 100:
        category = "CAT_A"
        cat_spec = slabs["CAT_A"]
        remaining = units
        for tier in cat_spec["tiers"]:
            t_min = tier["min"]
            t_max = tier["max"]
            tier_capacity = t_max - t_min
            if remaining > 0:
                tier_units = min(remaining, tier_capacity)
                tier_cost = round(tier_units * tier["rate"], 2)
                total_charge += tier_cost
                breakdown.append({
                    "slab_name": tier["name"],
                    "units": tier_units,
                    "rate": tier["rate"],
                    "amount": tier_cost
                })
                remaining -= tier_units

    elif units <= 200:
        category = "CAT_B"
        cat_spec = slabs["CAT_B"]
        remaining = units
        for tier in cat_spec["tiers"]:
            t_min = tier["min"]
            t_max = tier["max"]
            tier_capacity = t_max - t_min
            if remaining > 0:
                tier_units = min(remaining, tier_capacity)
                tier_cost = round(tier_units * tier["rate"], 2)
                total_charge += tier_cost
                breakdown.append({
                    "slab_name": tier["name"],
                    "units": tier_units,
                    "rate": tier["rate"],
                    "amount": tier_cost
                })
                remaining -= tier_units

    else:
        category = "CAT_C"
        cat_spec = slabs["CAT_C"]
        remaining = units
        for tier in cat_spec["tiers"]:
            t_min = tier["min"]
            t_max = tier["max"]
            tier_capacity = t_max - t_min
            if remaining > 0:
                tier_units = min(remaining, tier_capacity)
                tier_cost = round(tier_units * tier["rate"], 2)
                total_charge += tier_cost
                breakdown.append({
                    "slab_name": tier["name"],
                    "units": tier_units,
                    "rate": tier["rate"],
                    "amount": tier_cost
                })
                remaining -= tier_units

    return round(total_charge, 2), breakdown, category


def compute_customer_charges(units: float, category: str, tariff_config: Dict[str, Any]) -> float:
    """
    Computes fixed customer charges based on monthly units slab.
    """
    cat_spec = tariff_config["slabs"].get(category, tariff_config["slabs"]["CAT_A"])
    customer_charges_list = cat_spec.get("customer_charges", [])
    
    for item in customer_charges_list:
        if units <= item["max_units"]:
            return float(item["charge"])
    
    return float(customer_charges_list[-1]["charge"]) if customer_charges_list else 50.0


def compute_electricity_duty(units: float, tariff_config: Dict[str, Any]) -> float:
    """
    Electricity Duty = Units * Duty Rate (typically ₹0.06 per unit in Telangana).
    """
    rate = tariff_config.get("electricity_duty_rate", 0.06)
    return round(units * rate, 2)


def calculate_supported_bill(
    units: float,
    billing_days: int = 30,
    tariff_version_id: Optional[str] = None,
    bill_date: Optional[str] = None,
    gruha_jyothi_enrolled: bool = False,
    is_gruha_jyothi_bill: bool = False
) -> Dict[str, Any]:
    """
    Deterministic calculation of all supported bill components C(U, D, c).
    Complies with FR-CAL-01, FR-CAL-10, FR-CAL-11.
    """
    tariff_cfg = get_tariff_version(tariff_version_id, bill_date)
    
    # 1. Energy Charges
    energy_charges, slab_breakdown, category = compute_energy_charges(units, tariff_cfg)
    
    # 2. Customer / Fixed Charges
    customer_charges = compute_customer_charges(units, category, tariff_cfg)
    
    # 3. Electricity Duty
    electricity_duty = compute_electricity_duty(units, tariff_cfg)
    
    # 4. Gruha Jyothi subsidy calculation (FR-GJ-02, FR-GJ-06)
    subsidy_amount = 0.0
    scheme_applied = False
    scheme_notes = []
    
    if GRUHA_JYOTHI_CONFIG.get("enabled", False):
        threshold = GRUHA_JYOTHI_CONFIG["free_unit_threshold"]
        # If explicitly enrolled or indicated on bill
        if gruha_jyothi_enrolled or is_gruha_jyothi_bill:
            if units <= threshold:
                # Up to 200 units, energy charges are 100% subsidized
                subsidy_amount = energy_charges
                scheme_applied = True
                scheme_notes.append({
                    "status": "applied",
                    "text_te": f"గృహజ్యోతి అర్హత గరిష్ట పరిమితి ({threshold} యూనిట్లు) లోపు ఉంది. విద్యుత్ ఛార్జీలు ₹{energy_charges:.2f} మినహాయించబడ్డాయి.",
                    "text_en": f"Eligible under Gruha Jyothi threshold (<= {threshold} units). Energy charge of ₹{energy_charges:.2f} is fully subsidized."
                })
            else:
                scheme_applied = False
                scheme_notes.append({
                    "status": "exceeded",
                    "text_te": f"వినియోగం ({units} యూనిట్లు) గృహజ్యోతి గరిష్ట పరిమితి ({threshold} యూనిట్లు) కంటే ఎక్కువ. పూర్తి బిల్లు వర్తిస్తుంది.",
                    "text_en": f"Consumption ({units} units) exceeds Gruha Jyothi threshold ({threshold} units). Full bill applies without subsidy."
                })

    subtotal = round(energy_charges + customer_charges + electricity_duty, 2)
    net_supported_total = round(max(0.0, subtotal - subsidy_amount), 2)

    return {
        "tariff_version_id": tariff_cfg["id"],
        "tariff_source": tariff_cfg["source_ref"],
        "source_date": tariff_cfg["source_date"],
        "consumer_category": tariff_cfg["consumer_category"],
        "assigned_slab_category": category,
        "units": units,
        "billing_days": billing_days,
        "energy_charges": energy_charges,
        "customer_charges": customer_charges,
        "electricity_duty": electricity_duty,
        "subtotal": subtotal,
        "subsidy_amount": subsidy_amount,
        "net_supported_total": net_supported_total,
        "slab_breakdown": slab_breakdown,
        "scheme_applied": scheme_applied,
        "scheme_notes": scheme_notes
    }


def validate_and_recompute_bill(
    extracted_fields: Dict[str, Any],
    tariff_version_id: Optional[str] = None
) -> Dict[str, Any]:
    """
    Validates arithmetic and recomputes supported charges against printed bill values.
    Complies with FR-CAL-05, FR-CAL-06, FR-CAL-07, FR-CAL-08, FR-CAL-09, BR-03.
    """
    # Readings vs Units validation (FR-CAL-05)
    prev_reading = extracted_fields.get("previous_reading")
    curr_reading = extracted_fields.get("current_reading")
    multiplying_factor = extracted_fields.get("multiplying_factor", 1.0) or 1.0
    units = float(extracted_fields.get("units_consumed", 0.0))
    billing_days = int(extracted_fields.get("billing_days", 30))
    bill_date = extracted_fields.get("bill_date") or extracted_fields.get("reading_date")
    printed_total = float(extracted_fields.get("total_amount_payable", 0.0))
    
    # Check scheme flag
    is_gruha_jyothi = bool(extracted_fields.get("is_gruha_jyothi", False))
    user_enrolled_gj = bool(extracted_fields.get("user_enrolled_gj", False))

    # Units check
    readings_valid = None
    units_derived = None
    if prev_reading is not None and curr_reading is not None:
        prev_r = float(prev_reading)
        curr_r = float(curr_reading)
        if curr_r >= prev_r:
            units_derived = round((curr_r - prev_r) * multiplying_factor, 2)
        else:
            # Meter rollover check (e.g. 9999 to 0050)
            rollover_base = 10000 if prev_r < 10000 else 100000
            units_derived = round(((rollover_base - prev_r) + curr_r) * multiplying_factor, 2)
        
        readings_valid = abs(units_derived - units) <= 1.0

    # Deterministic Engine Computation
    computed = calculate_supported_bill(
        units=units,
        billing_days=billing_days,
        tariff_version_id=tariff_version_id,
        bill_date=bill_date,
        gruha_jyothi_enrolled=user_enrolled_gj,
        is_gruha_jyothi_bill=is_gruha_jyothi
    )

    # Other visible items outside core model (arrears, adjustments, surcharges)
    arrears = float(extracted_fields.get("arrears", 0.0) or 0.0)
    adjustments = float(extracted_fields.get("adjustments", 0.0) or 0.0)
    
    # Expected grand total
    grand_computed_total = round(computed["net_supported_total"] + arrears + adjustments, 2)
    diff = round(printed_total - grand_computed_total, 2)
    
    tolerance = SYSTEM_CONFIG["rounding_tolerance"]
    
    if abs(diff) <= tolerance:
        match_status = "Match"
        explanation_note_te = "బిల్లు లెక్కలు అధికారిక TGERC టారిఫ్ నియమాలకు అనుగుణంగా సరిపోలాయి."
        explanation_note_en = "Bill calculations match the official TGERC tariff rules within tolerance."
    else:
        match_status = "Mismatch"
        # Compliant with BR-03: Never accuse or claim overcharged!
        explanation_note_te = (
            f"ముద్రిత మొత్తం (₹{printed_total:.2f}) మరియు లెక్కించిన మొత్తం (₹{grand_computed_total:.2f}) "
            f"మధ్య ₹{abs(diff):.2f} వ్యత్యాసం ఉంది. ఇది డిస్కం (DISCOM) కార్యాలయంతో పరిశీలించదగినది."
        )
        explanation_note_en = (
            f"There is a difference of ₹{abs(diff):.2f} between the printed total (₹{printed_total:.2f}) "
            f"and calculated total (₹{grand_computed_total:.2f}). This may need verification with the DISCOM."
        )

    # Identify unverifiable or external items (FR-CAL-09)
    unverifiable_items = []
    if adjustments != 0:
        unverifiable_items.append({
            "name": "Adjustments / Surcharges (సర్దుబాట్లు)",
            "amount": adjustments,
            "status": "not independently verified",
            "reason_te": "అదనపు సర్దుబాటు కారణం బిల్లుపై స్పష్టంగా పేర్కొనబడలేదు.",
            "reason_en": "Underlying fuel surcharge / true-up formula is not itemized on the bill print."
        })
    if arrears != 0:
        unverifiable_items.append({
            "name": "Arrears / Previous Balance (పాత బకాయిలు)",
            "amount": arrears,
            "status": "not independently verified",
            "reason_te": "మునుపటి నెలల బకాయిల వివరాలు ఈ బిల్లులో చేర్చబడ్డాయి.",
            "reason_en": "Carried forward from previous unpaid billing cycles."
        })

    return {
        "match_status": match_status,
        "readings_valid": readings_valid,
        "units_derived_from_readings": units_derived,
        "printed_total": printed_total,
        "grand_computed_total": grand_computed_total,
        "difference": diff,
        "tolerance": tolerance,
        "explanation_note_te": explanation_note_te,
        "explanation_note_en": explanation_note_en,
        "computed_components": computed,
        "arrears": arrears,
        "adjustments": adjustments,
        "unverifiable_items": unverifiable_items
    }
