"""
Telangana Electricity Bill Assistant (TEBA)
FastAPI REST Routes & API Endpoints
"""

from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from fastapi.responses import Response, JSONResponse
from typing import Optional, List, Dict, Any
from pydantic import BaseModel
import json

from backend.sample_bills import SAMPLE_BILLS_DATA, render_synthetic_bill_image
from backend.ocr_extractor import extract_bill_fields
from backend.tariff_engine import validate_and_recompute_bill
from backend.explanation_engine import generate_bill_explanation
from backend.variance_engine import decompose_bill_variance
from backend.forecast_engine import generate_forecast, simulate_what_if_scenario
from backend.appliance_simulator import simulate_appliance_scenario, get_appliance_catalog
from backend.seasonal_engine import compute_seasonal_baseline_comparison
from backend.savings_goal_engine import compute_savings_goal
from backend.appliance_estimator_engine import estimate_appliance_drivers
from backend.chatbot_engine import process_chat_query
from backend.acceptance_suite import run_all_acceptance_tests
from backend.config import TARIFF_VERSIONS, GRUHA_JYOTHI_CONFIG, SYSTEM_CONFIG

router = APIRouter(prefix="/api")


# In-memory history store per session (with full deletion support, FR-USR-05)
SESSION_HISTORY: Dict[str, List[Dict[str, Any]]] = {}


class ConfirmFieldsRequest(BaseModel):
    sample_id: Optional[str] = None
    fields: Dict[str, Any]
    user_enrolled_gj: Optional[bool] = False
    tariff_version_id: Optional[str] = None


class CompareBillsRequest(BaseModel):
    earlier_bill: Dict[str, Any]
    current_bill: Dict[str, Any]


class ForecastRequest(BaseModel):
    history: List[Dict[str, Any]]
    forecast_days: Optional[int] = 30
    tariff_version_id: Optional[str] = None
    gruha_jyothi_enrolled: Optional[bool] = False


class WhatIfRequest(BaseModel):
    base_daily_units: float
    percentage_change: Optional[float] = 0.0
    absolute_daily_change: Optional[float] = 0.0
    billing_days: Optional[int] = 30
    tariff_version_id: Optional[str] = None
    gruha_jyothi_enrolled: Optional[bool] = False


class ApplianceSimulatorRequest(BaseModel):
    appliance_hours: Dict[str, float]
    billing_days: Optional[int] = 30
    tariff_version_id: Optional[str] = None
    gruha_jyothi_enrolled: Optional[bool] = False


class SeasonalCompareRequest(BaseModel):
    current_bill: Dict[str, Any]
    history: List[Dict[str, Any]]
    use_mock_if_missing: Optional[bool] = False


class SavingsGoalRequest(BaseModel):
    target_bill: float
    billing_days: Optional[int] = 30
    current_daily_units: Optional[float] = None
    tariff_version_id: Optional[str] = None
    gruha_jyothi_enrolled: Optional[bool] = False


class ApplianceEstimatorRequest(BaseModel):
    selected_appliances: List[str]
    usage_level: Optional[str] = "medium"
    custom_hours: Optional[Dict[str, float]] = None
    target_or_actual_units: Optional[float] = None
    billing_days: Optional[int] = 30


class ChatRequest(BaseModel):
    message: str
    lang: Optional[str] = "te"
    current_bill: Optional[Dict[str, Any]] = None
    history: Optional[List[Dict[str, Any]]] = None


class PrivacyDeleteRequest(BaseModel):
    session_id: str


class AdminAuthRequest(BaseModel):
    passcode: str


@router.post("/admin/auth")
def verify_admin_auth(req: AdminAuthRequest):
    """
    Administrative & developer credential gate.
    Protects acceptance test runners, debug tools, and tariff engine inspection.
    """
    authorized_keys = ["admin123", "teba_admin_2026", "teba@energy2026"]
    if req.passcode.strip() in authorized_keys:
        return {
            "authorized": True,
            "role": "system_administrator",
            "token": "teba-admin-session-token"
        }
    raise HTTPException(status_code=401, detail="Unauthorized: Invalid administrative credentials.")


