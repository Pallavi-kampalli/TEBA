import pytest
from backend.appliance_estimator_engine import estimate_appliance_drivers

def test_estimate_appliance_drivers_ranking():
    # AC + fan + fridge + geyser
    selected = ["ac", "fan", "fridge", "geyser"]
    res = estimate_appliance_drivers(selected, usage_level="medium")
    assert res["selected_count"] == 4
    assert len(res["appliances"]) == 4

    # AC (1500W * 4h = 6 kWh/day = 180 kWh/mo) is the top consumer
    assert res["appliances"][0]["key"] == "ac"
    assert res["appliances"][0]["monthly_kwh"] == 180.0
    assert "ac" in res["top_driver_keys"]

    # Percentages should sum to approximately 100%
    total_pct = sum(a["percentage"] for a in res["appliances"])
    assert 99.0 <= total_pct <= 101.0

def test_estimate_appliance_drivers_custom_hours():
    # Fridge 24h, Pump 1h
    selected = ["fridge", "pump"]
    res = estimate_appliance_drivers(selected, custom_hours={"pump": 2.0})
    pump_item = next(a for a in res["appliances"] if a["key"] == "pump")
    assert pump_item["hours_per_day"] == 2.0
