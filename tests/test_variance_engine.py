"""
Unit Tests for Bill Variance Waterfall Engine (FR-TRC, Appendix A)
"""

import pytest
from backend.variance_engine import decompose_bill_variance


def test_variance_decomposition_exact_sum():
    bill_1 = {
        "service_number": "100428951",
        "units_consumed": 120.0,
        "billing_days": 28,
        "total_amount_payable": 533.0,
        "tariff_version_id": "TGERC-2024-V1",
        "bill_date": "2026-09-02",
        "arrears": 0.0,
        "adjustments": 0.0
    }
    bill_2 = {
        "service_number": "100428951",
        "units_consumed": 142.0,
        "billing_days": 30,
        "total_amount_payable": 640.0,
        "tariff_version_id": "TGERC-2024-V1",
        "bill_date": "2026-10-02",
        "arrears": 0.0,
        "adjustments": 0.0
    }

    result = decompose_bill_variance(bill_1, bill_2)
    assert result["success"] is True

    total_change = result["total_change"]
    assert total_change == round(640.0 - 533.0, 2)  # 107.0

    # Components must sum strictly to total_change
    component_sum = round(
        result["billing_days_effect"] +
        result["daily_usage_effect"] +
        result["tariff_effect"] +
        result["visible_items_effect"] +
        result["unexplained_residual"],
        2
    )
    assert abs(component_sum - total_change) < 0.001


def test_cross_connection_rejection():
    b1 = {"service_number": "11111111", "units_consumed": 100, "total_amount_payable": 300}
    b2 = {"service_number": "22222222", "units_consumed": 120, "total_amount_payable": 400}
    res = decompose_bill_variance(b1, b2)
    assert res["success"] is False
    assert res["error_type"] == "CONNECTION_MISMATCH"
