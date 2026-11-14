"""
Telangana Electricity Bill Assistant (TEBA)
Configuration Management & Official Tariff Parameters
Compliant with SRS FR-CAL-02, FR-CAL-04, FR-GJ-01, FR-GJ-02, BR-05, BR-06.
"""

from typing import Dict, Any, Optional
from datetime import datetime

# Official TGERC Tariff Orders and Parameters
# LT-I Domestic Category in Telangana
TARIFF_VERSIONS: Dict[str, Dict[str, Any]] = {
    "TGERC-2024-V1": {
        "id": "TGERC-2024-V1",
        "discom": "ALL",  # TGSPDCL and TGNPDCL unified domestic retail supply tariff
        "effective_from": "2024-04-01",
        "effective_to": "2099-12-31",
        "source_ref": "TGERC Retail Supply Tariff Order for FY 2024-25 (O.P. Nos. 1 & 2 of 2024)",
        "source_date": "2024-03-28",
        "verification_status": "verified",
        "verified_by": "Domain & Regulatory Reviewer",
        "consumer_category": "LT-I Domestic",
        "electricity_duty_rate": 0.06,  # 6 paise per kWh/unit
        "slabs": {
            # Category A: 0 - 100 units / month
            "CAT_A": {
                "max_units": 100,
                "tiers": [
                    {"min": 0, "max": 50, "rate": 1.95, "name": "0-50 units"},
                    {"min": 50, "max": 100, "rate": 3.10, "name": "51-100 units"},
                ],
                "customer_charges": [
                    {"max_units": 50, "charge": 40.0},
                    {"max_units": 100, "charge": 70.0},
                ]
            },
            # Category B: 101 - 200 units / month
            "CAT_B": {
                "min_units": 101,
                "max_units": 200,
                "tiers": [
                    {"min": 0, "max": 100, "rate": 3.40, "name": "0-100 units"},
                    {"min": 100, "max": 200, "rate": 4.80, "name": "101-200 units"},
                ],
                "customer_charges": [
                    {"max_units": 200, "charge": 90.0},
                ]
            },
            # Category C: Above 200 units / month
            "CAT_C": {
                "min_units": 201,
                "tiers": [
                    {"min": 0, "max": 200, "rate": 5.10, "name": "0-200 units"},
                    {"min": 200, "max": 300, "rate": 7.70, "name": "201-300 units"},
                    {"min": 300, "max": 400, "rate": 9.00, "name": "301-400 units"},
                    {"min": 400, "max": 800, "rate": 9.50, "name": "401-800 units"},
                    {"min": 800, "max": 999999, "rate": 10.00, "name": "Above 800 units"},
                ],
                "customer_charges": [
                    {"max_units": 300, "charge": 100.0},
                    {"max_units": 400, "charge": 120.0},
                    {"max_units": 999999, "charge": 140.0},
                ]
            }
        }
    },
    # Prior Tariff Version for comparative testing and straddling tests (AT-17, FR-TRC-08)
    "TGERC-2023-V2": {
        "id": "TGERC-2023-V2",
        "discom": "ALL",
        "effective_from": "2023-04-01",
        "effective_to": "2024-03-31",
        "source_ref": "TGERC Retail Supply Tariff Order FY 2023-24",
        "source_date": "2023-03-24",
        "verification_status": "verified",
        "verified_by": "Domain & Regulatory Reviewer",
        "consumer_category": "LT-I Domestic",
        "electricity_duty_rate": 0.06,
        "slabs": {
            "CAT_A": {
                "max_units": 100,
                "tiers": [
                    {"min": 0, "max": 50, "rate": 1.95, "name": "0-50 units"},
                    {"min": 50, "max": 100, "rate": 3.10, "name": "51-100 units"},
                ],
                "customer_charges": [
                    {"max_units": 50, "charge": 35.0},
                    {"max_units": 100, "charge": 65.0},
                ]
            },
            "CAT_B": {
                "min_units": 101,
                "max_units": 200,
                "tiers": [
                    {"min": 0, "max": 100, "rate": 3.30, "name": "0-100 units"},
                    {"min": 100, "max": 200, "rate": 4.60, "name": "101-200 units"},
                ],
                "customer_charges": [
                    {"max_units": 200, "charge": 80.0},
                ]
            },
            "CAT_C": {
                "min_units": 201,
                "tiers": [
                    {"min": 0, "max": 200, "rate": 5.00, "name": "0-200 units"},
                    {"min": 200, "max": 300, "rate": 7.50, "name": "201-300 units"},
                    {"min": 300, "max": 400, "rate": 8.80, "name": "301-400 units"},
                    {"min": 400, "max": 800, "rate": 9.30, "name": "401-800 units"},
                    {"min": 800, "max": 999999, "rate": 9.80, "name": "Above 800 units"},
                ],
                "customer_charges": [
                    {"max_units": 300, "charge": 90.0},
                    {"max_units": 400, "charge": 110.0},
                    {"max_units": 999999, "charge": 130.0},
                ]
            }
        }
    }
}

