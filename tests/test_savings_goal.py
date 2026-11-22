import pytest
from backend.savings_goal_engine import compute_savings_goal

def test_savings_goal_normal():
    # Target ₹500 for 30 days
    res = compute_savings_goal(target_bill=500.0, billing_days=30, current_daily_units=4.7)
    assert res["success"] is True
    assert res["achievable"] is True
    assert res["daily_budget"] > 0
    assert res["calculated_bill"] <= 500.0
    # Current daily is 4.7, so reduction is needed
    assert res["reduction_needed"] > 0

def test_savings_goal_gruha_jyothi_zero():
    # Target ₹0 with Gruha Jyothi
    res = compute_savings_goal(target_bill=0.0, billing_days=30, gruha_jyothi_enrolled=True)
    assert res["success"] is True
    assert res["max_units"] == 200.0
    assert res["daily_budget"] == round(200.0 / 30, 2)

def test_savings_goal_unachievable_low():
    # Target ₹10 without subsidy is below fixed customer charges
    res = compute_savings_goal(target_bill=10.0, billing_days=30, gruha_jyothi_enrolled=False)
    assert res["achievable"] is False
    assert res["min_possible_bill"] >= 40.0
