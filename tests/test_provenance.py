"""
Unit Tests for Provenance Check and Explanations (FR-EXP-05, AT-06)
"""

from backend.explanation_engine import verify_numeric_provenance, generate_bill_explanation
from backend.tariff_engine import validate_and_recompute_bill


def test_provenance_blocks_hallucinations():
    allowed_numbers = {142.0, 541.60, 90.0, 8.52, 640.0}
    
    # Text with strictly allowed numbers
    valid_text = "Units consumed are 142 and total payable is ₹640."
    passed, violations = verify_numeric_provenance(valid_text, allowed_numbers)
    assert passed is True
    assert len(violations) == 0

    # Text with a hallucinated number ₹1850.50
    hallucinated_text = "Your special reward discount is ₹1850.50 on this bill."
    passed, violations = verify_numeric_provenance(hallucinated_text, allowed_numbers)
    assert passed is False
    assert 1850.50 in violations


def test_explanation_fallback_on_provenance_violation():
    extracted = {
        "previous_reading": 14210.0,
        "current_reading": 14352.0,
        "units_consumed": 142.0,
        "billing_days": 30,
        "total_amount_payable": 640.00
    }
    calc = validate_and_recompute_bill(extracted)
    
    # Inject hallucinated number
    fake_text = "You owe an unverified penalty of ₹7890.00 immediately."
    exp = generate_bill_explanation(calc, extracted, simulated_hallucinated_text=fake_text)
    
    assert exp["provenance_passed"] is False
    assert exp["fallback_used"] is True
    assert "7890" not in exp["summary_en"]
