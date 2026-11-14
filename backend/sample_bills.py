"""
Telangana Electricity Bill Assistant (TEBA)
Realistic Sample Bill Fixtures & Synthetic Test Generator
Represents authentic TGSPDCL & TGNPDCL domestic bill structures.
Complies with SRS Section 6.2, 9.2, 9.4.
"""

from typing import Dict, Any, List
import io
from PIL import Image, ImageDraw, ImageFont


SAMPLE_BILLS_DATA: Dict[str, Dict[str, Any]] = {
    "tgspdcl_standard_142": {
        "id": "tgspdcl_standard_142",
        "title": "TGSPDCL Domestic LT-I (142 Units - Category B)",
        "discom": "TGSPDCL",
        "discom_full": "Southern Power Distribution Company of Telangana Ltd",
        "service_number": "100428951",
        "usc_no": "100428951",
        "consumer_name": "K. VENKATA RAMA RAO",
        "consumer_name_masked": "K. V******* R*** R**",
        "address": "H.NO 3-4-12, KACHIGUDA, HYDERABAD, 500027",
        "address_masked": "H.NO 3-*-**, *********, HYDERABAD, 500027",
        "consumer_category": "LT-I Domestic (Cat B)",
        "meter_number": "TG884219",
        "billing_period": "01/10/2026 - 31/10/2026",
        "bill_date": "2026-11-02",
        "due_date": "2026-11-17",
        "billing_days": 30,
        "previous_reading": 14210.0,
        "current_reading": 14352.0,
        "multiplying_factor": 1.0,
        "units_consumed": 142.0,
        # TGSPDCL Cat B: 0-100 @ 3.40 (340) + 42 @ 4.80 (201.60) = 541.60
        "energy_charges": 541.60,
        "customer_charges": 90.0,
        # Electricity duty: 142 * 0.06 = 8.52
        "electricity_duty": 8.52,
        "adjustments": 0.0,
        "arrears": 0.0,
        "subsidy_amount": 0.0,
        # 541.60 + 90 + 8.52 = 640.12 ~ 640.00
        "total_amount_payable": 640.00,
        "is_gruha_jyothi": False,
        "tariff_version_id": "TGERC-2024-V1",
        # Region bounding boxes (x, y, w, h in %) for interactive bill highlighting
        "regions": {
            "discom": {"x": 10, "y": 4, "w": 80, "h": 7},
            "consumer_details": {"x": 8, "y": 14, "w": 40, "h": 12},
            "service_number": {"x": 52, "y": 14, "w": 40, "h": 6},
            "billing_period": {"x": 52, "y": 21, "w": 40, "h": 6},
            "meter_readings": {"x": 8, "y": 30, "w": 84, "h": 12},
            "units_consumed": {"x": 68, "y": 33, "w": 22, "h": 8},
            "energy_charges": {"x": 50, "y": 46, "w": 42, "h": 6},
            "customer_charges": {"x": 50, "y": 53, "w": 42, "h": 6},
            "electricity_duty": {"x": 50, "y": 60, "w": 42, "h": 5},
            "total_amount_payable": {"x": 48, "y": 78, "w": 46, "h": 9}
        }
    },
    
    "tgspdcl_gruha_jyothi_195": {
        "id": "tgspdcl_gruha_jyothi_195",
        "title": "TGSPDCL Gruha Jyothi Zero-Bill (195 Units - Subsidized)",
        "discom": "TGSPDCL",
        "discom_full": "Southern Power Distribution Company of Telangana Ltd",
        "service_number": "100428951",
        "usc_no": "100428951",
        "consumer_name": "K. VENKATA RAMA RAO",
        "consumer_name_masked": "K. V******* R*** R**",
        "address": "H.NO 3-4-12, KACHIGUDA, HYDERABAD, 500027",
        "address_masked": "H.NO 3-*-**, *********, HYDERABAD, 500027",
        "consumer_category": "LT-I Domestic (Gruha Jyothi)",
        "meter_number": "TG884219",
        "billing_period": "01/09/2026 - 30/09/2026",
        "bill_date": "2026-10-02",
        "due_date": "2026-10-17",
        "billing_days": 30,
        "previous_reading": 14015.0,
        "current_reading": 14210.0,
        "multiplying_factor": 1.0,
        "units_consumed": 195.0,
        # Cat B: 0-100 @ 3.40 (340) + 95 @ 4.80 (456) = 796.00
        "energy_charges": 796.00,
        "customer_charges": 90.0,
        "electricity_duty": 11.70,
        "adjustments": 0.0,
        "arrears": 0.0,
        "subsidy_amount": 796.00,  # 100% energy charges subsidized under Gruha Jyothi (<= 200 units)
        "total_amount_payable": 0.00,  # Zero-bill scheme benefit
        "is_gruha_jyothi": True,
        "tariff_version_id": "TGERC-2024-V1",
        "regions": {
            "discom": {"x": 10, "y": 4, "w": 80, "h": 7},
            "consumer_details": {"x": 8, "y": 14, "w": 40, "h": 12},
            "service_number": {"x": 52, "y": 14, "w": 40, "h": 6},
            "billing_period": {"x": 52, "y": 21, "w": 40, "h": 6},
            "meter_readings": {"x": 8, "y": 30, "w": 84, "h": 12},
            "units_consumed": {"x": 68, "y": 33, "w": 22, "h": 8},
            "energy_charges": {"x": 50, "y": 46, "w": 42, "h": 6},
            "customer_charges": {"x": 50, "y": 53, "w": 42, "h": 6},
            "subsidy": {"x": 48, "y": 66, "w": 46, "h": 7},
            "total_amount_payable": {"x": 48, "y": 78, "w": 46, "h": 9}
        }
    },

    "tgspdcl_prior_month_120": {
        "id": "tgspdcl_prior_month_120",
        "title": "TGSPDCL Previous Month Baseline (120 Units)",
        "discom": "TGSPDCL",
        "discom_full": "Southern Power Distribution Company of Telangana Ltd",
        "service_number": "100428951",
        "usc_no": "100428951",
        "consumer_name": "K. VENKATA RAMA RAO",
        "consumer_name_masked": "K. V******* R*** R**",
        "address": "H.NO 3-4-12, KACHIGUDA, HYDERABAD, 500027",
        "address_masked": "H.NO 3-*-**, *********, HYDERABAD, 500027",
        "consumer_category": "LT-I Domestic (Cat B)",
        "meter_number": "TG884219",
        "billing_period": "03/08/2026 - 31/08/2026",
        "bill_date": "2026-09-02",
        "due_date": "2026-09-17",
        "billing_days": 28,
        "previous_reading": 13895.0,
        "current_reading": 14015.0,
        "multiplying_factor": 1.0,
        "units_consumed": 120.0,
        # Cat B: 100 @ 3.40 (340) + 20 @ 4.80 (96) = 436.00
        "energy_charges": 436.00,
        "customer_charges": 90.0,
        "electricity_duty": 7.20,
        "adjustments": 0.0,
        "arrears": 0.0,
        "subsidy_amount": 0.0,
        "total_amount_payable": 533.00,
        "is_gruha_jyothi": False,
        "tariff_version_id": "TGERC-2024-V1",
        "regions": {
            "discom": {"x": 10, "y": 4, "w": 80, "h": 7},
            "service_number": {"x": 52, "y": 14, "w": 40, "h": 6},
            "units_consumed": {"x": 68, "y": 33, "w": 22, "h": 8},
            "total_amount_payable": {"x": 48, "y": 78, "w": 46, "h": 9}
        }
    },

    "tgnpdcl_standard_180": {
        "id": "tgnpdcl_standard_180",
        "title": "TGNPDCL Domestic LT-I (180 Units - Warangal Circle)",
        "discom": "TGNPDCL",
        "discom_full": "Northern Power Distribution Company of Telangana Ltd",
        "service_number": "240891230",
        "usc_no": "240891230",
        "consumer_name": "M. RAJESHWAR RAO",
        "consumer_name_masked": "M. R******** R**",
        "address": "PLOT 45, NAYEEM NAGAR, HANAMKONDA, 506009",
        "address_masked": "PLOT **, ************, HANAMKONDA, 506009",
        "consumer_category": "LT-I Domestic",
        "meter_number": "NP551204",
        "billing_period": "05/10/2026 - 04/11/2026",
        "bill_date": "2026-11-06",
        "due_date": "2026-11-21",
        "billing_days": 30,
        "previous_reading": 8940.0,
        "current_reading": 9120.0,
        "multiplying_factor": 1.0,
        "units_consumed": 180.0,
        # Cat B: 100 @ 3.40 (340) + 80 @ 4.80 (384) = 724.00
        "energy_charges": 724.00,
        "customer_charges": 90.0,
        "electricity_duty": 10.80,
        "adjustments": 0.0,
        "arrears": 0.0,
        "subsidy_amount": 0.0,
        "total_amount_payable": 825.00,
        "is_gruha_jyothi": False,
        "tariff_version_id": "TGERC-2024-V1",
        "regions": {
            "discom": {"x": 10, "y": 4, "w": 80, "h": 7},
            "service_number": {"x": 52, "y": 14, "w": 40, "h": 6},
            "units_consumed": {"x": 68, "y": 33, "w": 22, "h": 8},
            "total_amount_payable": {"x": 48, "y": 78, "w": 46, "h": 9}
        }
    },

    "test_inconsistent_total": {
        "id": "test_inconsistent_total",
        "title": "Test Bill with Inconsistent Printed Total (AT-05)",
        "discom": "TGSPDCL",
        "discom_full": "Southern Power Distribution Company of Telangana Ltd",
        "service_number": "100428951",
        "consumer_name": "TEST HOUSEHOLD",
        "consumer_name_masked": "T*** *********",
        "address": "HYDERABAD",
        "address_masked": "*********",
        "consumer_category": "LT-I Domestic",
        "meter_number": "TG884219",
        "billing_period": "01/10/2026 - 31/10/2026",
        "bill_date": "2026-11-02",
        "billing_days": 30,
        "previous_reading": 14210.0,
        "current_reading": 14352.0,
        "units_consumed": 142.0,
        "energy_charges": 541.60,
        "customer_charges": 90.0,
        "electricity_duty": 8.52,
        # Expected total is ~640.00, but printed bill shows intentional discrepancy 790.00
        "total_amount_payable": 790.00,
        "is_gruha_jyothi": False,
        "tariff_version_id": "TGERC-2024-V1",
        "regions": {
            "total_amount_payable": {"x": 48, "y": 78, "w": 46, "h": 9}
        }
    },

    "test_different_connection": {
        "id": "test_different_connection",
        "title": "Test Bill Different Connection (AT-10)",
        "discom": "TGSPDCL",
        "service_number": "999999999",  # Different service connection
        "consumer_category": "LT-I Domestic",
        "units_consumed": 150.0,
        "billing_days": 30,
        "total_amount_payable": 685.00,
        "tariff_version_id": "TGERC-2024-V1"
    }
}


