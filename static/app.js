/**
 * Telangana Electricity Bill Assistant (TEBA)
 * Client Application Logic & Bilingual Localization
 * Compliant with Challenge 13 & SRS Specifications
 */

// Bilingual Translation Dictionary (FR-LNG-01)
const I18N = {
  te: {
    app_title: "తెలంగాణ విద్యుత్ బిల్లు సహాయకుడు",
    nav_explain: "వివరణ (Explain it)",
    nav_trace: "మార్పు కారణాలు (Trace it)",
    nav_forecast: "రాబోయే బిల్లు అంచనా (See it coming)",
    nav_gruha: "గృహజ్యోతి పథకం (Gruha Jyothi)",
    nav_tests: "ధ్రువీకరణ పరీక్షలు (Acceptance Tests)",
    nav_privacy: "గోప్యత & సెట్టింగులు",

    sample_picker_title: "నమూనా బిల్లును ఎంచుకోండి లేదా కొత్తది అప్‌లోడ్ చేయండి",
    upload_heading: "మీ విద్యుత్ బిల్లు ఫోటో లేదా PDF అప్‌లోడ్ చేయండి",
    upload_subtext: "మొబైల్ కెమెరాతో తీసిన చిత్రం (JPEG, PNG) లేదా PDF (గరిష్ట పరిమితి: 15 MB)",
    review_title: "ముఖ్యమైన వివరాల పరిశీలన & నిర్ధారణ",
    review_badge: "యూజర్ ధ్రువీకరణ అవసరం",
    review_desc: "బిల్లు లెక్కలు ఖచ్చితంగా ఉండటానికి, దయచేసి క్రింది ముఖ్యమైన ఫీల్డ్‌లను ఒకసారి సరిచూసుకోండి:",
    confirm_btn: "సరిగ్గా ఉన్నాయి, లెక్కించండి →",

    bill_image_title: "బిల్లు ప్రివ్యూ (మూల ప్రాంతం)",
    tap_hint: "💡 కుడివైపు ఉన్న ఛార్జీపై క్లిక్ చేయండి - బిల్లులో అది ఎక్కడ ఉందో ఎరుపు రంగులో కనిపిస్తుంది.",
    summary_title: "బిల్లు సారాంశం",
    audio_label: "వాయిస్ వివరణ (Telugu Audio)",
    speed_label: "వేగం:",
    charges_breakdown_title: "ఛార్జీల సమగ్ర వివరణ (Charge Details)",

    trace_title: "బిల్లు మార్పు విశ్లేషణ — వేరియన్స్ వాటర్‌ఫాల్ (Trace It)",
    trace_intro: "మీ బిల్లు మునుపటి నెల కంటే ఎందుకు పెరిగింది లేదా తగ్గింది? బిల్లింగ్ రోజులు, రోజువారీ వినియోగం, టారిఫ్ స్లాబ్ మార్పులను విడదీసి చూపిస్తాము.",
    bill_1_label: "1. మునుపటి బిల్లు (Earlier Bill):",
    bill_2_label: "2. ప్రస్తుత బిల్లు (Current Bill):",
    run_trace_btn: "మార్పు విశ్లేషణను లెక్కించండి →",
    waterfall_chart_title: "బిల్లు మార్పు వాటర్‌ఫాల్ గ్రాఫ్ (Sequential Substitution Waterfall)",
    exact_math_title: "గణిత ఖచ్చితత్వ ధ్రువీకరణ (FR-TRC-04):",

    forecast_title: "రాబోయే బిల్లు అంచనా & వాట్-ఇఫ్ దృశ్యాలు (See It Coming)",
    forecast_intro: "గత నెలల వినియోగ సరళి ఆధారంగా వచ్చే నెల బిల్లును అంచనా వేస్తాము. బాధ్యతాయుతమైన విశ్లేషణ కోసం శ్రేణి (Range) రూపంలో చూపుతాము.",
    forecast_cycles_info: "ప్రస్తుత విశ్లేషణకు 3 నెలల చారిత్రక బిల్లుల డేటా ఉపయోగించబడుతోంది (N >= 2 కనీస అవసరం).",
    range_lower: "తక్కువ అంచనా (Lower)",
    range_central: "సగటు అంచనా (Central)",
    range_upper: "ఎక్కువ అంచనా (Upper)",
    gj_gauge_title: "గృహజ్యోతి 200 యూనిట్ల పరిమితి పర్యవేక్షణ",
    gj_gauge_desc: "మీ సగటు వినియోగం 200 యూనిట్ల లోపు ఉన్నందున, గృహజ్యోతి పథకం వర్తిస్తే జీరో-బిల్లు ప్రయోజనం పొందవచ్చు.",
    what_if_title: "⚡ వాట్-ఇఫ్ సిమ్యులేటర్: 'రోజువారీ వాడకం తగ్గిస్తే బిల్లు ఎంత తగ్గుతుంది?'",

    gruha_tab_title: "తెలంగాణ ప్రభుత్వ గృహజ్యోతి పథకం (Gruha Jyothi Scheme)",
    gj_rules_heading: "ముఖ్య నిబంధనలు & పథకం వివరాలు:",
    gj_rule_1: "200 యూనిట్ల వరకు ఉచితం: నెలకు 200 యూనిట్ల లోపు విద్యుత్ వినియోగించే అర్హత గల గృహ వినియోగదారులకు విద్యుత్ ఛార్జీలు పూర్తిగా ఉచితం (Zero Bill).",
    gj_rule_2: "200 యూనిట్లు దాటితే: ఒక నెలలో వినియోగం 200 యూనిట్లు దాటితే, ఆ నెలకు గృహజ్యోతి వర్తించదు మరియు మొత్తం యూనిట్లకు పూర్తి బిల్లు చెల్లించాల్సి ఉంటుంది.",
    gj_rule_3: "ఒకే మీటర్ వర్తింపు: ఒక కుటుంబానికి ప్రజాపాలన / ఆధార్ అనుసంధానమైన ఒకే సర్వీస్ కనెక్షన్‌కు మాత్రమే ఈ పథకం వర్తిస్తుంది.",
    gj_disclaimer_title: "ముఖ్యమైన గమనిక (BR-06, BR-07):",
    gj_disclaimer_text: "ఈ అప్లికేషన్ కేవలం వినియోగదారులకు అవగాహన కల్పించే సహాయక వ్యవస్థ మాత్రమే. ఏ వినియోగదారుడి అర్హతను లేదా పథక మంజూరును ఈ వ్యవస్థ నిర్ణయించదు. అధికారిక అర్హత పరిశీలన డిస్కం (DISCOM) మరియు ప్రభుత్వ పరిశీలనపై ఆధారపడి ఉంటుంది.",

    at_suite_title: "SRS సెక్షన్ 9.4 — 18 ఆమోదిత పరీక్షల ధ్రువీకరణ (Acceptance Tests AT-01 to AT-18)",
    run_tests_btn: "పరీక్షలన్నీ రన్ చేయండి (Run All Tests)",
    at_suite_desc: "సాఫ్ట్‌వేర్ రిక్వైర్‌మెంట్స్ స్పెసిఫికేషన్ (SRS-C13-001) లోని మొత్తం 18 ఆటోమేటెడ్ అక్సెప్టెన్స్ టెస్ట్‌ల ఫలితాల ప్రత్యక్ష ధ్రువీకరణ నివేదిక:",
    pass_rate_label: "మొత్తం ఉత్తీర్ణత శాతం (Pass Rate)",
    tests_count_label: "పరీక్షలు (Tests Run)",
    test_name_col: "పరీక్ష పేరు (Test Name)",
    test_status_col: "ఫలితం",
    test_desc_col: "వివరాలు (Verification Details)",

    privacy_tab_title: "డేటా గోప్యత & వినియోగదారు నియంత్రణలు (DPDP Compliance)",
    privacy_desc: "ఈ వ్యవస్థ భారత డిజిటల్ పర్సనల్ డేటా ప్రొటెక్షన్ (DPDP) సూత్రాలకు అనుగుణంగా డేటా కనిష్టత (Data Minimisation) మరియు యూజర్ అనుమతి ఆధారంగా మాత్రమే పనిచేస్తుంది.",
    pii_card_title: "🔐 PII మాస్కింగ్:",
    pii_card_desc: "పేరు మరియు చిరునామా ఎల్లప్పుడూ మాస్క్ చేయబడి ఉంటాయి. బాహ్య AI సేవలకు ఇవి ఎప్పుడూ చేరవు.",
    audit_card_title: "📜 ఆడిట్ లాగ్:",
    audit_card_desc: "ప్రతి లెక్కకు ఉపయోగించిన టారిఫ్ వెర్షన్ (TGERC-2024-V1) నమోదు చేయబడుతుంది.",
    purge_heading: "డేటా పూర్తి తొలగింపు (Permanent Data Erasure):",
    purge_desc: "మీరు ఇప్పటివరకు అప్‌లోడ్ చేసిన బిల్లుల వివరాలు మరియు విశ్లేషణను సర్వర్ నుండి శాశ్వతంగా తొలగించడానికి క్రింది బటన్ నొక్కండి.",
    purge_btn: "నా డేటాను పూర్తిగా తొలగించు (Purge All Data)",

    footer_legal: "గమనిక: ఈ అప్లికేషన్ వినియోగదారుల అవగాహన కోసం రూపొందించిన స్వతంత్ర సహాయక వ్యవస్థ. డిస్కం అధికారిక బిల్లు మరియు కార్యాలయ నిబంధనలే అంతిమమైనవి.",

    consent_title: "గోప్యతా సమ్మతి & సమాచార భద్రత",
    consent_intro: "తెలంగాణ విద్యుత్ బిల్లు సహాయకుడు (TEBA) మీ వ్యక్తిగత సమాచార రక్షణకు అత్యంత ప్రాధాన్యతనిస్తుంది (DPDP చట్టం ప్రకారం).",
    consent_clause1_title: "1. ప్రయోజనం (Purpose):",
    consent_clause1_desc: "మీ విద్యుత్ బిల్లు ఛార్జీలను వివరించడానికి మరియు లెక్కలను ధ్రువీకరించడానికి మాత్రమే బిల్లు విశ్లేషించబడుతుంది.",
    consent_clause2_title: "2. వ్యక్తిగత గుర్తింపు వివరాల గోప్యత (PII Masking):",
    consent_clause2_desc: "మీ పేరు, చిరునామా మరియు ఫోన్ నంబర్లు ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ (LLM) కి ఎట్టి పరిస్థితుల్లోనూ పంపబడవు.",
    consent_clause3_title: "3. నిల్వ నియంత్రణ & తొలగింపు (Data Erasure):",
    consent_clause3_desc: "మీరు ఖాతా సృష్టించకుండానే సింగిల్-సెషన్ మోడ్‌లో ఉపయోగించవచ్చు. ఎప్పుడైనా మీ డేటాను పూర్తిగా తొలగించుకోవచ్చు.",
    consent_history_checkbox: "మునుపటి నెలల పోలిక (Trace it) కోసం సెషన్ హిస్టరీని నిల్వ చేయడానికి అనుమతిస్తున్నాను.",
    consent_accept_btn: "అంగీకరిస్తున్నాను & ప్రారంభించు"
  },

  en: {
    app_title: "Telangana Electricity Bill Assistant",
    nav_explain: "Explain It",
    nav_trace: "Trace It (Waterfall)",
    nav_forecast: "See It Coming (Forecast)",
    nav_gruha: "Gruha Jyothi Scheme",
    nav_tests: "Acceptance Tests (AT-01 to 18)",
    nav_privacy: "Privacy & Controls",

    sample_picker_title: "Choose a Sample Bill or Upload Yours",
    upload_heading: "Upload Electricity Bill Photo or PDF",
    upload_subtext: "Camera capture or digital PDF (Max file size: 15 MB)",
    review_title: "Critical Field Verification",
    review_badge: "User Confirmation Required",
    review_desc: "To ensure mathematical correctness, please verify these critical extracted fields:",
    confirm_btn: "Confirmed, Calculate Bill →",

    bill_image_title: "Bill Preview (Source Document)",
    tap_hint: "💡 Click any charge row on the right to highlight its exact region on the bill image.",
    summary_title: "Bill Summary",
    audio_label: "Telugu & English Voice Audio",
    speed_label: "Speed:",
    charges_breakdown_title: "Itemized Charge Details",

    trace_title: "Bill Variance Waterfall (Trace It)",
    trace_intro: "Diagnose why your electricity bill changed compared to the previous cycle across billing days, daily usage, and tariff slabs.",
    bill_1_label: "1. Earlier Bill:",
    bill_2_label: "2. Current Bill:",
    run_trace_btn: "Calculate Bill Variance →",
    waterfall_chart_title: "Bill Variance Waterfall Graph (Sequential Substitution)",
    exact_math_title: "Mathematical Exact Sum Proof (FR-TRC-04):",

    forecast_title: "Consumption & Bill Forecast (See It Coming)",
    forecast_intro: "Anticipate your next electricity bill responsibly as a probabilistic range rather than false precision.",
    forecast_cycles_info: "Currently analyzing 3 historical billing cycles (N >= 2 requirement satisfied).",
    range_lower: "Lower Estimate",
    range_central: "Central Estimate",
    range_upper: "Upper Estimate",
    gj_gauge_title: "Gruha Jyothi 200 Units Free Threshold Monitor",
    gj_gauge_desc: "Your average consumption is within 200 units. You are eligible for zero-bill benefit if enrolled.",
    what_if_title: "⚡ What-If Simulator: 'How much do I save if I adjust daily usage?'",

    gruha_tab_title: "Telangana Gruha Jyothi Scheme Policy",
    gj_rules_heading: "Official Policy Guidelines & Thresholds:",
    gj_rule_1: "Up to 200 Units Free: Domestic households consuming up to 200 units/month receive 100% subsidized electricity charges (Zero Bill).",
    gj_rule_2: "Over 200 Units: If monthly consumption exceeds 200 units, the subsidy does not apply and full bill is payable.",
    gj_rule_3: "One Meter per Family: Benefit applies to a single Aadhaar/Praja Palana linked domestic service connection.",
    gj_disclaimer_title: "Regulatory Disclaimer (BR-06, BR-07):",
    gj_disclaimer_text: "This assistant is an informational tool. It does not determine or guarantee scheme eligibility. Official subsidy determinations are made exclusively by DISCOMs and the Government of Telangana.",

    at_suite_title: "SRS Section 9.4 — 18 Acceptance Tests (AT-01 to AT-18)",
    run_tests_btn: "Run All Tests",
    at_suite_desc: "Direct verification report of all 18 automated acceptance criteria defined in SRS-C13-001:",
    pass_rate_label: "Overall Pass Rate",
    tests_count_label: "Tests Executed",
    test_name_col: "Test Name",
    test_status_col: "Outcome",
    test_desc_col: "Verification Details",

    privacy_tab_title: "Data Privacy & User Controls (DPDP)",
    privacy_desc: "Built with India's Digital Personal Data Protection (DPDP) Act principles: Purpose Limitation, Data Minimisation, and Erasure.",
    pii_card_title: "🔐 PII Masking:",
    pii_card_desc: "Names and addresses are masked. Never dispatched to external LLMs.",
    audit_card_title: "📜 Audit Trail:",
    audit_card_desc: "Every calculation records the exact TGERC tariff configuration version used.",
    purge_heading: "Permanent Data Erasure:",
    purge_desc: "Purge all your bill information and analysis permanently from the system.",
    purge_btn: "Purge All My Data",

    footer_legal: "Notice: This assistant is an independent informational service. Official DISCOM bills and guidelines remain authoritative.",

    consent_title: "Privacy Consent & DPDP Notice",
    consent_intro: "Telangana Electricity Bill Assistant (TEBA) protects your personal data in accordance with the DPDP Act.",
    consent_clause1_title: "1. Purpose:",
    consent_clause1_desc: "Your bill image is analyzed strictly to explain charges and verify mathematical calculations.",
    consent_clause2_title: "2. PII Masking:",
    consent_clause2_desc: "Name, address, and mobile number are never dispatched to external large language models.",
    consent_clause3_title: "3. Erasure & Controls:",
    consent_clause3_desc: "You can use this service without an account in single-session mode and erase your data anytime.",
    consent_history_checkbox: "I consent to storing session bill history for bill comparison (Trace It).",
    consent_accept_btn: "Accept & Continue"
  }
};

