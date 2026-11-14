"""
Unit & Integration Tests for:
1. Monthly Consumption History Dashboard & Forecasting
2. Extracted Bill Field Verification & Arithmetic Validation
"""

from backend.forecast_engine import generate_forecast
from backend.tariff_engine import validate_and_recompute_bill, calculate_supported_bill
from backend.explanation_engine import generate_bill_explanation
from backend.sample_bills import SAMPLE_BILLS_DATA


def test_consumption_history_forecast_with_5_cycles():
    """Verify that a 5-6 cycle history generates a valid, bounded forecast."""
    history = [
        {"units_consumed": 110, "billing_days": 30, "total_amount_payable": 490, "bill_date": "2026-05-15"},
        {"units_consumed": 125, "billing_days": 31, "total_amount_payable": 558, "bill_date": "2026-06-15"},
        {"units_consumed": 130, "billing_days": 30, "total_amount_payable": 582, "bill_date": "2026-07-15"},
        {"units_consumed": 120, "billing_days": 28, "total_amount_payable": 533, "bill_date": "2026-08-15"},
        {"units_consumed": 135, "billing_days": 30, "total_amount_payable": 605, "bill_date": "2026-09-15"},
        {"units_consumed": 142, "billing_days": 30, "total_amount_payable": 640, "bill_date": "2026-10-15"},
    ]
    forecast = generate_forecast(history, forecast_days=30)
    
    assert forecast["can_forecast"] is True
    assert "range" in forecast
    assert forecast["range"]["units"]["lower"] > 0
    assert forecast["range"]["units"]["central"] > forecast["range"]["units"]["lower"]
    assert forecast["range"]["units"]["upper"] >= forecast["range"]["units"]["central"]
    assert forecast["range"]["bill_amount"]["central"] > 0


def test_consumption_history_abstention_when_insufficient():
    """Verify that fewer than min_cycles history abstains and provides informative note."""
    history = [
        {"units_consumed": 142, "billing_days": 30, "total_amount_payable": 640, "bill_date": "2026-10-15"}
    ]
    forecast = generate_forecast(history, forecast_days=30)
    
    assert forecast["can_forecast"] is False
    assert "range" not in forecast
    assert "message_en" in forecast
    assert "at least" in forecast["message_en"]


def test_field_verification_arithmetic_consistency():
    """Verify that Current - Previous matches Units and calculates correct tariff."""
    fields = {
        "previous_reading": 4210.0,
        "current_reading": 4408.0,
        "multiplying_factor": 1.0,
        "units_consumed": 198.0,
        "billing_days": 33,
        "total_amount_payable": 1040.0
    }
    calc = validate_and_recompute_bill(fields)
    
    assert calc["readings_valid"] is True
    assert calc["units_derived_from_readings"] == 198.0
    assert calc["computed_components"]["units"] == 198.0


def test_field_verification_correction_updates_bill():
    """Verify that if a user corrects an incorrectly extracted field, the tariff updates."""
    # Originally 142 units
    fields_corrected = {
        "previous_reading": 14210.0,
        "current_reading": 14310.0,  # corrected from 14352
        "units_consumed": 100.0,     # 100 units is Category A
        "billing_days": 30,
        "total_amount_payable": 252.0
    }
    calc = validate_and_recompute_bill(fields_corrected)
    
    assert calc["units_derived_from_readings"] == 100.0
    assert calc["computed_components"]["assigned_slab_category"] == "CAT_A"


def test_ai_explanation_includes_meter_readings():
    """Verify that AI explanation incorporates meter readings context without blaming appliances."""
    fields = {
        "previous_reading": 4210.0,
        "current_reading": 4408.0,
        "units_consumed": 198.0,
        "billing_days": 33,
        "total_amount_payable": 810.0
    }
    calc = validate_and_recompute_bill(fields)
    exp = generate_bill_explanation(calc, fields)
    
    assert "4210" in exp["summary_en"]
    assert "4408" in exp["summary_en"]
    assert "198" in exp["summary_en"]
    assert exp["provenance_passed"] is True
