# ⚡ Telangana Electricity Bill Assistant (TEBA)
### Challenge 13 — Personalised Billing Assistance (Energy Department, Telangana)
**Document ID:** SRS-C13-001 | **Architecture:** Full-Stack (FastAPI Backend + Dynamic React Frontend)

---

## 🌟 Overview
**Telangana Electricity Bill Assistant (TEBA)** is an intelligent, consumer-friendly assistant designed for domestic electricity consumers in Telangana. It turns confusing electricity bills into transparent, verifiable, and actionable explanations in **Telugu** (తెలుగు) and **English**.

The project is structured into a modular **Backend** (`backend/`) and a modern, dynamic **Frontend** (`frontend/`) in React, with strict adherence to **SRS-C13-001**. All calculations are performed deterministically by the official **TGERC** tariff engine. **Zero LLM arithmetic.**

---

## 🚀 Dynamic UI Features

1. **Interactive Bill Visualizer & Source Highlighting (FR-EXT-07, AT-07)**:
   - Hovering or clicking on any charge row in the itemized table (Energy Charges, Customer Charges, Electricity Duty, Subsidy, Arrears, Total) dynamically draws an animated glowing highlight box over the exact source location on the bill.
2. **In-Place Bill Editing & Recalculation (FR-EXT-04, AT-03)**:
   - Users can click **"Edit Values"** to alter billed units or days, or toggle **"Enrolled in Gruha Jyothi?"** to watch the deterministic rules engine recompute the bill live.
3. **Voice Audio Synthesizer with Animated Equalizer (FR-LNG-03)**:
   - Built-in Web Speech API audio narration in Telugu and English with play, pause, replay, speed controls, and animated audio equalizer waves.
4. **Animated Bill Variance Waterfall (FR-TRC, Appendix A, AT-09)**:
   - Dynamic comparison between earlier and current bills with color-coded waterfall bars (Billing Days, Usage, Tariff Slabs, Visible Items & Residual) and strict exact sum mathematical proof.
5. **Interactive What-If Scenario Simulator & 200-Unit Gauge (FR-FOR-08, FR-GJ-06)**:
   - Usage adjustment slider (-50% to +50%) and one-click appliance scenario buttons (AC reduction, inverter fridge, water heater) with real-time bill and savings recalculation.
   - Dynamic Gruha Jyothi 200-unit threshold gauge showing safe vs exceeding consumption.
6. **Acceptance Test Suite Runner (SRS Section 9.4)**:
   - Interactive runner with progress indicators validating all 18 Acceptance Tests (**AT-01 through AT-18**) with a 100% pass rate.
7. **Trust & DPDP Compliance (FR-USR-01, FR-USR-05)**:
   - PII masking on consumer names and addresses.
   - 1-click **Permanent Data Erasure** to purge all session records.

---

## 📁 Repository Structure
```
TEBA/
├── backend/                   # Python FastAPI Backend
│   ├── config.py              # Official TGERC tariff schedules & Gruha Jyothi parameters
│   ├── tariff_engine.py       # Deterministic tariff calculation (FR-CAL)
│   ├── variance_engine.py     # Appendix A: Bill Variance Waterfall decomposition (FR-TRC)
│   ├── forecast_engine.py     # Range forecast & What-If scenario simulation (FR-FOR)
│   ├── image_quality.py       # Quality assessment gate (blur, glare, resolution) (FR-UPL)
│   ├── ocr_extractor.py       # Layout detection, candidate extraction, PII masking (FR-EXT)
│   ├── explanation_engine.py  # Provenance-checked bilingual generator (FR-EXP, FR-LNG)
│   ├── sample_bills.py        # Realistic TGSPDCL & TGNPDCL domestic bill fixtures
│   ├── acceptance_suite.py    # Automated test runner for SRS AT-01 to AT-18
│   └── routes.py              # FastAPI REST endpoints
├── frontend/                  # Dynamic React + Vite Frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx           # Brand header with language switcher
│   │   │   ├── ConsentModal.jsx     # DPDP Act consent dialog
│   │   │   ├── ExplainItTab.jsx     # Interactive inspector, audio, sample selector
│   │   │   ├── TraceItTab.jsx       # Animated waterfall chart & exact sum proof
│   │   │   ├── ForecastTab.jsx      # Range forecast, 200-u gauge & what-if simulator
│   │   │   ├── GruhaJyothiTab.jsx   # G.O.Ms.No.4 rules & disclaimers
│   │   │   ├── AcceptanceTestsTab.jsx# Live AT-01 to AT-18 test suite
│   │   │   └── PrivacyTab.jsx       # PII redaction & 1-click permanent data erasure
│   │   ├── i18n.js                  # Bilingual Telugu & English dictionaries
│   │   ├── index.css                # Polished styling, equalizer waves, badges
│   │   └── App.jsx                  # Main tab orchestrator
│   ├── package.json
│   └── vite.config.js               # Dev server proxying /api to backend
├── tests/                     # Automated Test Suite (Pytest)
│   ├── test_tariff_engine.py
│   ├── test_variance_engine.py
│   ├── test_provenance.py
│   ├── test_forecast.py
│   └── test_acceptance.py
├── main.py                    # Unified server (serves FastAPI + React app)
├── requirements.txt
└── README.md
```

---

## 🛠️ How to Run

### Option 1: Unified Run (Single Command)
Run the backend, which automatically serves the pre-built dynamic React frontend:
```bash
# 1. Install Python dependencies
pip install -r requirements.txt

# 2. Run the application
python main.py
```
Open **[http://127.0.0.1:8000](http://127.0.0.1:8000)** in your browser!

### Option 2: Live Frontend Development
If you wish to edit frontend React components with hot-module reload (HMR):
```bash
# Terminal 1: Run Backend
python main.py

# Terminal 2: Run Frontend Dev Server
cd frontend
npm install
npm run dev
```
Open **[http://localhost:5173](http://localhost:5173)** in your browser (API calls are automatically proxied to port 8000).

---

## 🧪 Automated Testing
Run the comprehensive Pytest suite:
```bash
python -m pytest -v
```
*(All 15 tests, validating 100% of the 18 SRS Acceptance Tests, pass successfully).*