def render_synthetic_bill_image(bill_data: Dict[str, Any]) -> bytes:
    """
    Renders an authentic visual representation of a Telangana electricity bill
    with clear section headers, Telugu/English labels, and printed numbers.
    Used for image preview and interactive region overlay (FR-EXT-07, AT-07).
    """
    img = Image.new("RGB", (700, 950), color=(252, 252, 250))
    draw = ImageDraw.Draw(img)

    # Header Box
    discom = bill_data.get("discom", "TGSPDCL")
    draw.rectangle([(20, 20), (680, 100)], fill=(238, 246, 255), outline=(37, 99, 235), width=2)
    draw.text((35, 30), f"⚡ {bill_data.get('discom_full', discom)}", fill=(30, 64, 175))
    draw.text((35, 55), "తెలంగాణ విద్యుత్ సరఫరా సంస్థ — వినియోగదారుని బిల్లు (LT-I DOMESTIC)", fill=(71, 85, 105))
    draw.text((35, 75), f"DISCOM: {discom} | TGERC Regulated Domestic Supply", fill=(100, 116, 139))

    # Consumer Details Box
    draw.rectangle([(20, 115), (680, 220)], fill=(248, 250, 252), outline=(203, 213, 225), width=1)
    draw.text((35, 125), "వినియోగదారుని వివరాలు / CONSUMER DETAILS", fill=(51, 65, 85))
    draw.text((35, 148), f"Name: {bill_data.get('consumer_name_masked', 'K. V******* R*** R**')}", fill=(30, 41, 59))
    draw.text((35, 170), f"Address: {bill_data.get('address_masked', 'HYDERABAD, 500027')}", fill=(71, 85, 105))
    draw.text((35, 192), f"Category: {bill_data.get('consumer_category', 'LT-I Domestic')}", fill=(71, 85, 105))

    draw.text((380, 125), "బిల్లింగ్ వివరాలు / BILL DETAILS", fill=(51, 65, 85))
    draw.text((380, 148), f"USC / Service No: {bill_data.get('service_number', '100428951')}", fill=(15, 23, 42))
    draw.text((380, 170), f"Bill Date: {bill_data.get('bill_date', '2026-11-02')}", fill=(71, 85, 105))
    draw.text((380, 192), f"Period: {bill_data.get('billing_period', '30 Days')}", fill=(71, 85, 105))

    # Meter Readings Box
    draw.rectangle([(20, 235), (680, 340)], fill=(255, 255, 255), outline=(203, 213, 225), width=1)
    draw.text((35, 245), "మీటర్ రీడింగ్ వివరాలు / METER READINGS", fill=(30, 41, 59))
    
    # Table header
    draw.line([(20, 270), (680, 270)], fill=(226, 232, 240), width=1)
    draw.text((35, 280), "Meter No", fill=(100, 116, 139))
    draw.text((160, 280), "Prev Reading", fill=(100, 116, 139))
    draw.text((300, 280), "Curr Reading", fill=(100, 116, 139))
    draw.text((440, 280), "MF", fill=(100, 116, 139))
    draw.text((540, 280), "Units Billed", fill=(30, 64, 175))

    draw.text((35, 305), str(bill_data.get("meter_number", "TG884219")), fill=(15, 23, 42))
    draw.text((160, 305), f"{bill_data.get('previous_reading', 0):.0f}", fill=(15, 23, 42))
    draw.text((300, 305), f"{bill_data.get('current_reading', 0):.0f}", fill=(15, 23, 42))
    draw.text((440, 305), f"{bill_data.get('multiplying_factor', 1.0):.1f}", fill=(15, 23, 42))
    draw.text((540, 305), f"{bill_data.get('units_consumed', 0):.0f} Units", fill=(16, 185, 129))

    # Itemized Charges Breakdown Box
    draw.rectangle([(20, 355), (680, 680)], fill=(248, 250, 252), outline=(203, 213, 225), width=1)
    draw.text((35, 368), "ఛార్జీల వివరాలు / CHARGE PARTICULARS", fill=(30, 41, 59))
    draw.text((560, 368), "Amount (₹)", fill=(30, 41, 59))
    draw.line([(20, 395), (680, 395)], fill=(226, 232, 240), width=1)

    charges = [
        ("విద్యుత్ వినియోగ ఛార్జీలు / Energy Charges", bill_data.get("energy_charges", 0.0)),
        ("స్థిర / కస్టమర్ ఛార్జీలు / Customer Charges", bill_data.get("customer_charges", 0.0)),
        ("విద్యుత్ సుంకం / Electricity Duty (ED @ 0.06)", bill_data.get("electricity_duty", 0.0)),
        ("సర్దుబాట్లు / Adjustments & Surcharges", bill_data.get("adjustments", 0.0)),
        ("పాత బకాయిలు / Arrears", bill_data.get("arrears", 0.0)),
    ]

    y_pos = 410
    for label, val in charges:
        draw.text((35, y_pos), label, fill=(51, 65, 85))
        draw.text((560, y_pos), f"₹{val:>8.2f}", fill=(15, 23, 42))
        draw.line([(35, y_pos + 26), (665, y_pos + 26)], fill=(241, 245, 249), width=1)
        y_pos += 35

    # Scheme line if applicable
    if bill_data.get("is_gruha_jyothi", False):
        draw.rectangle([(30, y_pos), (670, y_pos + 40)], fill=(236, 253, 245), outline=(52, 211, 153))
        draw.text((40, y_pos + 10), "గృహజ్యోతి ప్రభుత్వ రాయితీ / Gruha Jyothi Zero Subsidy", fill=(4, 120, 87))
        draw.text((550, y_pos + 10), f"- ₹{bill_data.get('subsidy_amount', 0):>6.2f}", fill=(4, 120, 87))
        y_pos += 50

    # Total Amount Payable Box
    draw.rectangle([(20, 700), (680, 820)], fill=(238, 242, 255), outline=(99, 102, 241), width=2)
    draw.text((40, 720), "చెల్లించవలసిన మొత్తం / TOTAL AMOUNT PAYABLE", fill=(67, 56, 202))
    draw.text((40, 755), f"Due Date: {bill_data.get('due_date', '2026-11-17')}", fill=(99, 102, 241))
    
    tot = bill_data.get("total_amount_payable", 0.0)
    draw.text((460, 735), f"₹{tot:.2f}", fill=(30, 27, 75))

    # Watermark / Footer
    draw.text((35, 840), "Telangana State Electricity Regulatory Commission (TGERC) Approved Tariff", fill=(148, 163, 184))
    draw.text((35, 865), "Official Help: www.tgspdcl.com | Call: 1912 for 24x7 DISCOM support", fill=(148, 163, 184))

    buf = io.BytesIO()
    img.save(buf, format="JPEG", quality=90)
    return buf.getvalue()