@router.get("/health")
def health():
    return {
        "status": "healthy",
        "service": "Telangana Electricity Bill Assistant (TEBA)",
        "version": "0.1.0",
        "active_tariff": SYSTEM_CONFIG["default_tariff_version"],
        "gruha_jyothi_status": GRUHA_JYOTHI_CONFIG["verification_status"]
    }


@router.get("/samples")
def get_sample_bills():
    """
    Returns pre-loaded sample bills for 1-click evaluation.
    """
    samples = []
    for sid, data in SAMPLE_BILLS_DATA.items():
        samples.append({
            "id": sid,
            "title": data.get("title", sid),
            "discom": data.get("discom"),
            "category": data.get("consumer_category"),
            "units": data.get("units_consumed"),
            "total": data.get("total_amount_payable"),
            "is_gruha_jyothi": data.get("is_gruha_jyothi", False)
        })
    return {"samples": samples}


@router.get("/samples/{sample_id}/image")
def get_sample_bill_image(sample_id: str):
    """
    Returns rendered JPEG image of a sample bill.
    """
    if sample_id not in SAMPLE_BILLS_DATA:
        # Fallback to standard
        sample_id = "tgspdcl_standard_142"
    
    img_bytes = render_synthetic_bill_image(SAMPLE_BILLS_DATA[sample_id])
    return Response(content=img_bytes, media_type="image/jpeg")


@router.post("/bill/process")
async def process_bill_upload(
    file: Optional[UploadFile] = File(None),
    sample_id: Optional[str] = Form(None),
    simulate_low_conf: Optional[bool] = Form(False),
    is_non_bill: Optional[bool] = Form(False)
):
    """
    Stage 1: Image intake, quality check, layout identification & extraction.
    Complies with FR-UPL and FR-EXT.
    """
    filename = "bill.jpg"
    image_bytes = None

    if file:
        filename = file.filename or "upload.jpg"
        image_bytes = await file.read()
    elif sample_id and sample_id in SAMPLE_BILLS_DATA:
        image_bytes = render_synthetic_bill_image(SAMPLE_BILLS_DATA[sample_id])
    else:
        # Default to standard sample
        sample_id = "tgspdcl_standard_142"
        image_bytes = render_synthetic_bill_image(SAMPLE_BILLS_DATA[sample_id])

    # Run OCR & Extraction
    extraction = extract_bill_fields(
        image_bytes=image_bytes,
        filename=filename,
        sample_id=sample_id,
        simulate_low_confidence=bool(simulate_low_conf),
        is_non_bill=bool(is_non_bill)
    )

    if not extraction.get("success", False):
        return JSONResponse(status_code=400, content=extraction)

    return extraction


@router.post("/bill/calculate")
def calculate_and_explain(req: ConfirmFieldsRequest):
    """
    Stage 2: Deterministic calculation, arithmetic verification,
    provenance-checked explanation, and itemized breakdown.
    Complies with FR-CAL, FR-EXP, FR-LNG.
    """
    # Normalize extracted/user-confirmed fields
    norm_fields = {}
    for k, v in req.fields.items():
        if isinstance(v, dict) and "value" in v:
            norm_fields[k] = v["value"]
        else:
            norm_fields[k] = v

    if req.user_enrolled_gj is not None:
        norm_fields["user_enrolled_gj"] = req.user_enrolled_gj

    # Deterministic Engine Calculation
    calc_res = validate_and_recompute_bill(norm_fields, tariff_version_id=req.tariff_version_id)

    # Explanation Generation
    explanation = generate_bill_explanation(calc_res, req.fields)

    return {
        "success": True,
        "calculation": calc_res,
        "explanation": explanation
    }


@router.post("/bill/compare")
def compare_bills(req: CompareBillsRequest):
    """
    Trace it: Bill Variance Waterfall (Appendix A).
    """
    return decompose_bill_variance(req.earlier_bill, req.current_bill)


@router.post("/bill/seasonal-compare")
def compare_seasonal_baseline(req: SeasonalCompareRequest):
    """
    Compare this month with the same month last year when history exists.
    """
    return compute_seasonal_baseline_comparison(
        current_bill=req.current_bill,
        history=req.history,
        use_mock_if_missing=bool(req.use_mock_if_missing)
    )