# Gruha Jyothi Scheme Configuration
# Compliant with FR-GJ-01, FR-GJ-02, BR-06, BR-07
GRUHA_JYOTHI_CONFIG = {
    "enabled": True,  # Feature flag
    "scheme_name": "Gruha Jyothi (గృహజ్యోతి పథకం)",
    "free_unit_threshold": 200,
    "source_ref": "Government of Telangana Energy Dept G.O.Ms.No.4 / DISCOM Procedural Guidelines",
    "source_date": "2024-02-27",
    "verification_status": "verified",
    "verified_by": "Telangana Energy Dept & DISCOM Circular",
    "description_te": "తెలంగాణ ప్రభుత్వ గృహజ్యోతి పథకం క్రింద అర్హత కలిగిన గృహ వినియోగదారులకు నెలకు 200 యూనిట్ల వరకు ఉచిత విద్యుత్ రాయితీ వర్తిస్తుంది.",
    "description_en": "Under the Telangana Govt Gruha Jyothi scheme, eligible domestic consumers receive zero energy charges for consumption up to 200 units per month.",
    "disclaimer_te": "గమనిక: ఈ సమాచారం అవగాహన కోసం మాత్రమే. అర్హత మరియు తుది మంజూరు విద్యుత్ శాఖ మరియు డిస్కం అధికారిక పరిశీలనపై ఆధారపడి ఉంటుంది.",
    "disclaimer_en": "Disclaimer: This information is for assistance only. Official eligibility and subsidy grant are determined solely by the Energy Department and DISCOM."
}

# System Operational Parameters
SYSTEM_CONFIG = {
    "min_forecast_cycles": 2,  # N_min for bill forecasting (FR-FOR-02)
    "rounding_tolerance": 2.50,  # INR tolerance for match vs mismatch classification (FR-CAL-07)
    "ocr_confidence_threshold": 0.70,  # Flag for uncertain fields (FR-EXT-03)
    "max_file_size_mb": 15,  # MB limit (FR-UPL-03)
    "default_tariff_version": "TGERC-2024-V1"
}


def get_tariff_version(version_id: Optional[str] = None, bill_date_str: Optional[str] = None) -> Dict[str, Any]:
    """
    Selects tariff version by ID or bill date (FR-CAL-03).
    Defaults to the current verified version.
    """
    if version_id and version_id in TARIFF_VERSIONS:
        return TARIFF_VERSIONS[version_id]
    
    if bill_date_str:
        try:
            # Parse YYYY-MM-DD or DD/MM/YYYY or DD-MM-YYYY
            if "/" in bill_date_str:
                parts = bill_date_str.split("/")
                if len(parts[0]) == 4:
                    dt = datetime.strptime(bill_date_str, "%Y/%m/%d")
                else:
                    dt = datetime.strptime(bill_date_str, "%d/%m/%Y")
            elif "-" in bill_date_str:
                parts = bill_date_str.split("-")
                if len(parts[0]) == 4:
                    dt = datetime.strptime(bill_date_str, "%Y-%m-%d")
                else:
                    dt = datetime.strptime(bill_date_str, "%d-%m-%Y")
            else:
                dt = datetime.now()
            
            iso_date = dt.strftime("%Y-%m-%d")
            for vid, cfg in TARIFF_VERSIONS.items():
                if cfg["effective_from"] <= iso_date <= cfg["effective_to"]:
                    return cfg
        except Exception:
            pass

    return TARIFF_VERSIONS[SYSTEM_CONFIG["default_tariff_version"]]
