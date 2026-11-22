import pytest
from backend.appliance_simulator import (
    APPLIANCE_WATTAGE,
    compute_daily_units_from_appliances,
    simulate_appliance_scenario,
    get_appliance_catalog,
)

def test_appliance_catalog():
    catalog = get_appliance_catalog()
    assert len(catalog) >= 10
    keys = [item["key"] for item in catalog]
    assert "ac" in keys
    assert "fan" in keys
    assert "fridge" in keys

def test_compute_daily_units():
    # Fan 10 hrs (75W -> 0.75 kWh), AC 4 hrs (1500W -> 6.0 kWh)
    hours = {"fan": 10, "ac": 4}
    res = compute_daily_units_from_appliances(hours)
    assert res["total_daily_kwh"] == 6.75
    assert res["total_monthly_kwh_30d"] == 202.5

def test_simulate_appliance_scenario_tariff():
    # AC 2 hrs/day = 3 kWh/day * 30 days = 90 units (Cat A: <= 100 units)
    res = simulate_appliance_scenario({"ac": 2}, billing_days=30)
    assert res["total_units"] == 90.0
    assert res["slab_category"] == "CAT_A"
    assert res["estimated_bill"] > 0

    # AC 6 hrs/day = 9 kWh/day * 30 days = 270 units (Cat C: > 200 units)
    res_high = simulate_appliance_scenario({"ac": 6}, billing_days=30)
    assert res_high["total_units"] == 270.0
    assert res_high["slab_category"] == "CAT_C"
    assert res_high["estimated_bill"] > res["estimated_bill"]
