"""
Telangana Electricity Bill Assistant (TEBA)
Appliance-Level What-If Simulator Engine
Strictly deterministic: Uses tariff engine, never LLM.

Computes estimated monthly kWh from appliance-hours using standard
rated wattages for common Indian household appliances.
"""

from typing import Dict, Any, List, Optional
from backend.tariff_engine import calculate_supported_bill


# Standard rated wattages for typical Indian household appliances (Watts).
# Sources: BEE India star-label ranges, TGERC consumer awareness pamphlets.
# These are indicative midpoint values for a "typical" appliance.
APPLIANCE_WATTAGE: Dict[str, Dict[str, Any]] = {
    "fan": {
        "wattage": 75,
        "default_hours": 10,
        "max_hours": 24,
    },
    "ac": {
        "wattage": 1500,
        "default_hours": 4,
        "max_hours": 24,
    },
    "fridge": {
        "wattage": 150,
        "default_hours": 24,
        "max_hours": 24,
    },
    "geyser": {
        "wattage": 2000,
        "default_hours": 0.5,
        "max_hours": 4,
    },
    "pump": {
        "wattage": 750,
        "default_hours": 1,
        "max_hours": 6,
    },
    "washing_machine": {
        "wattage": 500,
        "default_hours": 0.5,
        "max_hours": 3,
    },
    "tv": {
        "wattage": 100,
        "default_hours": 5,
        "max_hours": 24,
    },
    "inverter": {
        "wattage": 200,
        "default_hours": 2,
        "max_hours": 12,
    },
    "iron": {
        "wattage": 1000,
        "default_hours": 0.5,
        "max_hours": 3,
    },
    "microwave": {
        "wattage": 1200,
        "default_hours": 0.3,
        "max_hours": 3,
    },
    "dishwasher": {
        "wattage": 1800,
        "default_hours": 1,
        "max_hours": 4,
    },
    "lights": {
        "wattage": 100,  # ~5 LED bulbs * 20W each = 100W aggregate
        "default_hours": 6,
        "max_hours": 24,
    },
    "continuous": {
        "wattage": 50,  # Router, set-top box, chargers combined
        "default_hours": 24,
        "max_hours": 24,
    },
}


def compute_daily_units_from_appliances(
    appliance_hours: Dict[str, float]
) -> Dict[str, Any]:
    """
    Given a dict of {appliance_key: daily_hours}, computes the daily kWh
    per appliance and total daily kWh.

    Returns:
        {
            "appliances": [ { "key", "wattage", "hours", "daily_kwh" }, ... ],
            "total_daily_kwh": float,
            "total_monthly_kwh_30d": float,
        }
    """
    appliance_details: List[Dict[str, Any]] = []
    total_daily = 0.0

    for key, hours in appliance_hours.items():
        spec = APPLIANCE_WATTAGE.get(key)
        if spec is None:
            continue
        hours = max(0.0, min(float(hours), spec["max_hours"]))
        daily_kwh = round((spec["wattage"] * hours) / 1000.0, 3)
        total_daily += daily_kwh
        appliance_details.append({
            "key": key,
            "wattage": spec["wattage"],
            "hours": hours,
            "daily_kwh": daily_kwh,
        })

    # Sort by daily_kwh descending so the biggest consumer is first
    appliance_details.sort(key=lambda x: x["daily_kwh"], reverse=True)

    total_daily = round(total_daily, 2)
    return {
        "appliances": appliance_details,
        "total_daily_kwh": total_daily,
        "total_monthly_kwh_30d": round(total_daily * 30, 1),
    }


def simulate_appliance_scenario(
    appliance_hours: Dict[str, float],
    billing_days: int = 30,
    tariff_version_id: Optional[str] = None,
    gruha_jyothi_enrolled: bool = False,
) -> Dict[str, Any]:
    """
    Full what-if simulation: takes appliance daily hours, computes total
    units, then runs the TGERC tariff engine to produce the bill.

    This is strictly deterministic — no LLM involved.
    """
    usage = compute_daily_units_from_appliances(appliance_hours)
    total_units = round(usage["total_daily_kwh"] * billing_days, 1)

    bill = calculate_supported_bill(
        units=total_units,
        billing_days=billing_days,
        tariff_version_id=tariff_version_id,
        gruha_jyothi_enrolled=gruha_jyothi_enrolled,
    )

    return {
        "scenario_type": "APPLIANCE_WHAT_IF",
        "appliance_breakdown": usage["appliances"],
        "total_daily_kwh": usage["total_daily_kwh"],
        "total_units": total_units,
        "billing_days": billing_days,
        "estimated_bill": bill["net_supported_total"],
        "slab_category": bill["assigned_slab_category"],
        "energy_charges": bill["energy_charges"],
        "customer_charges": bill["customer_charges"],
        "electricity_duty": bill["electricity_duty"],
        "subsidy_amount": bill["subsidy_amount"],
        "scheme_applied": bill["scheme_applied"],
        "slab_breakdown": bill["slab_breakdown"],
    }


def get_appliance_catalog() -> List[Dict[str, Any]]:
    """Returns the full appliance catalog with wattages and defaults."""
    catalog = []
    for key, spec in APPLIANCE_WATTAGE.items():
        catalog.append({
            "key": key,
            "wattage": spec["wattage"],
            "default_hours": spec["default_hours"],
            "max_hours": spec["max_hours"],
        })
    return catalog
