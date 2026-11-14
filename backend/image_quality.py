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

    # Blur threshold (sharp bills have substantial text edges > 6.0)
    if edge_energy < 4.0:
        return {
            "passed": False,
            "error_code": "BLURRY_IMAGE",
            "message_te": "చిత్రం అస్పష్టంగా (Blur) ఉంది. కెమెరాను కదలకుండా స్థిరంగా ఉంచి అక్షరాలు స్పష్టంగా కనిపించేలా ఫోటో తీయండి.",
            "message_en": "The image is too blurry. Hold your phone steady and refocus before capturing.",
            "metrics": {"edge_sharpness": round(edge_energy, 2), "min_required": 4.0}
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