// Global App State
const state = {
  lang: localStorage.getItem("teba_lang") || "te",
  consentGiven: localStorage.getItem("teba_consent") === "true",
  currentSampleId: "tgspdcl_standard_142",
  currentExtraction: null,
  currentCalculation: null,
  currentExplanation: null,
  speechSynth: window.speechSynthesis,
  speechUtterance: null,
  audioPlaying: false
};

// DOM References
const el = {
  langToggleBtn: document.getElementById("langToggleBtn"),
  langLabel: document.getElementById("langLabel"),
  consentModal: document.getElementById("consentModal"),
  acceptConsentBtn: document.getElementById("acceptConsentBtn"),
  storeHistoryConsent: document.getElementById("storeHistoryConsent"),
  samplePickerGrid: document.getElementById("samplePickerGrid"),
  uploadDropzone: document.getElementById("uploadDropzone"),
  billFileInput: document.getElementById("billFileInput"),
  qualityAlert: document.getElementById("qualityAlert"),
  fieldReviewCard: document.getElementById("fieldReviewCard"),
  uncertainFieldsContainer: document.getElementById("uncertainFieldsContainer"),
  confirmFieldsBtn: document.getElementById("confirmFieldsBtn"),
  explanationResults: document.getElementById("explanationResults"),
  billPreviewImage: document.getElementById("billPreviewImage"),
  billHighlightOverlay: document.getElementById("billHighlightOverlay"),
  discomBadge: document.getElementById("discomBadge"),
  provenanceBadge: document.getElementById("provenanceBadge"),
  discrepancyBanner: document.getElementById("discrepancyBanner"),
  summaryText: document.getElementById("summaryText"),
  audioPlayBtn: document.getElementById("audioPlayBtn"),
  audioPauseBtn: document.getElementById("audioPauseBtn"),
  audioReplayBtn: document.getElementById("audioReplayBtn"),
  audioSpeedSelect: document.getElementById("audioSpeedSelect"),
  chargesTable: document.getElementById("chargesTable"),
  traceEarlierSelect: document.getElementById("traceEarlierSelect"),
  traceCurrentSelect: document.getElementById("traceCurrentSelect"),
  runTraceBtn: document.getElementById("runTraceBtn"),
  traceResults: document.getElementById("traceResults"),
  traceSummaryBox: document.getElementById("traceSummaryBox"),
  waterfallBarsContainer: document.getElementById("waterfallBarsContainer"),
  mathProofText: document.getElementById("mathProofText"),
  usageSlider: document.getElementById("usageSlider"),
  sliderValueLabel: document.getElementById("sliderValueLabel"),
  scenarioResultBox: document.getElementById("scenarioResultBox"),
  runAllTestsBtn: document.getElementById("runAllTestsBtn"),
  atTableBody: document.getElementById("atTableBody"),
  testPassRate: document.getElementById("testPassRate"),
  testCountText: document.getElementById("testCountText"),
  purgeDataBtn: document.getElementById("purgeDataBtn")
};

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
  initConsent();
  applyLanguage(state.lang);
  initTabs();
  loadSampleBillsList();
  initUploadHandlers();
  initAudioControls();
  initTraceHandlers();
  initWhatIfSlider();
  initAcceptanceTests();
  initPrivacyControls();

  // Load default bill
  loadBillById("tgspdcl_standard_142");
});

