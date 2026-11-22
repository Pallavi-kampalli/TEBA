import pytest
from backend.seasonal_engine import (
    parse_month_year,
    get_season_info,
    compute_seasonal_baseline_comparison,
)

def test_parse_month_year():
    assert parse_month_year("2026-10-15") == (2026, 10)
    assert parse_month_year("October 2026") == (2026, 10)
    assert parse_month_year("15/05/2025") == (2025, 5)

def test_seasonal_baseline_no_history():
    current_bill = {"bill_date": "2026-10-15", "units": 142, "total": 640}
    history = [
        {"bill_date": "2026-09-15", "units": 135, "total": 605},
        {"bill_date": "2026-08-15", "units": 120, "total": 533},
    ]
    res = compute_seasonal_baseline_comparison(current_bill, history, use_mock_if_missing=False)
    assert res["has_baseline"] is False
    assert "October 2025" in res["searched_baseline_month_en"]

def test_seasonal_baseline_with_matching_history():
    current_bill = {"bill_date": "2026-10-15", "units": 142, "days": 30, "total": 640}
    history = [
        {"bill_date": "2025-10-15", "units": 130, "days": 30, "total": 580},
    ]
    res = compute_seasonal_baseline_comparison(current_bill, history)
    assert res["has_baseline"] is True
    assert res["comparison"]["units_diff"] == 12.0
    assert res["comparison"]["is_higher"] is True
    assert res["season_info"]["season_key"] == "post_monsoon"
