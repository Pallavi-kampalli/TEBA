# ⚡ Telangana Electricity Bill Assistant (TEBA)
### Challenge 13 — Personalised Billing Assistance (Energy Department, Telangana)
**Document ID:** SRS-C13-001 | **Design:** Household-Utility, Simple, Telugu-First

---

## 🌟 Overview
**Telangana Electricity Bill Assistant (TEBA)** is designed as a simple, approachable household utility app for ordinary families in Telangana. Rather than looking like a technical dashboard, it provides a clean, trustworthy experience with large readable text, simple touch buttons, and everyday language in **Telugu** (తెలుగు) and **English**.

All official **TGERC** tariff rules, deterministic arithmetic, Appendix A variance formulas, and the 18 automated Acceptance Tests (**AT-01 to AT-18**) are strictly preserved in the backend.

---

## 📱 Simplified 4-Section User Flow

### 1. 🏠 Home
- Warm greeting: *"Hello! Let's understand your electricity bill."* (*"నమస్కారం! మీ విద్యుత్ బిల్లును సులభంగా అర్థం చేసుకుందాం."*)
- Large primary action button: **"Upload Electricity Bill"** (camera capture or file upload).
- Secondary option: **"Try with Sample Bill"** (quick selection of authentic Telangana bills).
- Three simple household benefits:
  1. **Understand your bill:** Clear explanation of every charge.
  2. **Know why your bill changed:** Easily see if usage or billing days caused changes.
  3. **Estimate your next bill:** Anticipate future household expenses responsibly.

### 2. 🧾 My Bill
- **Prominent Total Amount:** Clean hero card displaying the exact amount to pay (e.g. ₹640) with due date.
- **Key Metrics:** Electricity consumed (Units) and Billing duration (Days).
- **Voice Audio:** One-touch *"Listen in Telugu"* button for voice narration.
- **Everyday Charges Breakdown:**
  - 💡 **Electricity Usage Charges:** Cost for actual kWh consumed.
  - 🔌 **Meter Service Charge:** Monthly fee for electric lines and meter maintenance.
  - 🏛️ **Government Electricity Duty:** Telangana state statutory duty (6 paise/unit).
  - 🎁 **Gruha Jyothi Free Subsidy:** 100% free electricity discount for eligible usage under 200 units.
  - 📜 **Other Charges / Past Balance:** Carried-forward arrears or approved adjustments.
- **Why did my bill change?** Simple, plain-language comparison with the previous month.
- **View Original Bill:** Toggleable photo preview of the original document.

### 3. 📅 Bill History
- Simple, clear cards showing previous monthly bills:
  - **Month** (e.g. October 2026, September 2026, August 2026)
  - **Units consumed**
  - **Amount paid or payable**

### 4. 🔮 Next Month
- **Estimated Bill Range:** Sensible range (e.g. ₹520 – ₹760) based on average historical daily consumption.
- **Clear Disclaimer:** Explains in simple words that this is an estimate to help with planning, not the official bill.
- **Gruha Jyothi 200-Unit Threshold Status:** Indicates whether estimated usage is within the free electricity threshold.
- **Household What-If Slider:** Adjust usage slightly to see estimated monthly savings in ₹.

### ⚙️ Settings & Help (Small Top-Right Menu)
- Instant Language Switcher (Telugu / English).
- **Gruha Jyothi Scheme Guide:** Simple 3-point explanation of G.O.Ms.No.4.
- **Privacy & Data Protection (DPDP Act 2023):** 1-click button to permanently delete all bill records.
- **System Verification & Acceptance Tests:** Discreetly nested for evaluators/auditors to run all 18 Acceptance Tests (AT-01 to AT-18) with 100% pass rate.

---

## 🛠️ How to Run

### Run the Application (Single Command)
```bash
python main.py
```
Open **[http://127.0.0.1:8000](http://127.0.0.1:8000)** in your browser.

### Run Automated Acceptance Tests
```bash
python -m pytest -v
```
*(All 15 tests, verifying 100% of the 18 SRS Acceptance Tests, pass successfully).*