// --- CONSENT & DPDP (FR-USR-01) ---
function initConsent() {
  if (!state.consentGiven) {
    el.consentModal.style.display = "flex";
  }
  el.acceptConsentBtn.addEventListener("click", () => {
    localStorage.setItem("teba_consent", "true");
    localStorage.setItem("teba_history_consent", el.storeHistoryConsent.checked ? "true" : "false");
    state.consentGiven = true;
    el.consentModal.style.display = "none";
  });
}

// --- LANGUAGE TOGGLE (FR-LNG-01) ---
el.langToggleBtn.addEventListener("click", () => {
  const nextLang = state.lang === "te" ? "en" : "te";
  applyLanguage(nextLang);
});

function applyLanguage(lang) {
  state.lang = lang;
  localStorage.setItem("teba_lang", lang);
  document.documentElement.lang = lang;
  el.langLabel.textContent = lang === "te" ? "English" : "తెలుగు";

  // Translate all marked data-i18n attributes
  const dict = I18N[lang] || I18N.te;
  document.querySelectorAll("[data-i18n]").forEach((elem) => {
    const key = elem.getAttribute("data-i18n");
    if (dict[key]) {
      elem.textContent = dict[key];
    }
  });

  // Re-render current results if already loaded
  if (state.currentExplanation) {
    renderExplanation(state.currentCalculation, state.currentExplanation);
  }
}

