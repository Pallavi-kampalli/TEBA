"""
Unit Tests for Deterministic Tariff Engine (FR-CAL)
"""

import pytest
from backend.tariff_engine import (
    compute_energy_charges,
    compute_customer_charges,
    compute_electricity_duty,
    calculate_supported_bill,
    validate_and_recompute_bill
)
from backend.config import TARIFF_VERSIONS


@pytest.fixture
def tariff_2024():
    return TARIFF_VERSIONS["TGERC-2024-V1"]


def test_category_a_tariff(tariff_2024):
    # Test 40 units (within 0-50 @ 1.95)
    cost, breakdown, cat = compute_energy_charges(40, tariff_2024)
    assert cat == "CAT_A"
    assert cost == round(40 * 1.95, 2)  # 78.0

    # Test 80 units (50 @ 1.95 + 30 @ 3.10 = 97.5 + 93.0 = 190.5)
    cost, breakdown, cat = compute_energy_charges(80, tariff_2024)
    assert cat == "CAT_A"
    assert cost == 190.50
    assert len(breakdown) == 2


def test_category_b_tariff(tariff_2024):
    # Test 142 units (Cat B: 100 @ 3.40 = 340, 42 @ 4.80 = 201.60 -> Total = 541.60)
    cost, breakdown, cat = compute_energy_charges(142, tariff_2024)
    assert cat == "CAT_B"
    assert cost == 541.60
    assert len(breakdown) == 2


def test_category_c_tariff(tariff_2024):
    # Test 250 units (Cat C: 200 @ 5.10 = 1020, 50 @ 7.70 = 385 -> Total = 1405.00)
    cost, breakdown, cat = compute_energy_charges(250, tariff_2024)
    assert cat == "CAT_C"
    assert cost == 1405.00


def test_electricity_duty_and_customer_charges(tariff_2024):
    # 142 units -> Duty = 142 * 0.06 = 8.52
    duty = compute_electricity_duty(142, tariff_2024)
    assert duty == 8.52

    # Cat B customer charge is 90.0
    cust = compute_customer_charges(142, "CAT_B", tariff_2024)
    assert cust == 90.0


def test_gruha_jyothi_subsidy():
    # Enrolled with 150 units (<= 200 units threshold)
    res = calculate_supported_bill(units=150, gruha_jyothi_enrolled=True)
    assert res["scheme_applied"] is True
    assert res["subsidy_amount"] == res["energy_charges"]
    # Net supported total should be customer charges + duty only
    expected_net = round(res["customer_charges"] + res["electricity_duty"], 2)
    assert res["net_supported_total"] == expected_net

    # Consumption exceeding 200 units (210 units) -> Subsidy should not apply
    res_exceeded = calculate_supported_bill(units=210, gruha_jyothi_enrolled=True)
    assert res_exceeded["scheme_applied"] is False
    assert res_exceeded["subsidy_amount"] == 0.0


def test_meter_rollover_logic():
    # Meter rolls over from 9950 to 0050 -> 100 units
    extracted = {
        "previous_reading": 9950.0,
        "current_reading": 50.0,
        "multiplying_factor": 1.0,
        "units_consumed": 100.0,
        "billing_days": 30,
        "total_amount_payable": 340.0
    }
    val = validate_and_recompute_bill(extracted)
    assert val["readings_valid"] is True
    assert val["units_derived_from_readings"] == 100.0


def test_neutral_discrepancy_wording():
    # Printed total is inconsistent
    extracted = {
        "previous_reading": 1000.0,
        "current_reading": 1142.0,
        "units_consumed": 142.0,
        "billing_days": 30,
        "total_amount_payable": 999.00  # Discrepancy
    }
    val = validate_and_recompute_bill(extracted)
    assert val["match_status"] == "Mismatch"
    note = val["explanation_note_en"]
    assert "verification with the DISCOM" in note
    assert "overcharge" not in note.lower()
