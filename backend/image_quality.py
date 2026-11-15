"""
Telangana Electricity Bill Assistant (TEBA)
Image Quality Assessment Gate
Compliant with SRS FR-UPL-04, FR-UPL-05, FR-UPL-08, AT-01, AT-02.
"""

from typing import Dict, Any, Tuple
import io
from PIL import Image, ImageStat, ImageFilter


def analyze_image_quality(image_bytes: bytes) -> Dict[str, Any]:
    """
    Evaluates image quality for blur, glare, low resolution, and dimensions.
    Returns quality score, pass/fail decision, and bilingual guidance.
    """
    try:
        img = Image.open(io.BytesIO(image_bytes))
    except Exception as e:
        return {
            "passed": False,
            "error_code": "INVALID_IMAGE_FILE",
            "message_te": "చెల్లని చిత్రం లేదా ఫైల్ ఫార్మాట్. దయచేసి స్పష్టమైన JPEG, PNG లేదా PDF సమర్పించండి.",
            "message_en": "Invalid image or file format. Please upload a clear JPEG, PNG, or PDF.",
            "metrics": {}
        }

    width, height = img.size
    
    # 1. Resolution Check
    if width < 350 or height < 350:
        return {
            "passed": False,
            "error_code": "LOW_RESOLUTION",
            "message_te": f"చిత్రం రిజల్యూషన్ చాలా తక్కువగా ఉంది ({width}x{height} పిక్సెల్స్). దయచేసి దగ్గరగా వెళ్లి స్పష్టంగా తీయండి.",
            "message_en": f"Image resolution is too low ({width}x{height} px). Please move closer and retake with higher clarity.",
            "metrics": {"width": width, "height": height}
        }

    # Convert to grayscale for contrast and edge evaluation
    gray = img.convert("L")
    stat = ImageStat.Stat(gray)
    mean_brightness = stat.mean[0]
    std_brightness = stat.stddev[0]

    # 2. Glare / Overexposure Check
    # If image is predominantly washed out (mean > 240 and very low contrast)
    if mean_brightness > 240 and std_brightness < 20:
        return {
            "passed": False,
            "error_code": "HIGH_GLARE",
            "message_te": "చిత్రంపై తీవ్రమైన వెలుతురు/మెరుపు (Glare) కనిపిస్తోంది. లైట్ నేరుగా పడకుండా యాంగిల్ మార్చి ఫోటో తీయండి.",
            "message_en": "High glare or overexposure detected on the bill. Please angle your camera away from direct light.",
            "metrics": {"brightness": round(mean_brightness, 1), "contrast": round(std_brightness, 1)}
        }

    # 3. Severe Under-exposure / Darkness
    if mean_brightness < 25:
        return {
            "passed": False,
            "error_code": "TOO_DARK",
            "message_te": "చిత్రం చాలా చీకటిగా ఉంది. తగినంత వెలుతురులో ఫోటో తీయండి.",
            "message_en": "The image is too dark. Please capture the bill in adequate lighting.",
            "metrics": {"brightness": round(mean_brightness, 1)}
        }

    # 4. Blur Check (Edge energy using FIND_EDGES filter)
    edge_img = gray.filter(ImageFilter.FIND_EDGES)
    edge_stat = ImageStat.Stat(edge_img)
    edge_energy = edge_stat.mean[0]

    # Blur threshold: rejects completely blurry/blank images (< 1.8), accepts real camera & webcam captures
    if edge_energy < 1.8:
        return {
            "passed": False,
            "error_code": "BLURRY_IMAGE",
            "message_te": "చిత్రం అస్పష్టంగా ఉంది. కెమెరాను కదలకుండా స్థిరంగా ఉంచి ఫోటో తీయండి.",
            "message_en": "The image is too blurry. Hold your phone steady and refocus before capturing.",
            "metrics": {"edge_sharpness": round(edge_energy, 2), "min_required": 1.8}
        }

    # Quality Passed
    quality_score = min(1.0, max(0.5, round(edge_energy / 25.0, 2)))
    return {
        "passed": True,
        "quality_score": quality_score,
        "resolution": f"{width}x{height}",
        "guidance_te": "చిత్రం నాణ్యత బాగుంది, వివరాల పరిశీలనకు సిద్ధంగా ఉంది.",
        "guidance_en": "Image quality is good and ready for field extraction.",
        "metrics": {
            "width": width,
            "height": height,
            "edge_sharpness": round(edge_energy, 2),
            "brightness": round(mean_brightness, 1)
        }
    }


def check_is_electricity_bill(image_bytes: bytes, filename: str = "") -> Tuple[bool, str, Dict[str, Any]]:
    """
    Validates whether an uploaded image or camera snapshot exhibits the visual,
    spectral, and contrast characteristics of a printed electricity bill document,
    as opposed to random everyday photos (selfies, rooms, nature, pets, screenshots).
    Compliant with SRS FR-UPL-08 and AT-02.
    """
    try:
        img = Image.open(io.BytesIO(image_bytes))
    except Exception:
        return False, "INVALID_IMAGE_FILE", {}

    # 1. Non-bill filename keywords
    lower_fn = (filename or "").lower()
    non_bill_keywords = [
        "invoice", "receipt", "medical", "prescription", "ticket",
        "selfie", "photo", "wallpaper", "screenshot", "meme", "camera_snap_random"
    ]
    for kw in non_bill_keywords:
        if kw in lower_fn and not any(ok in lower_fn for ok in ["electric", "tgspdcl", "tgnpdcl", "power", "energy"]):
            return False, "UNSUPPORTED_DOCUMENT_TYPE", {"reason": f"filename_keyword_{kw}"}

    # 2. Dimensions & Aspect ratio check (Printed bills are standard paper formats)
    w, h = img.size
    aspect = max(w, h) / max(min(w, h), 1)
    if aspect > 4.0:
        return False, "UNSUPPORTED_DOCUMENT_TYPE", {"reason": "extreme_aspect_ratio", "aspect": round(aspect, 2)}

    # 3. Saturation Check in HSV color space
    # Printed bills are black/grey ink on white/off-white paper with very low color saturation.
    # Everyday natural scenes, selfies, clothes, outdoor scenery have mean saturation > 55.
    hsv = img.convert("HSV")
    sat_mean = ImageStat.Stat(hsv).mean[1]

    # 4. Bright paper background check & Text ink ratio
    gray = img.convert("L")
    hist = gray.histogram()
    total_px = max(w * h, 1)
    # Ratio of bright paper pixels (brightness >= 130)
    bright_ratio = sum(hist[130:]) / total_px
    # Ratio of printed ink/text pixels (brightness <= 115)
    dark_ratio = sum(hist[:115]) / total_px

    metrics = {
        "saturation_mean": round(sat_mean, 1),
        "bright_paper_ratio": round(bright_ratio, 3),
        "text_ink_ratio": round(dark_ratio, 3)
    }

    # Reject high-saturation colorful photos (people, scenery, rooms, pets)
    if sat_mean > 55.0:
        return False, "UNSUPPORTED_DOCUMENT_TYPE", metrics

    # Reject images lacking sufficient bright paper background (dark rooms, furniture, nature)
    if bright_ratio < 0.25:
        return False, "UNSUPPORTED_DOCUMENT_TYPE", metrics

    # Reject blank or solid-color surfaces lacking text ink (blank walls, sheets, ceilings)
    if dark_ratio < 0.004 or dark_ratio > 0.70:
        return False, "UNSUPPORTED_DOCUMENT_TYPE", metrics

    return True, "VALID_BILL_DOCUMENT", metrics