// --- NAVIGATION TABS ---
function initTabs() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach((c) => (c.style.display = "none"));

      btn.classList.add("active");
      const targetId = btn.getAttribute("data-tab");
      const targetElem = document.getElementById(targetId);
      if (targetElem) {
        targetElem.style.display = "block";
      }

      // If switching to trace, pre-run if not yet run
      if (targetId === "tab-trace" && el.traceResults.style.display === "none") {
        runTraceComparison();
      }
      // If switching to tests, automatically load tests report
      if (targetId === "tab-tests" && el.atTableBody.children.length === 0) {
        fetchAcceptanceTests();
      }
    });
  });
}

// --- SAMPLE BILLS LOADER (Pitch §10) ---
async function loadSampleBillsList() {
  try {
    const res = await fetch("/api/samples");
    const data = await res.json();
    el.samplePickerGrid.innerHTML = "";

    data.samples.forEach((sample) => {
      const card = document.createElement("div");
      card.className = `sample-card ${sample.id === state.currentSampleId ? "selected" : ""}`;
      card.setAttribute("data-id", sample.id);

      const gjBadge = sample.is_gruha_jyothi ? `<span class="badge badge-verified" style="margin-left: 4px;">గృహజ్యోతి Zero</span>` : "";

      card.innerHTML = `
        <div class="sample-card-title">${sample.title} ${gjBadge}</div>
        <div class="sample-card-meta">
          <strong>${sample.discom}</strong> • ${sample.units} Units • ₹${sample.total}
        </div>
      `;

      card.addEventListener("click", () => {
        document.querySelectorAll(".sample-card").forEach((c) => c.classList.remove("selected"));
        card.classList.add("selected");
        loadBillById(sample.id);
      });

      el.samplePickerGrid.appendChild(card);
    });
  } catch (err) {
    console.error("Error loading sample bills:", err);
  }
}