@router.post("/bill/savings-goal")
def calculate_savings_goal(req: SavingsGoalRequest):
    """
    Savings goal: calculates daily unit budget to hit a target bill amount.
    """
    return compute_savings_goal(
        target_bill=req.target_bill,
        billing_days=req.billing_days or 30,
        current_daily_units=req.current_daily_units,
        tariff_version_id=req.tariff_version_id,
        gruha_jyothi_enrolled=bool(req.gruha_jyothi_enrolled)
    )


@router.post("/bill/appliance-estimate")
def get_appliance_estimates(req: ApplianceEstimatorRequest):
    """
    Appliance estimator: quick checklist estimating which appliances drive the most units.
    """
    return estimate_appliance_drivers(
        selected_appliances=req.selected_appliances,
        usage_level=req.usage_level or "medium",
        custom_hours=req.custom_hours,
        target_or_actual_units=req.target_or_actual_units,
        billing_days=req.billing_days or 30
    )


@router.post("/chat")
def handle_chat_message(req: ChatRequest):
    """
    Telugu & English bilingual voice assistant & chatbot endpoint.
    """
    return process_chat_query(
        query=req.message,
        lang=req.lang or "te",
        current_bill=req.current_bill,
        history=req.history
    )


@router.post("/bill/forecast")
def forecast_consumption(req: ForecastRequest):
    """
    See it coming: Consumption trend and responsible range forecast.
    """
    return generate_forecast(
        history=req.history,
        forecast_days=req.forecast_days or 30,
        tariff_version_id=req.tariff_version_id,
        gruha_jyothi_enrolled=bool(req.gruha_jyothi_enrolled)
    )


@router.post("/bill/scenario")
def simulate_scenario(req: WhatIfRequest):
    """
    What-if scenario recalculation.
    """
    return simulate_what_if_scenario(
        base_daily_units=req.base_daily_units,
        percentage_change=req.percentage_change or 0.0,
        absolute_daily_change=req.absolute_daily_change or 0.0,
        billing_days=req.billing_days or 30,
        tariff_version_id=req.tariff_version_id,
        gruha_jyothi_enrolled=bool(req.gruha_jyothi_enrolled)
    )


@router.post("/bill/simulate-appliances")
def simulate_appliances(req: ApplianceSimulatorRequest):
    """
    Appliance-level what-if simulator.
    Uses the deterministic tariff engine — not LLM.
    """
    return simulate_appliance_scenario(
        appliance_hours=req.appliance_hours,
        billing_days=req.billing_days or 30,
        tariff_version_id=req.tariff_version_id,
        gruha_jyothi_enrolled=bool(req.gruha_jyothi_enrolled),
    )


@router.get("/appliance-catalog")
def get_appliance_catalog_endpoint():
    """
    Returns the full list of supported appliances with wattage and default hours.
    """
    return {"appliances": get_appliance_catalog()}


@router.get("/tariff/config")
def get_tariff_orders():
    """
    Returns official TGERC tariff configuration and Gruha Jyothi parameters.
    """
    return {
        "tariff_versions": TARIFF_VERSIONS,
        "gruha_jyothi": GRUHA_JYOTHI_CONFIG,
        "system_config": SYSTEM_CONFIG
    }


@router.get("/acceptance-tests")
def run_acceptance_tests():
    """
    Runs automated validation of all 18 Acceptance Tests (AT-01 through AT-18).
    """
    return run_all_acceptance_tests()


@router.post("/privacy/delete")
def delete_user_data(req: PrivacyDeleteRequest):
    """
    DPDP-compliant complete history purge.
    """
    sid = req.session_id
    if sid in SESSION_HISTORY:
        del SESSION_HISTORY[sid]
    return {
        "success": True,
        "message_te": "మీ బిల్లుల డేటా మరియు విశ్లేషణ పూర్తిగా తొలగించబడ్డాయి. సర్వర్‌లో ఏ రికార్డు నిల్వ ఉండదు.",
        "message_en": "Your bill data and analysis have been permanently purged. No history retained."
    }
