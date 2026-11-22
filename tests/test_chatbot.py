import pytest
from backend.chatbot_engine import process_chat_query

def test_chatbot_greeting():
    res_te = process_chat_query("నమస్కారం", lang="te")
    assert res_te["intent"] == "greeting"
    assert "తెలంగాణ విద్యుత్ సహాయకుడిని" in res_te["reply_te"]

    res_en = process_chat_query("hello", lang="en")
    assert res_en["intent"] == "greeting"
    assert "Telangana Electricity Assistant" in res_en["reply_en"]

def test_chatbot_due_date():
    mock_bill = {
        "fields": {"due_date": {"value": "20 Nov 2026"}}
    }
    res = process_chat_query("చివరి తేదీ ఎప్పుడు?", lang="te", current_bill=mock_bill)
    assert res["intent"] == "due_date"
    assert "20 Nov 2026" in res["reply_te"]

def test_chatbot_gruha_jyothi():
    # 142 units is below 200 threshold
    mock_bill = {
        "calculation": {"computed_components": {"units": 142}}
    }
    res = process_chat_query("గృహజ్యోతి పథకం వర్తిస్తుందా?", lang="te", current_bill=mock_bill)
    assert res["intent"] == "gruha_jyothi"
    assert "200" in res["reply_te"]
    assert "100%" in res["reply_te"]

def test_chatbot_appliance_tips():
    res = process_chat_query("AC వాడితే బిల్లు ఎంత అవుతుంది?", lang="te")
    assert res["intent"] == "appliance_info"
    assert "1500W" in res["reply_te"]