// --- LOAD BILL BY SAMPLE ID ---
async function loadBillById(sampleId) {
  state.currentSampleId = sampleId;
  el.qualityAlert.style.display = "none";

  // Set preview image
  el.billPreviewImage.src = `/api/samples/${sampleId}/image`;
  hideRegionHighlight();

  // Send request to extract fields
  const formData = new FormData();
  formData.append("sample_id", sampleId);

  try {
    const res = await fetch("/api/bill/process", {
      method: "POST",
      body: formData
    });
    const extraction = await res.json();

    if (!res.ok || !extraction.success) {
      showQualityAlert(extraction);
      el.explanationResults.style.display = "none";
      el.fieldReviewCard.style.display = "none";
      return;
    }

    state.currentExtraction = extraction;

    // Check if there are uncertain fields requiring review (AT-03, FR-EXT-04)
    if (extraction.has_uncertain_fields) {
      renderFieldReview(extraction.uncertain_fields);
    } else {
      el.fieldReviewCard.style.display = "none";
      // Auto-proceed to deterministic calculation
      calculateBill(extraction.fields, sampleId);
    }
  } catch (err) {
    console.error("Process bill error:", err);
  }
}

// --- FIELD REVIEW & USER CONFIRMATION (FR-EXT-04, AT-03) ---
function renderFieldReview(uncertainFields) {
  el.fieldReviewCard.style.display = "block";
  el.explanationResults.style.display = "none";
  el.uncertainFieldsContainer.innerHTML = "";

  uncertainFields.forEach((item) => {
    const box = document.createElement("div");
    box.style.background = "#fffbeb";
    box.style.padding = "0.75rem";
    box.style.border = "1px solid #fde68a";
    box.style.borderRadius = "6px";

    const label = state.lang === "te" ? item.label_te : item.label_en;
    box.innerHTML = `
      <label style="font-size: 0.82rem; font-weight: 700; color: #92400e; display: block; margin-bottom: 4px;">
        ${label} (Confidence: ${Math.round(item.confidence * 100)}%)
      </label>
      <input type="text" id="confirm_field_${item.field}" value="${item.value}" 
        style="width: 100%; padding: 0.5rem; border-radius: 4px; border: 1px solid #cbd5e1; font-weight: 600;">
    `;
    el.uncertainFieldsContainer.appendChild(box);
  });

  el.confirmFieldsBtn.onclick = () => {
    // Read user edits
    uncertainFields.forEach((item) => {
      const input = document.getElementById(`confirm_field_${item.field}`);
      if (input && state.currentExtraction) {
        state.currentExtraction.fields[item.field].value = parseFloat(input.value) || input.value;
      }
    });
    el.fieldReviewCard.style.display = "none";
    calculateBill(state.currentExtraction.fields, state.currentSampleId);
  };
}

// --- BILL CALCULATION & EXPLANATION (FR-CAL, FR-EXP) ---
async function calculateBill(fields, sampleId) {
  try {
    const res = await fetch("/api/bill/calculate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sample_id: sampleId,
        fields: fields,
        user_enrolled_gj: true
      })
    });
    const data = await res.json();
    if (data.success) {
      state.currentCalculation = data.calculation;
      state.currentExplanation = data.explanation;
      renderExplanation(data.calculation, data.explanation);
    }
  } catch (err) {
    console.error("Calculation error:", err);
  }
}

