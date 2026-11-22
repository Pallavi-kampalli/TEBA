"""
Telangana Electricity Bill Assistant (TEBA)
Appliance Estimator Engine
Quick checklist of household appliances that estimates and ranks which appliances drive the most units.
Strictly deterministic: Uses rated power equations and TGERC domestic usage benchmarks.
"""

from typing import Dict, Any, List, Optional
from backend.appliance_simulator import APPLIANCE_WATTAGE


USAGE_PRESETS: Dict[str, Dict[str, float]] = {
    "low": {
        "ac": 2.0, "fridge": 18.0, "geyser": 0.3, "pump": 0.5,
        "washing_machine": 0.25, "tv": 2.5, "inverter": 1.0,
        "iron": 0.2, "microwave": 0.15, "dishwasher": 0.5,
        "fan": 6.0, "lights": 4.0, "continuous": 24.0
    },
    "medium": {
        "ac": 4.0, "fridge": 24.0, "geyser": 0.75, "pump": 1.0,
        "washing_machine": 0.5, "tv": 5.0, "inverter": 2.0,
        "iron": 0.5, "microwave": 0.3, "dishwasher": 1.0,
        "fan": 12.0, "lights": 6.0, "continuous": 24.0
    },
    "high": {
        "ac": 8.0, "fridge": 24.0, "geyser": 1.5, "pump": 2.0,
        "washing_machine": 1.0, "tv": 8.0, "inverter": 4.0,
        "iron": 1.0, "microwave": 0.6, "dishwasher": 2.0,
        "fan": 18.0, "lights": 8.0, "continuous": 24.0
    }
}


def estimate_appliance_drivers(
    selected_appliances: List[str],
    usage_level: str = "medium",
    custom_hours: Optional[Dict[str, float]] = None,
    target_or_actual_units: Optional[float] = None,
    billing_days: int = 30
) -> Dict[str, Any]:
    """
    Ranks selected appliances by estimated monthly kWh consumption.
    Identifies top drivers and provides percentage share of consumption.
    """
    days = max(1, int(billing_days))
    level = usage_level if usage_level in USAGE_PRESETS else "medium"
    preset_hours = USAGE_PRESETS[level]
    custom_hrs = custom_hours or {}

    items: List[Dict[str, Any]] = []
    total_raw_monthly_kwh = 0.0

    for key in selected_appliances:
        spec = APPLIANCE_WATTAGE.get(key)
        if not spec:
            continue

        hours = custom_hrs.get(key, preset_hours.get(key, spec["default_hours"]))
        hours = max(0.0, min(float(hours), spec["max_hours"]))
        daily_kwh = (spec["wattage"] * hours) / 1000.0
        monthly_kwh = daily_kwh * days
        total_raw_monthly_kwh += monthly_kwh

        items.append({
            "key": key,
            "wattage": spec["wattage"],
            "hours_per_day": round(hours, 1),
            "daily_kwh": round(daily_kwh, 2),
            "monthly_kwh": round(monthly_kwh, 1),
        })

    # Sort descending by monthly consumption
    items.sort(key=lambda x: x["monthly_kwh"], reverse=True)

    # Calculate percentage contributions
    total_units_sum = total_raw_monthly_kwh if total_raw_monthly_kwh > 0 else 1.0
    for it in items:
        pct = round((it["monthly_kwh"] / total_units_sum) * 100, 1)
        it["percentage"] = pct

    # Identify primary top drivers (e.g. top 2 or 3 accounting for majority)
    top_drivers = items[:3]
    top_keys = [t["key"] for t in top_drivers]

    return {
        "usage_level": level,
        "billing_days": days,
        "selected_count": len(items),
        "total_estimated_units": round(total_raw_monthly_kwh, 1),
        "target_or_actual_units": target_or_actual_units,
        "appliances": items,
        "top_drivers": top_drivers,
        "top_driver_keys": top_keys,
    }
