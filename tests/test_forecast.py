"""
Unit Tests for Consumption Trend & Forecast Engine (FR-FOR)
"""

from backend.forecast_engine import generate_forecast, simulate_what_if_scenario


def test_forecast_abstention_on_insufficient_history():
    single_bill = [{"units_consumed": 140, "billing_days": 30, "total_amount_payable": 630}]
    res = generate_forecast(single_bill)
    assert res["can_forecast"] is False
    assert "range" not in res
    assert "at least 2" in res["message_en"]


def test_forecast_generation_with_sufficient_history():
    history = [
        {"units_consumed": 130, "billing_days": 30, "total_amount_payable": 580, "bill_date": "2026-08-01"},
        {"units_consumed": 145, "billing_days": 30, "total_amount_payable": 650, "bill_date": "2026-09-01"},
        {"units_consumed": 140, "billing_days": 30, "total_amount_payable": 630, "bill_date": "2026-10-01"}
    ]
    res = generate_forecast(history, forecast_days=30)
    assert res["can_forecast"] is True
    assert "range" in res
    rng = res["range"]
    assert rng["units"]["lower"] <= rng["units"]["central"] <= rng["units"]["upper"]
    assert rng["bill_amount"]["lower"] <= rng["bill_amount"]["central"] <= rng["bill_amount"]["upper"]


def test_what_if_scenario_simulation():
    res = simulate_what_if_scenario(base_daily_units=5.0, percentage_change=-20.0, billing_days=30)
    assert res["scenario_type"] == "USER_SIMULATION"
    assert res["simulated_units"] == 120.0  # 5 * 0.8 * 30
    assert res["is_saving"] is True
    assert res["simulated_bill"] < res["base_bill"]