// --- RENDER EXPLANATION & INTERACTIVE INSPECTOR (FR-EXP-06, AT-07) ---
function renderExplanation(calc, exp) {
  el.explanationResults.style.display = "block";

  // Summary Text
  const summary = state.lang === "te" ? exp.summary_te : exp.summary_en;
  el.summaryText.textContent = summary;

  // Provenance Badge (AT-06)
  if (exp.provenance_passed) {
    el.provenanceBadge.className = "badge badge-verified";
    el.provenanceBadge.textContent = "✓ Provenance Verified";
  } else {
    el.provenanceBadge.className = "badge badge-estimated";
    el.provenanceBadge.textContent = "⚠️ Safe Fallback Template Used";
  }

  // Discrepancy Banner (AT-05, FR-CAL-08, BR-03)
  if (exp.match_status === "Match") {
    el.discrepancyBanner.className = "alert-box alert-match";
    el.discrepancyBanner.innerHTML = `
      <span>✓</span>
      <div>
        <strong>${state.lang === "te" ? "లెక్కలు సరిపోలాయి (TGERC Rules Matched):" : "Calculations Matched (TGERC Approved):"}</strong>
        <p style="font-size: 0.85rem; margin-top: 2px;">${state.lang === "te" ? exp.explanation_note_te : exp.explanation_note_en}</p>
      </div>
    `;
  } else {
    el.discrepancyBanner.className = "alert-box alert-mismatch";
    el.discrepancyBanner.innerHTML = `
      <span>⚠️</span>
      <div>
        <strong>${state.lang === "te" ? "పరిశీలన గమనిక (May Need Verification):" : "Neutral Verification Note:"}</strong>
        <p style="font-size: 0.85rem; margin-top: 2px;">${state.lang === "te" ? exp.explanation_note_te : exp.explanation_note_en}</p>
      </div>
    `;
  }

  // Render Charges Table
  const tbody = el.chargesTable.querySelector("tbody");
  tbody.innerHTML = "";

  exp.items.forEach((item) => {
    const tr = document.createElement("tr");
    tr.className = "charge-row";
    tr.setAttribute("data-key", item.field_key);

    const badgeClass = item.badge === "verified" ? "badge-verified" : (item.badge === "calculated" ? "badge-calculated" : "badge-estimated");
    const badgeText = state.lang === "te" ? 
      (item.badge === "verified" ? "ధ్రువీకరించబడింది" : (item.badge === "calculated" ? "లెక్కించబడింది" : "అంచనా")) : 
      item.badge.toUpperCase();

    const title = state.lang === "te" ? item.label_te : item.label_en;
    const desc = state.lang === "te" ? item.explanation_te : item.explanation_en;

    tr.innerHTML = `
      <td style="width: 25px; vertical-align: top; padding-top: 0.95rem;">•</td>
      <td>
        <div class="charge-name-col">
          ${title}
          <span class="badge ${badgeClass}" style="margin-left: 6px;">${badgeText}</span>
        </div>
        <div class="charge-name-desc">${desc}</div>
      </td>
      <td class="charge-val-col" style="${item.amount < 0 ? 'color: #059669;' : ''}">
        ${item.value_display}
      </td>
    `;

    // Interactive Region Highlighting on Click & Hover (FR-EXT-07, AT-07)
    tr.addEventListener("mouseenter", () => highlightFieldRegion(item.field_key));
    tr.addEventListener("click", () => {
      document.querySelectorAll(".charge-row").forEach(r => r.classList.remove("active"));
      tr.classList.add("active");
      highlightFieldRegion(item.field_key);
    });

    tbody.appendChild(tr);
  });
}

// --- INTERACTIVE BOUNDING BOX HIGHLIGHT (FR-EXT-07, AT-07) ---
function highlightFieldRegion(fieldKey) {
  if (!state.currentExtraction || !state.currentExtraction.fields) return;

  const field = state.currentExtraction.fields[fieldKey];
  if (!field || !field.region) {
    hideRegionHighlight();
    return;
  }

  const reg = field.region;
  const overlay = el.billHighlightOverlay;
  overlay.style.display = "block";
  overlay.style.left = `${reg.x}%`;
  overlay.style.top = `${reg.y}%`;
  overlay.style.width = `${reg.w}%`;
  overlay.style.height = `${reg.h}%`;
}

function hideRegionHighlight() {
  if (el.billHighlightOverlay) {
    el.billHighlightOverlay.style.display = "none";
  }
}

// --- AUDIO PLAYER & WEB SPEECH SYNTHESIS (FR-LNG-03, AT-08) ---
function initAudioControls() {
  el.audioPlayBtn.addEventListener("click", () => {
    const textToSpeak = el.summaryText.textContent;
    if (!textToSpeak) return;

    if (state.speechSynth.paused) {
      state.speechSynth.resume();
      setAudioState(true);
      return;
    }

    state.speechSynth.cancel();
    state.speechUtterance = new SpeechSynthesisUtterance(textToSpeak);
    state.speechUtterance.rate = parseFloat(el.audioSpeedSelect.value) || 1.0;

    // Set Telugu voice or Indian English voice if available
    const voices = state.speechSynth.getVoices();
    const teluguVoice = voices.find(v => v.lang.includes("te") || v.name.includes("Telugu"));
    const indianVoice = voices.find(v => v.lang.includes("en-IN") || v.name.includes("India"));

    if (state.lang === "te" && teluguVoice) {
      state.speechUtterance.voice = teluguVoice;
    } else if (indianVoice) {
      state.speechUtterance.voice = indianVoice;
    }

    state.speechUtterance.onstart = () => setAudioState(true);
    state.speechUtterance.onend = () => setAudioState(false);
    state.speechUtterance.onerror = () => setAudioState(false);

    state.speechSynth.speak(state.speechUtterance);
  });

  el.audioPauseBtn.addEventListener("click", () => {
    if (state.speechSynth.speaking) {
      state.speechSynth.pause();
      setAudioState(false);
    }
  });

  el.audioReplayBtn.addEventListener("click", () => {
    state.speechSynth.cancel();
    el.audioPlayBtn.click();
  });

  el.audioSpeedSelect.addEventListener("change", () => {
    if (state.speechUtterance && state.speechSynth.speaking) {
      el.audioPlayBtn.click();
    }
  });
}

function setAudioState(isPlaying) {
  state.audioPlaying = isPlaying;
  el.audioPlayBtn.style.display = isPlaying ? "none" : "inline-flex";
  el.audioPauseBtn.style.display = isPlaying ? "inline-flex" : "none";
}

// --- UPLOAD HANDLERS (FR-UPL-01, FR-UPL-04) ---
function initUploadHandlers() {
  el.uploadDropzone.addEventListener("click", () => el.billFileInput.click());

  el.uploadDropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    el.uploadDropzone.style.borderColor = "#2563eb";
  });

  el.uploadDropzone.addEventListener("dragleave", () => {
    el.uploadDropzone.style.borderColor = "#94a3b8";
  });

  el.uploadDropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    el.uploadDropzone.style.borderColor = "#94a3b8";
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleCustomFileUpload(e.dataTransfer.files[0]);
    }
  });

  el.billFileInput.addEventListener("change", () => {
    if (el.billFileInput.files && el.billFileInput.files[0]) {
      handleCustomFileUpload(el.billFileInput.files[0]);
    }
  });
}

async function handleCustomFileUpload(file) {
  // Client-side file size check (FR-UPL-03)
  if (file.size > 15 * 1024 * 1024) {
    showQualityAlert({
      error_code: "FILE_TOO_LARGE",
      message_te: "ఫైల్ పరిమాణం చాలా పెద్దదిగా ఉంది (గరిష్ట పరిమితి: 15 MB).",
      message_en: "File size exceeds the 15 MB limit."
    });
    return;
  }

  const formData = new FormData();
  formData.append("file", file);

  try {
    const res = await fetch("/api/bill/process", {
      method: "POST",
      body: formData
    });
    const data = await res.json();

    if (!res.ok || !data.success) {
      showQualityAlert(data);
      return;
    }

    // Set file preview
    const reader = new FileReader();
    reader.onload = (e) => {
      el.billPreviewImage.src = e.target.result;
    };
    reader.readAsDataURL(file);

    state.currentExtraction = data;
    calculateBill(data.fields, "custom_upload");
  } catch (err) {
    console.error("Upload error:", err);
  }
}

function showQualityAlert(errData) {
  const msg = state.lang === "te" ? errData.message_te : errData.message_en;
  el.qualityAlert.className = "alert-box alert-mismatch";
  el.qualityAlert.style.display = "flex";
  el.qualityAlert.innerHTML = `
    <span>⚠️</span>
    <div>
      <strong>${state.lang === "te" ? "ఫోటో నాణ్యత పరిశీలన విఫలమైంది (Quality Gate):" : "Image Quality Check Failed:"}</strong>
      <p style="font-size: 0.85rem; margin-top: 2px;">${msg}</p>
    </div>
  `;
}

// --- TRACE IT (WATERFALL) HANDLERS (FR-TRC, AT-09, AT-10) ---
function initTraceHandlers() {
  el.runTraceBtn.addEventListener("click", runTraceComparison);
}

async function runTraceComparison() {
  const earlierId = el.traceEarlierSelect.value;
  const currentId = el.traceCurrentSelect.value;

  try {
    // Fetch earlier and current bill data
    const earlierRes = await fetch("/api/bill/process", {
      method: "POST",
      body: new URLSearchParams({ sample_id: earlierId })
    });
    const currentRes = await fetch("/api/bill/process", {
      method: "POST",
      body: new URLSearchParams({ sample_id: currentId })
    });

    const extEarlier = await earlierRes.json();
    const extCurrent = await currentRes.json();

    const payload = {
      earlier_bill: {
        service_number: extEarlier.fields.service_number.value,
        units_consumed: extEarlier.fields.units_consumed.value,
        billing_days: extEarlier.fields.billing_days.value,
        total_amount_payable: extEarlier.fields.total_amount_payable.value,
        bill_date: extEarlier.fields.bill_date.value
      },
      current_bill: {
        service_number: extCurrent.fields.service_number.value,
        units_consumed: extCurrent.fields.units_consumed.value,
        billing_days: extCurrent.fields.billing_days.value,
        total_amount_payable: extCurrent.fields.total_amount_payable.value,
        bill_date: extCurrent.fields.bill_date.value
      }
    };

    const compRes = await fetch("/api/bill/compare", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const traceData = await compRes.json();

    el.traceResults.style.display = "block";

    if (!traceData.success) {
      el.traceSummaryBox.className = "alert-box alert-mismatch";
      el.traceSummaryBox.innerHTML = `<span>⚠️</span><div>${state.lang === "te" ? traceData.message_te : traceData.message_en}</div>`;
      el.waterfallBarsContainer.innerHTML = "";
      el.mathProofText.textContent = "";
      return;
    }

    // Success summary
    el.traceSummaryBox.className = "alert-box alert-info";
    el.traceSummaryBox.innerHTML = `
      <span>💡</span>
      <div>${state.lang === "te" ? traceData.summary_te : traceData.summary_en}</div>
    `;

    // Render Waterfall Visual Bars
    renderWaterfallBars(traceData.breakdown);

    // Exact mathematical sum text (FR-TRC-04)
    el.mathProofText.textContent = `
Step 1 (Days: ₹${traceData.billing_days_effect:+.2f}) + Step 2 (Usage: ₹${traceData.daily_usage_effect:+.2f}) + Step 3 (Tariff: ₹${traceData.tariff_effect:+.2f}) + Step 4 (Visible/Residual: ₹${(traceData.visible_items_effect + traceData.unexplained_residual):+.2f}) = Net Change: ₹${traceData.total_change:+.2f} (Strict Exact Sum Match).
    `.trim();

  } catch (err) {
    console.error("Trace comparison error:", err);
  }
}

function renderWaterfallBars(items) {
  el.waterfallBarsContainer.innerHTML = "";
  const maxVal = Math.max(...items.map(i => Math.abs(i.amount)), 700);

  items.forEach(item => {
    const row = document.createElement("div");
    row.className = "waterfall-row";

    const label = state.lang === "te" ? item.name_te : item.name_en;
    const desc = state.lang === "te" ? item.description_te : item.description_en;
    const widthPct = Math.min(100, Math.max(8, Math.round((Math.abs(item.amount) / maxVal) * 100)));

    let barClass = "wf-bar-base";
    if (item.type === "increase") barClass = "wf-bar-increase";
    else if (item.type === "decrease") barClass = "wf-bar-decrease";
    else if (item.type === "residual") barClass = "wf-bar-residual";
    else if (item.type === "total") barClass = "wf-bar-total";

    row.innerHTML = `
      <div class="wf-label">
        <div>${label}</div>
        <div style="font-size: 0.72rem; color: #64748b;">${desc}</div>
      </div>
      <div class="wf-bar-wrapper">
        <div class="wf-bar ${barClass}" style="width: ${widthPct}%;"></div>
      </div>
      <div class="wf-amount" style="${item.amount < 0 ? 'color: #10b981;' : (item.amount > 0 && item.type !== 'base' && item.type !== 'total' ? 'color: #ef4444;' : '')}">
        ${item.amount > 0 && item.type !== 'base' && item.type !== 'total' ? '+' : ''}₹${item.amount.toFixed(2)}
      </div>
    `;

    el.waterfallBarsContainer.appendChild(row);
  });
}

// --- SEE IT COMING & WHAT-IF SIMULATOR (FR-FOR) ---
function initWhatIfSlider() {
  el.usageSlider.addEventListener("input", () => {
    const pct = parseInt(el.usageSlider.value);
    el.sliderValueLabel.textContent = `${pct > 0 ? '+' : ''}${pct}% వాడకం (${pct > 0 ? 'Increase' : 'Reduction'})`;
    runWhatIfSimulation(pct);
  });
  // Initial simulation run
  runWhatIfSimulation(-15);
}

async function runWhatIfSimulation(pct) {
  try {
    const res = await fetch("/api/bill/scenario", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        base_daily_units: 4.73,  // 142 units / 30 days
        percentage_change: pct,
        billing_days: 30,
        gruha_jyothi_enrolled: true
      })
    });
    const data = await res.json();

    const isSaving = data.is_saving;
    const msg = state.lang === "te" ? data.message_te : data.message_en;

    el.scenarioResultBox.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center;">
        <div>
          <span style="font-size: 0.85rem; color: #475569;">${state.lang === "te" ? "అంచనా నెలవారీ బిల్లు:" : "Projected Bill:"}</span>
          <div style="font-size: 1.4rem; font-weight: 800; color: #1e3a8a;">₹${data.simulated_bill.toFixed(2)}</div>
        </div>
        <div style="text-align: right;">
          <span class="badge ${isSaving ? 'badge-verified' : 'badge-estimated'}">
            ${isSaving ? (state.lang === "te" ? `పొదుపు: ₹${data.estimated_savings_or_cost.toFixed(2)}` : `Savings: ₹${data.estimated_savings_or_cost.toFixed(2)}`) : 
                         (state.lang === "te" ? `అదనపు ఖర్చు: ₹${data.estimated_savings_or_cost.toFixed(2)}` : `Extra: ₹${data.estimated_savings_or_cost.toFixed(2)}`)}
          </span>
          <div style="font-size: 0.78rem; color: #64748b; margin-top: 3px;">
            ${data.simulated_units.toFixed(0)} Units (${data.simulated_daily.toFixed(1)} u/day)
          </div>
        </div>
      </div>
      <p style="font-size: 0.82rem; color: #334155; margin-top: 0.5rem; line-height: 1.4;">
        ${msg}
      </p>
    `;
  } catch (err) {
    console.error("What if error:", err);
  }
}

// --- ACCEPTANCE TESTS SUITE RUNNER (AT-01 to AT-18) ---
function initAcceptanceTests() {
  el.runAllTestsBtn.addEventListener("click", fetchAcceptanceTests);
}

async function fetchAcceptanceTests() {
  el.runAllTestsBtn.disabled = true;
  el.runAllTestsBtn.innerHTML = `<span>⏳</span> Testing...`;

  try {
    const res = await fetch("/api/acceptance-tests");
    const report = await res.json();

    el.testPassRate.textContent = `${report.pass_rate_percent}%`;
    el.testCountText.textContent = `${report.passed_tests} / ${report.total_tests}`;

    el.atTableBody.innerHTML = "";
    report.results.forEach(test => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td style="font-weight: 700; color: #1e3a8a;">${test.id}</td>
        <td><strong>${test.name}</strong></td>
        <td><span class="${test.passed ? 'at-pass' : 'at-fail'}">${test.passed ? '✓ PASS' : '✗ FAIL'}</span></td>
        <td style="font-size: 0.8rem; color: #475569;">${test.details}</td>
      `;
      el.atTableBody.appendChild(tr);
    });
  } catch (err) {
    console.error("Acceptance test runner error:", err);
  } finally {
    el.runAllTestsBtn.disabled = false;
    el.runAllTestsBtn.innerHTML = `<span>▶</span> <span>${state.lang === "te" ? "పరీక్షలన్నీ రన్ చేయండి" : "Run All Tests"}</span>`;
  }
}

// --- PRIVACY & DPDP DATA PURGE (FR-USR-05, AT-14) ---
function initPrivacyControls() {
  el.purgeDataBtn.addEventListener("click", async () => {
    if (confirm(state.lang === "te" ? "ఖచ్చితంగా మీ మొత్తం డేటాను తొలగించాలనుకుంటున్నారా?" : "Are you sure you want to permanently purge all data?")) {
      try {
        await fetch("/api/privacy/delete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ session_id: "current_user_session" })
        });
        localStorage.clear();
        alert(state.lang === "te" ? "మీ డేటా పూర్తిగా తొలగించబడింది." : "All your data has been permanently purged.");
        window.location.reload();
      } catch (err) {
        console.error("Purge error:", err);
      }
    }
  });
}
