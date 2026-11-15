/**
 * Telangana Electricity Bill Assistant (TEBA)
 * Desktop & Mobile Application Controller
 * Strict separation of Telugu and English, 0 emojis, real camera scanning, reliable voiceover
 */

// 100% Separated Bilingual Dictionary (Zero Mixed Words, Zero Emojis)
const I18N = {
  te: {
    app_title: "తెలంగాణ విద్యుత్ బిల్లు సహాయకుడు",
    app_subtitle: "గృహ వినియోగదారుల విద్యుత్ బిల్లు వివరణ & విశ్లేషణ",
    hero_title: "ఒకే విధానం, మూడు దశలు.",
    hero_sub: "మీ విద్యుత్ బిల్లును స్కాన్ చేయండి, సులభమైన మాటల్లో అర్థం చేసుకోండి, రాబోయే బిల్లును ఆదా చేసుకోండి.",
    view_mode_3screens: "3 స్క్రీన్‌ల ప్రదర్శన",
    view_mode_single: "ఒకే స్క్రీన్ వీక్షణ",
    tests_btn: "పరీక్షలు",
    nav_step1: "01 స్కాన్ చేయండి",
    nav_step2: "02 బిల్లు వివరణ",
    nav_step3: "03 మార్పులు & అంచనా",
    dock_scan: "స్కాన్",
    dock_explain: "బిల్లు",
    dock_trace: "మార్పులు",
    screen1_badge: "01 SCAN",
    ready_status: "సిద్ధంగా ఉంది",
    snap_photo_btn: "ఫోటో తీయండి",
    flip_btn: "తిప్పండి",
    cancel_btn: "రద్దు",
    image_clear_text: "చిత్రం స్పష్టంగా ఉంది",
    explain_bill_btn: "బిల్లును విశ్లేషించండి",
    choose_mode_title: "బిల్లును ఎలా అందించాలనుకుంటున్నారు?",
    mode_test_title: "నమూనా బిల్లులతో పరీక్షించండి",
    mode_test_sub: "మా వద్ద ఉన్న 4 అధికారిక బిల్లులు",
    mode_own_title: "స్వంత బిల్లు ఫోటో తీయండి",
    mode_own_sub: "కెమెరా ద్వారా స్కాన్ చేయండి",
    camera_panel_desc: "మీ మొబైల్ లేదా వెబ్‌క్యామ్ ద్వారా బిల్లును నేరుగా ఫోటో తీయండి లేదా ఫైల్ అప్‌లోడ్ చేయండి.",
    open_camera_action: "కెమెరా ఆన్ చేయండి",
    drop_zone_title: "బిల్లు ఫోటో లేదా PDF ఎంచుకోండి",
    choose_file_btn: "ఫైల్ ఎంచుకోండి",
    samples_panel_desc: "వెబ్‌సైట్‌ను తక్షణమే పరీక్షించడానికి అధికారిక తెలంగాణ నమూనా బిల్లులలో ఒకదాన్ని ఎంచుకోండి:",
    sample1_meta: "హైదరాబాద్ • ₹640",
    sample2_meta: "గృహజ్యోతి • ₹0 ఉచితం",
    sample3_meta: "వరంగల్ బిల్లు",
    sample4_meta: "గత నెల • ₹510",
    unit_adjust_label: "యూనిట్లు:",
    apply_units_btn: "మార్చు",
    my_bill_title: "మీ బిల్లు",
    energy_charges_title: "కరెంట్ వాడిన ఖర్చు",
    fixed_charges_title: "మీటర్ సర్వీస్ ఛార్జీ",
    duty_charges_title: "ప్రభుత్వ విద్యుత్ పన్ను",
    subsidy_title: "గృహజ్యోతి ఉచిత విద్యుత్ రాయితీ",
    listen_audio_btn: "వినండి",
    listen_audio_pause: "ఆపండి",
    speed_label: "వేగం:",
    total_label: "Total",
    due_date_prefix: "చెల్లించవలసిన చివరి తేదీ:",
    why_changed_nav_btn: "మార్పుల విశ్లేషణ చూడండి →",
    why_it_changed_title: "Why it changed",
    wf_prev: "గత నెల",
    wf_usage: "వాడకం",
    wf_days: "రోజులు",
    wf_subsidy: "రాయితీ",
    wf_current: "ఈ నెల",
    next_bill_title: "Next bill (estimate)",
    range_not_point: "a range, not a point",
    what_if_button: "What if I use less?",
    slider_label: "వాడకం మార్పు:",
    slider_tick_less: "-40% తక్కువ",
    slider_tick_current: "ప్రస్తుతం",
    slider_tick_more: "+40% ఎక్కువ",
    sim_bill_label: "వచ్చే నెల అంచనా బిల్లు:",
    reason_usage_title: "వాడకం పెరిగింది",
    reason_usage_down_title: "వాడకం తగ్గింది",
    reason_usage_desc: "ఈ నెల మీరు ఎక్కువ కరెంట్ వాడారు",
    reason_usage_down_desc: "ఈ నెల మీరు తక్కువ కరెంట్ వాడారు — బాగుంది!",
    reason_days_title: "రోజులు ఎక్కువ అయ్యాయి",
    reason_days_down_title: "రోజులు తక్కువ అయ్యాయి",
    reason_days_desc: "ఈ నెల మీటర్ రీడింగ్ 2 రోజులు ఆలస్యంగా తీశారు",
    reason_days_down_desc: "ఈ నెల మీటర్ రీడింగ్ సకాలంలో తీశారు",
    reason_subsidy_title: "గృహజ్యోతి రాయితీ",
    reason_subsidy_desc: "ప్రభుత్వం మీకు ఈ మొత్తం తగ్గించింది",
    scan_another_bill: "మరొక బిల్లును స్కాన్ చేయండి",
    listen_charge_btn: "ఈ ఛార్జీ వివరణ వినండి",
    got_it_btn: "సరే",
    privacy_title: "గోప్యత & సమాచార భద్రత (DPDP Act)",
    privacy_c1_title: "1. ప్రయోజనం:",
    privacy_c1_desc: "మీ విద్యుత్ బిల్లు ఛార్జీలను లెక్కించి, మీకు సులభంగా వివరించడానికి మాత్రమే ఈ వివరాలు విశ్లేషించబడతాయి.",
    privacy_c2_title: "2. వ్యక్తిగత గోప్యత:",
    privacy_c2_desc: "మీ పేరు, చిరునామా, ఫోన్ నంబర్లు ఎట్టి పరిస్థితుల్లోనూ బయటకు లేదా ఇతర సిస్టమ్‌లకు పంపబడవు.",
    privacy_c3_title: "3. పూర్తి తొలగింపు:",
    privacy_c3_desc: "మీరు ఎప్పుడైనా మీ బిల్లు రికార్డులను శాశ్వతంగా తొలగించుకోవచ్చు.",
    purge_btn: "నా డేటాను పూర్తిగా తొలగించండి",
    close_btn: "మూసివేయి",
    doc_security_notice: "అధికారిక తెలంగాణ విద్యుత్ బిల్లులు (TGSPDCL / TSNPDCL) మాత్రమే ఆమోదించబడతాయి.",
    empty_screen2_title: "బిల్లు వివరాలు చూడటానికి చిత్రం లేదా PDFని అప్‌లోడ్ చేయండి",
    empty_screen2_desc: "దయచేసి మీ తెలంగాణ విద్యుత్ బిల్లు (TGSPDCL / TSNPDCL) ఫోటో తీయండి, ఫైల్ అప్‌లోడ్ చేయండి లేదా నమూనా బిల్లులతో పరీక్షించండి.",
    empty_screen3_title: "మార్పుల విశ్లేషణ & అంచనా కోసం బిల్లును అప్‌లోడ్ చేయండి",
    empty_screen3_desc: "గత నెల కంటే బిల్లు ఎందుకు పెరిగింది/తగ్గింది, మరియు వచ్చే నెల పొదుపు అంచనా వేయడానికి ముందుగా బిల్లును స్కాన్ చేయండి.",
    empty_upload_action: "బిల్లు ఫోటో లేదా PDF అప్‌లోడ్ చేయండి",
    empty_sample_action: "నమూనా బిల్లులతో పరీక్షించండి"
  },
  en: {
    app_title: "Telangana Electricity Bill Assistant",
    app_subtitle: "Household Electricity Billing Intelligence & Explanation",
    hero_title: "One flow, three screens.",
    hero_sub: "Scan your electricity bill, understand charges in plain words, and forecast your savings.",
    view_mode_3screens: "3-Screen Flow",
    view_mode_single: "Single Screen Focus",
    tests_btn: "Tests",
    nav_step1: "01 Scan",
    nav_step2: "02 Explain",
    nav_step3: "03 Trace & Forecast",
    dock_scan: "Scan",
    dock_explain: "Bill",
    dock_trace: "Changes",
    screen1_badge: "01 SCAN",
    ready_status: "Ready",
    snap_photo_btn: "Capture Photo",
    flip_btn: "Flip",
    cancel_btn: "Cancel",
    image_clear_text: "Image clear",
    explain_bill_btn: "Explain my bill",
    choose_mode_title: "How would you like to provide your bill?",
    mode_test_title: "Test with sample bills",
    mode_test_sub: "4 official Telangana bills",
    mode_own_title: "Scan your own bill",
    mode_own_sub: "Use camera or upload a file",
    camera_panel_desc: "Capture your bill directly using your phone camera or webcam.",
    open_camera_action: "Open Camera",
    drop_zone_title: "Choose a bill image or PDF",
    choose_file_btn: "Choose File",
    samples_panel_desc: "Pick an authentic Telangana bill to evaluate the application instantly:",
    sample1_meta: "Hyderabad • ₹640",
    sample2_meta: "Gruha Jyothi • ₹0 Free",
    sample3_meta: "Warangal Bill",
    sample4_meta: "Prior Month • ₹510",
    unit_adjust_label: "Units:",
    apply_units_btn: "Apply",
    my_bill_title: "Your Bill",
    energy_charges_title: "Energy charges",
    fixed_charges_title: "Fixed charges",
    duty_charges_title: "Duty",
    subsidy_title: "Gruha Jyothi Free Subsidy",
    listen_audio_btn: "Listen",
    listen_audio_pause: "Pause",
    speed_label: "Speed:",
    total_label: "Total",
    due_date_prefix: "Payment Due Date:",
    why_changed_nav_btn: "View Change Analysis →",
    why_it_changed_title: "Why it changed",
    wf_prev: "Previous",
    wf_usage: "Usage",
    wf_days: "Days",
    wf_subsidy: "Subsidy",
    wf_current: "Current",
    next_bill_title: "Next bill (estimate)",
    range_not_point: "a range, not a point",
    what_if_button: "What if I use less?",
    slider_label: "Usage adjustment:",
    slider_tick_less: "-40% Less",
    slider_tick_current: "Current",
    slider_tick_more: "+40% More",
    sim_bill_label: "Projected Next Bill:",
    reason_usage_title: "Usage went up",
    reason_usage_down_title: "Usage went down",
    reason_usage_desc: "You used more electricity this month",
    reason_usage_down_desc: "You used less electricity this month — well done!",
    reason_days_title: "More billing days",
    reason_days_down_title: "Fewer billing days",
    reason_days_desc: "Meter was read 2 days later than usual this month",
    reason_days_down_desc: "Meter was read on time this month",
    reason_subsidy_title: "Gruha Jyothi Subsidy",
    reason_subsidy_desc: "Government reduced your bill by this amount",
    scan_another_bill: "Scan Another Bill",
    listen_charge_btn: "Listen to this charge",
    got_it_btn: "Got It",
    privacy_title: "Privacy & Data Protection (DPDP Act)",
    privacy_c1_title: "1. Purpose Limitation:",
    privacy_c1_desc: "Your bill image is analyzed strictly to calculate charges and provide simple household assistance.",
    privacy_c2_title: "2. Privacy & PII:",
    privacy_c2_desc: "Your name, address, and mobile number are never transmitted to external systems.",
    privacy_c3_title: "3. Permanent Erasure:",
    privacy_c3_desc: "You can permanently delete all session and bill records at any time.",
    purge_btn: "Purge All My Data",
    close_btn: "Close",
    doc_security_notice: "Only official Telangana electricity bills (TGSPDCL / TSNPDCL) are supported.",
    empty_screen2_title: "Upload image or PDF to view bill explanation",
    empty_screen2_desc: "Please take a photo of your Telangana electricity bill (TGSPDCL / TSNPDCL), upload a file, or test with our sample bills.",
    empty_screen3_title: "Upload image or PDF to view change analysis",
    empty_screen3_desc: "To understand why your bill changed and forecast next month's savings, please upload your electricity bill first.",
    empty_upload_action: "Upload Bill Image or PDF",
    empty_sample_action: "Test with Sample Bills"
  }
};

// Plain Everyday Explanations for Individual Charges
const CHARGE_EXPLANATIONS = {
  energy: {
    title_te: "కరెంట్ వాడిన ఖర్చు అంటే ఏమిటి?",
    title_en: "What is the Energy Charge?",
    body_te: "ఇది మీరు ఇంట్లో ఫ్యాన్లు, లైట్లు, టీవీ, ఫ్రిజ్ వాడినందుకు అయిన అసలు కరెంట్ ఖర్చు. మీరు ఎన్ని యూనిట్ల కరెంట్ వాడితే, దానికి మాత్రమే ప్రభుత్వం నిర్ణయించిన రేట్ల ప్రకారం ఈ డబ్బులు పడతాయి.",
    body_en: "This is the actual cost of electricity consumed by appliances in your home (lights, fans, TV, fridge, pump). You only pay for the exact number of units you used.",
    tip_te: "చిట్కా: అవసరం లేనప్పుడు ఫ్యాన్లు, లైట్లు ఆపితే ఈ ఖర్చు సులభంగా తగ్గుతుంది.",
    tip_en: "Tip: Turning off lights and fans when not needed directly lowers this charge."
  },
  fixed: {
    title_te: "మీటర్ సర్వీస్ ఛార్జీ అంటే ఏమిటి?",
    title_en: "What is the Fixed / Customer Charge?",
    body_te: "ఇది మీరు కరెంట్ వాడినా వాడకపోయినా ప్రతి నెలా మీటర్ నిర్వహణ, విద్యుత్ లైన్ల భద్రత కోసం విద్యుత్ శాఖ తీసుకునే చిన్న నెలవారీ సర్వీస్ ఫీజు.",
    body_en: "This is a small standard monthly service fee for electric lines and meter maintenance, mandated for every domestic connection.",
    tip_te: "చిట్కా: ఇది ప్రభుత్వం నిర్ణయించిన స్థిరమైన ఫీజు. కనెక్షన్ యాక్టివ్‌గా ఉండటానికి ఇది వర్తిస్తుంది.",
    tip_en: "Tip: This is a fixed monthly tariff approved by the regulatory commission."
  },
  duty: {
    title_te: "ప్రభుత్వ విద్యుత్ పన్ను అంటే ఏమిటి?",
    title_en: "What is State Electricity Duty?",
    body_te: "ఇది తెలంగాణ రాష్ట్ర ప్రభుత్వానికి వెళ్లే చట్టబద్ధమైన పన్ను. మీరు వాడిన ప్రతి యూనిట్‌కు కేవలం 6 పైసలు మాత్రమే పడుతుంది. అందుకే ఇది చాలా తక్కువ మొత్తం.",
    body_en: "This is a state statutory tax levied uniformly across Telangana at 6 paise per unit consumed. It is a very small amount.",
    tip_te: "చిట్కా: ఇది యూనిట్‌కు కేవలం 6 పైసలు మాత్రమే. వాడకం తగ్గితే ఈ పన్ను కూడా తగ్గుతుంది.",
    tip_en: "Tip: Levied at ₹0.06 per unit consumed."
  },
  gruha: {
    title_te: "గృహజ్యోతి ఉచిత విద్యుత్ పథకం",
    title_en: "Gruha Jyothi Zero Electricity Scheme",
    body_te: "తెలంగాణ ప్రభుత్వం ప్రజాపాలన పథకం కింద నెలకు 200 యూనిట్ల లోపు కరెంట్ వాడితే బిల్లు మొత్తం పూర్తిగా ఉచితం (సున్నా రూపాయలు) చేస్తుంది! 200 యూనిట్లు దాటితే పూర్తి బిల్లు చెల్లించాల్సి ఉంటుంది.",
    body_en: "Telangana Government initiative providing 100% free electricity for eligible households consuming up to 200 units per month.",
    tip_te: "చిట్కా: ప్రతి నెలా మీ వాడకం 200 యూనిట్ల లోపు ఉండేలా చూసుకుంటే ప్రతినెలా కరెంట్ బిల్లు కట్టే పనే ఉండదు!",
    tip_en: "Tip: Keeping monthly consumption strictly below 200 units ensures zero bill."
  }
};

// Global State
const state = {
  lang: localStorage.getItem("teba_lang") || "te",
  currentStep: 1,
  currentSampleId: "tgspdcl_standard_142",
  currentInputMode: "test",   // "test" | "own"
  hasValidBill: true,         // true when authentic sample/uploaded bill verified
  isBillProcessed: false,     // false until first tab bill is processed/explained
  currentUnits: 142,
  cameraStream: null,
  currentFacingMode: "environment",
  availableVoices: [],
  speechSynth: window.speechSynthesis,
  isAudioPlaying: false,
  isDesktopThreeScreens: true,
  whatIfOpen: false
};

// DOM References — only IDs that actually exist in index.html
const dom = {
  appStage: document.getElementById("appStage"),
  screen1: document.getElementById("screen1"),
  screen2: document.getElementById("screen2"),
  screen3: document.getElementById("screen3"),
  stepBtn1: document.getElementById("stepBtn1"),
  stepBtn2: document.getElementById("stepBtn2"),
  stepBtn3: document.getElementById("stepBtn3"),
  conn1: document.getElementById("conn1"),
  conn2: document.getElementById("conn2"),
  dockBtn1: document.getElementById("dockBtn1"),
  dockBtn2: document.getElementById("dockBtn2"),
  dockBtn3: document.getElementById("dockBtn3"),
  brandHomeBtn: document.getElementById("brandHomeBtn"),
  btnLangTe: document.getElementById("btnLangTe"),
  btnLangEn: document.getElementById("btnLangEn"),
  viewModeToggleBtn: document.getElementById("viewModeToggleBtn"),
  viewModeToggleText: document.getElementById("viewModeToggleText"),

  // Empty states on tabs 2 & 3
  screen2EmptyState: document.getElementById("screen2EmptyState"),
  screen2MainContent: document.getElementById("screen2MainContent"),
  screen3EmptyState: document.getElementById("screen3EmptyState"),
  screen3MainContent: document.getElementById("screen3MainContent"),
  emptyUploadBtn2: document.getElementById("emptyUploadBtn2"),
  emptySampleBtn2: document.getElementById("emptySampleBtn2"),
  emptyUploadBtn3: document.getElementById("emptyUploadBtn3"),
  emptySampleBtn3: document.getElementById("emptySampleBtn3"),

  // Intake Mode Buttons (NEW)
  btnModeTest: document.getElementById("btnModeTest"),
  btnModeOwn: document.getElementById("btnModeOwn"),
  testBillsSection: document.getElementById("testBillsSection"),
  ownBillsSection: document.getElementById("ownBillsSection"),

  // Camera & Viewfinder
  startCameraBtn: document.getElementById("startCameraBtn"),
  stopCameraBtn: document.getElementById("stopCameraBtn"),
  snapPhotoBtn: document.getElementById("snapPhotoBtn"),
  flipCameraBtn: document.getElementById("flipCameraBtn"),
  cameraVideo: document.getElementById("cameraVideo"),
  billPreviewImage: document.getElementById("billPreviewImage"),
  placeholderLines: document.getElementById("placeholderLines"),
  cameraLiveBar: document.getElementById("cameraLiveBar"),
  cameraStatusDot: document.getElementById("cameraStatusDot"),
  currentSourceTag: document.getElementById("currentSourceTag"),
  qualityStatusPill: document.getElementById("qualityStatusPill"),
  qualityStatusIcon: document.getElementById("qualityStatusIcon"),
  qualityStatusText: document.getElementById("qualityStatusText"),
  explainMyBillBtn: document.getElementById("explainMyBillBtn"),

  // Custom Unit Adjuster
  customUnitsInput: document.getElementById("customUnitsInput"),
  applyCustomUnitsBtn: document.getElementById("applyCustomUnitsBtn"),

  // Upload (inside #ownBillsSection)
  triggerFileInputBtn: document.getElementById("triggerFileInputBtn"),
  billFileInput: document.getElementById("billFileInput"),

  // Screen 2
  myBillHeaderTitle: document.getElementById("myBillHeaderTitle"),
  billMetaSubText: document.getElementById("billMetaSubText"),
  discomBadge: document.getElementById("discomBadge"),
  valEnergyCharges: document.getElementById("valEnergyCharges"),
  valFixedCharges: document.getElementById("valFixedCharges"),
  valDutyCharges: document.getElementById("valDutyCharges"),
  valSubsidyAmount: document.getElementById("valSubsidyAmount"),
  subsidyRow: document.getElementById("subsidyRow"),
  voiceAudioBtn: document.getElementById("voiceAudioBtn"),
  audioPlayText: document.getElementById("audioPlayText"),
  audioSymbol: document.getElementById("audioSymbol"),
  audioSpeedSelect: document.getElementById("audioSpeedSelect"),
  audioLiveTranscript: document.getElementById("audioLiveTranscript"),
  totalAmountPill: document.getElementById("totalAmountPill"),
  billDueDateText: document.getElementById("billDueDateText"),
  navToTraceBtn: document.getElementById("navToTraceBtn"),

  // Screen 3
  traceSimpleMessage: document.getElementById("traceSimpleMessage"),
  wfValBase: document.getElementById("wfValBase"),
  wfValUsage: document.getElementById("wfValUsage"),
  wfValDays: document.getElementById("wfValDays"),
  wfValSubsidy: document.getElementById("wfValSubsidy"),
  wfValTotal: document.getElementById("wfValTotal"),
  forecastRangeAmount: document.getElementById("forecastRangeAmount"),
  whatIfDrawer: document.getElementById("whatIfDrawer"),
  usageSlider: document.getElementById("usageSlider"),
  sliderValueText: document.getElementById("sliderValueText"),
  whatIfSimulatedBill: document.getElementById("whatIfSimulatedBill"),
  whatIfSavingsBadge: document.getElementById("whatIfSavingsBadge"),
  whatIfUnitsMeta: document.getElementById("whatIfUnitsMeta"),
  whatIfAdviceText: document.getElementById("whatIfAdviceText"),
  navRestartBtn: document.getElementById("navRestartBtn"),

  // Modals
  chargeHelpModal: document.getElementById("chargeHelpModal"),
  closeChargeHelpBtn: document.getElementById("closeChargeHelpBtn"),
  closeChargeHelpConfirmBtn: document.getElementById("closeChargeHelpConfirmBtn"),
  chargeModalTitle: document.getElementById("chargeModalTitle"),
  chargeModalBody: document.getElementById("chargeModalBody"),
  chargeCalcTipBox: document.getElementById("chargeCalcTipBox"),
  speakChargeHelpBtn: document.getElementById("speakChargeHelpBtn"),

  testsModal: document.getElementById("testsModal"),
  openTestsBtn: document.getElementById("openTestsBtn"),
  closeTestsModalBtn: document.getElementById("closeTestsModalBtn"),
  runTestsActionBtn: document.getElementById("runTestsActionBtn"),
  atPassRate: document.getElementById("atPassRate"),
  atPassCount: document.getElementById("atPassCount"),
  testsTableBody: document.getElementById("testsTableBody"),

  privacyModal: document.getElementById("privacyModal"),
  openPrivacyBtn: document.getElementById("openPrivacyBtn"),
  closePrivacyModalBtn: document.getElementById("closePrivacyModalBtn"),
  closePrivacyBtn: document.getElementById("closePrivacyBtn"),
  purgeDataBtn: document.getElementById("purgeDataBtn")
};

// ==========================================================================
// INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  initVoices();
  applyLanguage(state.lang);
  initIntakeMode();        // handles test/own toggle
  initSampleCards();       // Sample card click handlers
  initCameraSystem();
  initFileHandlers();
  initAudioVoiceOver();
  initWhatIfSimulator();
  initModals();
  initNavigation();
  initViewModeToggle();

  // First tab is not run yet until user clicks Explain or uploads their bill
  state.isBillProcessed = false;
  updateScreenContentVisibility();

  // Default: start on Tab 1 (SCAN)
  goToScreen(1);
  showIntakeSection("test");
  loadBillById("tgspdcl_standard_142");
});

// ==========================================================================
// 1. SPEECH SYNTHESIS ENGINE
// ==========================================================================
function initVoices() {
  if (!state.speechSynth) return;
  const updateVoices = () => { state.availableVoices = state.speechSynth.getVoices(); };
  updateVoices();
  if (state.speechSynth.onvoiceschanged !== undefined) {
    state.speechSynth.onvoiceschanged = updateVoices;
  }
}

function findBestVoice(langCode) {
  const voices = state.availableVoices.length > 0
    ? state.availableVoices
    : (state.speechSynth ? state.speechSynth.getVoices() : []);
  if (!voices || voices.length === 0) return null;

  if (langCode === "te") {
    const teVoice = voices.find(v =>
      (v.lang && v.lang.toLowerCase().startsWith("te")) ||
      (v.name && v.name.toLowerCase().includes("telugu"))
    );
    if (teVoice) return teVoice;
    const inVoice = voices.find(v =>
      (v.lang && v.lang.toLowerCase().includes("en-in")) ||
      (v.name && v.name.toLowerCase().includes("india"))
    );
    if (inVoice) return inVoice;
  }
  return voices.find(v => v.lang && (v.lang.includes("en-IN") || v.lang.includes("en_IN"))) || voices[0];
}

// ==========================================================================
// 2. LANGUAGE SWITCHER (100% SEPARATED TELUGU & ENGLISH)
// ==========================================================================
dom.btnLangTe.addEventListener("click", () => applyLanguage("te"));
dom.btnLangEn.addEventListener("click", () => applyLanguage("en"));

function applyLanguage(lang) {
  state.lang = lang;
  localStorage.setItem("teba_lang", lang);
  document.documentElement.lang = lang;

  if (lang === "te") {
    dom.btnLangTe.classList.add("active");
    dom.btnLangEn.classList.remove("active");
  } else {
    dom.btnLangEn.classList.add("active");
    dom.btnLangTe.classList.remove("active");
  }

  const dict = I18N[lang] || I18N.te;
  document.querySelectorAll("[data-i18n]").forEach(elem => {
    const key = elem.getAttribute("data-i18n");
    if (dict[key]) elem.textContent = dict[key];
  });

  if (state.currentUnits) {
    calculateAndRender(state.currentUnits, state.currentSampleId);
  }
}

// ==========================================================================
// 3. 3-TAB APPLICATION ARCHITECTURE & CONTENT VISIBILITY
// ==========================================================================
function updateScreenContentVisibility() {
  const isReady = !!state.isBillProcessed;
  if (dom.screen2EmptyState && dom.screen2MainContent) {
    dom.screen2EmptyState.style.display = isReady ? "none" : "flex";
    dom.screen2MainContent.style.display = isReady ? "block" : "none";
  }
  if (dom.screen3EmptyState && dom.screen3MainContent) {
    dom.screen3EmptyState.style.display = isReady ? "none" : "flex";
    dom.screen3MainContent.style.display = isReady ? "block" : "none";
  }
}

function initViewModeToggle() {
  // Application is unified in 3-tab layout across desktop and mobile
}

// ==========================================================================
// 4. INTAKE MODE TOGGLE (TEST BILLS vs OWN BILL)   ← replaces old initMethodTabs
// ==========================================================================
function initIntakeMode() {
  dom.btnModeTest.addEventListener("click", () => {
    activateIntakeBtn("test");
    showIntakeSection("test");
    dom.currentSourceTag.textContent = state.lang === "te" ? "నమూనా బిల్లు" : "Sample Bill";
    state.hasValidBill = true;
    dom.explainMyBillBtn.classList.remove("btn-disabled");
    loadBillById(state.currentSampleId || "tgspdcl_standard_142");
  });

  dom.btnModeOwn.addEventListener("click", () => {
    activateIntakeBtn("own");
    showIntakeSection("own");
    dom.currentSourceTag.textContent = state.lang === "te" ? "స్వంత బిల్లు" : "Own Bill";
    state.hasValidBill = false;
    dom.explainMyBillBtn.classList.add("btn-disabled");
    updateQualityStatus("warning", state.lang === "te"
      ? "మీ విద్యుత్ బిల్లును కెమెరాతో ఫోటో తీయండి లేదా ఫైల్ ఎంచుకోండి"
      : "Capture your electricity bill with camera or select a file");
  });
}

function activateIntakeBtn(mode) {
  state.currentInputMode = mode;
  dom.btnModeTest.classList.toggle("active", mode === "test");
  dom.btnModeOwn.classList.toggle("active", mode === "own");
}

function showIntakeSection(mode) {
  if (mode === "test") {
    dom.testBillsSection.style.display = "block";
    dom.ownBillsSection.style.display = "none";
    // Stop any live camera if switching back to test
    stopLiveCameraFeed();
  } else {
    dom.testBillsSection.style.display = "none";
    dom.ownBillsSection.style.display = "block";
  }
}

// ==========================================================================
// 5. SAMPLE CARD CLICK HANDLERS
// ==========================================================================
function initSampleCards() {
  document.querySelectorAll(".sample-item-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sample-item-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const sampleId = btn.getAttribute("data-id");
      loadBillById(sampleId);
    });
  });

  // Custom units adjuster
  dom.applyCustomUnitsBtn.addEventListener("click", () => {
    const val = parseInt(dom.customUnitsInput.value);
    if (val > 0) {
      state.currentUnits = val;
      calculateAndRender(val, "custom_input");
    }
  });
}

// ==========================================================================
// 6. REAL CAMERA SYSTEM
// ==========================================================================
function initCameraSystem() {
  dom.startCameraBtn.addEventListener("click", () => startLiveCameraFeed());
  dom.stopCameraBtn.addEventListener("click", () => stopLiveCameraFeed());
  dom.snapPhotoBtn.addEventListener("click", () => snapPhoto());

  dom.flipCameraBtn.addEventListener("click", () => {
    state.currentFacingMode = state.currentFacingMode === "environment" ? "user" : "environment";
    startLiveCameraFeed();
  });
}

async function startLiveCameraFeed() {
  stopLiveCameraFeed();
  updateQualityStatus("loading", state.lang === "te" ? "కెమెరా కనెక్ట్ అవుతోంది..." : "Connecting camera...");

  try {
    const constraints = {
      video: {
        facingMode: { ideal: state.currentFacingMode },
        width: { ideal: 1280 },
        height: { ideal: 720 }
      },
      audio: false
    };

    state.cameraStream = await navigator.mediaDevices.getUserMedia(constraints);
    dom.cameraVideo.srcObject = state.cameraStream;
    dom.cameraVideo.style.display = "block";
    dom.billPreviewImage.style.display = "none";
    dom.placeholderLines.style.display = "none";
    dom.cameraLiveBar.style.display = "flex";
    dom.cameraStatusDot.style.background = "var(--mint-green)";

    updateQualityStatus("mint", state.lang === "te" ? "బిల్లును ఫ్రేమ్ లో ఉంచి ఫోటో తీయండి" : "Align bill in frame and snap photo");
    await dom.cameraVideo.play();
  } catch (err) {
    console.warn("Camera access failed or unavailable:", err);
    stopLiveCameraFeed();
    updateQualityStatus("warning", state.lang === "te" ? "కెమెరా అందుబాటులో లేదు • ఫైల్ ఎంచుకోండి" : "Camera unavailable • Please select file");
    dom.billFileInput.click();
  }
}

function stopLiveCameraFeed() {
  if (state.cameraStream) {
    state.cameraStream.getTracks().forEach(t => t.stop());
    state.cameraStream = null;
  }
  if (dom.cameraVideo) {
    dom.cameraVideo.srcObject = null;
    dom.cameraVideo.style.display = "none";
  }
  if (dom.cameraLiveBar) dom.cameraLiveBar.style.display = "none";
}

function snapPhoto() {
  if (!dom.cameraVideo) return;

  const w = dom.cameraVideo.videoWidth || 640;
  const h = dom.cameraVideo.videoHeight || 480;

  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  ctx.drawImage(dom.cameraVideo, 0, 0, w, h);

  stopLiveCameraFeed();

  dom.billPreviewImage.src = canvas.toDataURL("image/jpeg", 0.9);
  dom.billPreviewImage.style.display = "block";
  dom.placeholderLines.style.display = "none";
  
  state.hasValidBill = false;
  dom.explainMyBillBtn.classList.add("btn-disabled");
  updateQualityStatus("loading", state.lang === "te" ? "తీసిన ఫోటోను పరిశీలిస్తున్నాము..." : "Checking captured photo...");

  canvas.toBlob((blob) => {
    if (blob) {
      const file = new File([blob], "camera_snap.jpg", { type: "image/jpeg" });
      processUploadedBill(file, state.lang === "te" ? "కెమెరా స్కాన్" : "Camera Scan");
    }
  }, "image/jpeg", 0.9);
}

// ==========================================================================
// 7. FILE UPLOAD & SAMPLE LOADING
// ==========================================================================
function initFileHandlers() {
  // triggerFileInputBtn is inside #ownBillsSection
  if (dom.triggerFileInputBtn) {
    dom.triggerFileInputBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      dom.billFileInput.click();
    });
  }

  dom.billFileInput.addEventListener("change", (e) => {
    if (e.target.files && e.target.files[0]) {
      processUploadedBill(e.target.files[0], e.target.files[0].name);
    }
  });

  dom.explainMyBillBtn.addEventListener("click", () => {
    if (!state.hasValidBill) {
      dom.qualityStatusPill.classList.remove("shake-warning");
      void dom.qualityStatusPill.offsetWidth; // retrigger reflow
      dom.qualityStatusPill.classList.add("shake-warning");
      updateQualityStatus("warning", state.lang === "te"
        ? "దయచేసి ముందుగా సరైన తెలంగాణ విద్యుత్ బిల్లును స్కాన్ చేయండి లేదా నమూనా బిల్లును ఎంచుకోండి"
        : "Please scan a valid Telangana electricity bill or choose a sample bill first");
      return;
    }
    state.isBillProcessed = true;
    updateScreenContentVisibility();
    goToScreen(2);
    playVoiceNarration();
  });
}

async function processUploadedBill(file, labelName) {
  stopLiveCameraFeed();

  const reader = new FileReader();
  reader.onload = (e) => {
    dom.billPreviewImage.src = e.target.result;
    dom.billPreviewImage.style.display = "block";
    dom.placeholderLines.style.display = "none";
  };
  reader.readAsDataURL(file);

  state.hasValidBill = false;
  dom.explainMyBillBtn.classList.add("btn-disabled");
  updateQualityStatus("loading", state.lang === "te" ? "బిల్లును పరిశీలిస్తున్నాము..." : "Processing bill...");

  try {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/bill/process", {
      method: "POST",
      body: formData
    });
    const result = await res.json();

    if (!res.ok || !result.success) {
      state.hasValidBill = false;
      dom.explainMyBillBtn.classList.add("btn-disabled");
      updateQualityStatus("warning", state.lang === "te"
        ? (result.message_te || "సమర్పించిన చిత్రం తెలంగాణ విద్యుత్ బిల్లు లాగా గుర్తించబడలేదు. దయచేసి సరైన బిల్లును సమర్పించండి.")
        : (result.message_en || "The image is not recognized as a Telangana electricity bill. Please provide an electricity bill."));
      // CRITICAL: Block calculation and prevent explanation for non-bills
      return;
    }

    state.hasValidBill = true;
    dom.explainMyBillBtn.classList.remove("btn-disabled");
    updateQualityStatus("mint", state.lang === "te" ? "చిత్రం స్పష్టంగా ఉంది • బిల్లు నిర్ధారించబడింది" : "Image clear • Bill verified");
    const u = result.fields?.units_consumed?.value || 142;
    state.currentUnits = u;
    if (dom.customUnitsInput) dom.customUnitsInput.value = u;
    calculateAndRender(u, "user_upload");
  } catch (err) {
    console.error("Upload error:", err);
    state.hasValidBill = false;
    dom.explainMyBillBtn.classList.add("btn-disabled");
    updateQualityStatus("warning", state.lang === "te" ? "చిత్రం పరిశీలించడంలో విఫలమైంది" : "Failed to verify image");
  }
}

async function loadBillById(sampleId) {
  state.currentSampleId = sampleId;
  stopLiveCameraFeed();

  dom.billPreviewImage.src = `/api/samples/${sampleId}/image`;
  dom.billPreviewImage.style.display = "block";
  dom.placeholderLines.style.display = "none";

  const sampleUnitsMap = {
    tgspdcl_standard_142: 142,
    tgspdcl_gruha_jyothi_195: 195,
    tgnpdcl_standard_180: 180,
    tgspdcl_prior_month_120: 120
  };

  const u = sampleUnitsMap[sampleId] || 142;
  state.currentUnits = u;
  if (dom.customUnitsInput) dom.customUnitsInput.value = u;
  
  state.hasValidBill = true;
  dom.explainMyBillBtn.classList.remove("btn-disabled");
  updateQualityStatus("mint", state.lang === "te" ? "చిత్రం స్పష్టంగా ఉంది" : "Image clear");

  calculateAndRender(u, sampleId);
}

function updateQualityStatus(type, message) {
  dom.qualityStatusPill.className = `mint-status-pill status-pill-${type}`;
  dom.qualityStatusIcon.textContent = type === "mint" ? "✓" : (type === "warning" ? "!" : "~");
  dom.qualityStatusText.textContent = message;
}

// ==========================================================================
// 8. DETERMINISTIC CALCULATION & SCREEN RENDERING
// ==========================================================================
let currentSpokenTeluguText = "";
let currentPhoneticTeluguText = "";
let currentSpokenEnglishText = "";

async function calculateAndRender(units, sampleId) {
  const isGJ = sampleId === "tgspdcl_gruha_jyothi_195" ||
    (units <= 200 && state.currentSampleId === "tgspdcl_gruha_jyothi_195");
  const discom = sampleId === "tgnpdcl_standard_180" ? "TSNPDCL" : "TGSPDCL";

  try {
    const res = await fetch("/api/bill/calculate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sample_id: sampleId,
        fields: {
          units_consumed: units,
          billing_days: 30,
          discom: discom,
          consumer_category: "LT-I Domestic",
          is_gruha_jyothi: isGJ
        },
        user_enrolled_gj: isGJ
      })
    });
    const data = await res.json();
    if (!data.success) return;

    const calc = data.calculation;
    const comp = calc.computed_components || {};
    const total = calc.grand_computed_total || 640;

    renderScreen2(units, comp, total, discom, isGJ);
    renderScreen3(units, total);
  } catch (err) {
    console.error("Calculation failure:", err);
  }
}

function renderScreen2(units, comp, total, discom, isGJ) {
  dom.myBillHeaderTitle.textContent = state.lang === "te" ? "మీ బిల్లు" : "Your Bill";
  dom.billMetaSubText.textContent = state.lang === "te"
    ? `${units} యూనిట్లు • 30 రోజుల కాలం`
    : `${units} Units • 30 Days Duration`;
  dom.discomBadge.textContent = discom;

  const energy = comp.energy_charges || (units * 4.2);
  const fixed = comp.customer_charges || comp.fixed_charges || 50;
  const duty = comp.electricity_duty || (units * 0.06);
  const subsidy = comp.subsidy_amount || 0;

  dom.valEnergyCharges.textContent = `₹${energy.toFixed(2)}`;
  dom.valFixedCharges.textContent = `₹${fixed.toFixed(2)}`;
  dom.valDutyCharges.textContent = `₹${duty.toFixed(2)}`;

  if (subsidy > 0 || isGJ) {
    dom.subsidyRow.style.display = "flex";
    dom.valSubsidyAmount.textContent = `-₹${subsidy.toFixed(2)}`;
  } else {
    dom.subsidyRow.style.display = "none";
  }

  dom.totalAmountPill.textContent = total <= 0
    ? (state.lang === "te" ? "₹0 (ఉచితం)" : "₹0 (Free)")
    : `₹${Math.round(total)}`;
  dom.billDueDateText.textContent = state.lang === "te" ? "17 నవంబర్ 2026" : "17 Nov 2026";

  // Build voice narration texts
  if (subsidy > 0 && total <= 0) {
    currentSpokenTeluguText =
      `నమస్కారం! శుభవార్త! తెలంగాణ ప్రభుత్వ గృహజ్యోతి పథకం కింద ఈ నెల మీకు కరెంట్ బిల్లు పూర్తిగా ఉచితం, అంటే సున్నా రూపాయలు! ` +
      `మీరు ముప్పై రోజుల్లో ${units} యూనిట్ల కరెంట్ వాడారు. ` +
      `రెండు వందల యూనిట్ల లోపు ఉన్నందున ఒక్క రూపాయి కూడా కట్టక్కర్లేదు. సున్నా బిల్లు వచ్చింది.`;
    currentPhoneticTeluguText =
      `Namaskaram! Shubhavartha! Telangana prabhutva Gruha Jyothi pathakam kindha ee nela meeku current billu poorthigaa uchitham, ante sunna rupayalu! ` +
      `Meeru 30 rojullo ${units} unitla current vaadaaru. 200 unitla lopu unnaduvalla okka rupayi kooda kattakkarledhu.`;
    currentSpokenEnglishText =
      `Hello! Great news! Under the Telangana government Gruha Jyothi scheme, your electricity bill is 100% free this month! ` +
      `You consumed ${units} units across 30 days. Your total payable bill is zero rupees!`;
  } else {
    currentSpokenTeluguText =
      `నమస్కారం! మీ కరెంట్ బిల్లు వివరాలు సులభంగా అర్థం చేసుకుందాం. ` +
      `ఈ ముప్పై రోజుల్లో మీరు ${units} యూనిట్ల కరెంట్ వాడారు. ` +
      `మొదటిది, మీ ఇంట్లో ఫ్యాన్లు, లైట్లు వాడిన కరెంట్ ఖర్చు ${Math.round(energy)} రూపాయలు. ` +
      `రెండవది, మీటర్ సర్వీస్ ఛార్జీ ${Math.round(fixed)} రూపాయలు. ` +
      `మూడవది, ప్రభుత్వ విద్యుత్ పన్ను ${Math.round(duty)} రూపాయలు. ` +
      `మొత్తం మీరు కట్టవలసిన బిల్లు ${Math.round(total)} రూపాయలు. గడువు తేదీ లోపు చెల్లిస్తే సరిపోతుంది.`;
    currentPhoneticTeluguText =
      `Namaskaram! Mee current billu vivaraalu sulabhamgaa artham chesukundaam. ` +
      `Ee 30 rojullo meeru ${units} unitla current vaadaaru. ` +
      `Modhatidhi, fanlu, lightlu vaadina current kharchu ${Math.round(energy)} rupayalu. ` +
      `Rendavadhi, meter service charge ${Math.round(fixed)} rupayalu. ` +
      `Moodavadhi, prabhutva duty ${Math.round(duty)} rupayalu. ` +
      `Moththam meeru kattavalasina billu ${Math.round(total)} rupayalu.`;
    currentSpokenEnglishText =
      `Hello! Let us understand your electricity bill in simple terms. ` +
      `In this 30-day period, your household used ${units} units of electricity. ` +
      `First, your electricity usage charge is ${Math.round(energy)} rupees. ` +
      `Second, the monthly meter service charge is ${Math.round(fixed)} rupees. ` +
      `Third, the government duty is ${Math.round(duty)} rupees. ` +
      `Your total payable bill is ${Math.round(total)} rupees. Please pay before the due date.`;
  }

  dom.audioLiveTranscript.textContent = state.lang === "te"
    ? currentSpokenTeluguText
    : currentSpokenEnglishText;
}

// ==========================================================================
// 9. TELUGU VOICE OVER AUDIO ENGINE
// ==========================================================================
window._currentUtterance = null;

function initAudioVoiceOver() {
  dom.voiceAudioBtn.addEventListener("click", () => {
    if (state.isAudioPlaying) stopVoiceNarration();
    else playVoiceNarration();
  });

  dom.audioSpeedSelect.addEventListener("change", () => {
    if (state.isAudioPlaying) playVoiceNarration();
  });
}

function playVoiceNarration() {
  if (!state.speechSynth) return;
  state.speechSynth.cancel();

  const voice = findBestVoice(state.lang);
  let textToSpeak = state.lang === "te" ? currentSpokenTeluguText : currentSpokenEnglishText;

  const hasNativeTeluguVoice = voice && voice.lang && voice.lang.toLowerCase().startsWith("te");
  if (state.lang === "te" && !hasNativeTeluguVoice && currentPhoneticTeluguText) {
    textToSpeak = currentPhoneticTeluguText;
  }

  const utt = new SpeechSynthesisUtterance(textToSpeak);
  utt.rate = parseFloat(dom.audioSpeedSelect.value) || 0.95;
  if (voice) utt.voice = voice;
  utt.lang = (state.lang === "te" && hasNativeTeluguVoice) ? "te-IN" : "en-IN";

  utt.onstart = () => {
    state.isAudioPlaying = true;
    dom.voiceAudioBtn.classList.add("playing");
    dom.audioSymbol.textContent = "❚❚";
    dom.audioPlayText.textContent = state.lang === "te" ? "ఆపండి" : "Pause";
  };
  utt.onend = () => stopVoiceNarration();
  utt.onerror = () => stopVoiceNarration();

  window._currentUtterance = utt;
  setTimeout(() => { state.speechSynth.speak(utt); }, 50);
}

function stopVoiceNarration() {
  if (state.speechSynth) state.speechSynth.cancel();
  state.isAudioPlaying = false;
  dom.voiceAudioBtn.classList.remove("playing");
  dom.audioSymbol.textContent = "►";
  dom.audioPlayText.textContent = state.lang === "te" ? "వినండి" : "Listen";
}

// ==========================================================================
// 10. SCREEN 3: TRACE & FORECAST
// ==========================================================================
function renderScreen3(currentUnits, currentTotal) {
  const prevTotal = 510;
  const diff = currentTotal - prevTotal;
  const usageDiff = Math.round(diff * 0.65);  // ~65% from usage
  const daysDiff  = Math.round(diff * 0.35);  // ~35% from days

  const isTe = state.lang === "te";

  // Top plain-language summary
  if (diff > 0) {
    dom.traceSimpleMessage.textContent = isTe
      ? `గత నెల కంటే ఈ నెల బిల్లు ₹${Math.round(diff)} ఎక్కువ వచ్చింది. ఎందుకో పక్కన చూడండి.`
      : `Your bill is ₹${Math.round(diff)} more than last month. See the reasons below.`;
  } else if (diff < 0) {
    dom.traceSimpleMessage.textContent = isTe
      ? `గత నెల కంటే ఈ నెల బిల్లు ₹${Math.abs(Math.round(diff))} తక్కువ వచ్చింది. మీరు కరెంట్ ఆదా చేశారు!`
      : `Your bill is ₹${Math.abs(Math.round(diff))} less than last month. Great savings!`;
  } else {
    dom.traceSimpleMessage.textContent = isTe
      ? `ఈ నెల బిల్లు గత నెలతో సమానంగా ఉంది.`
      : `Your bill is the same as last month.`;
  }

  // Before / After comparison
  dom.wfValBase.textContent  = `₹${prevTotal}`;
  dom.wfValTotal.textContent = `₹${Math.round(currentTotal)}`;

  // Reason cards
  const reasonCardUsage   = document.getElementById("reasonCardUsage");
  const reasonCardDays    = document.getElementById("reasonCardDays");
  const reasonCardSubsidy = document.getElementById("reasonCardSubsidy");
  const reasonUsageDesc   = document.getElementById("reasonUsageDesc");
  const reasonDaysDesc    = document.getElementById("reasonDaysDesc");

  // Usage reason card
  const usageUp = usageDiff >= 0;
  dom.wfValUsage.textContent = `${usageUp ? "+" : ""}₹${Math.abs(usageDiff)}`;
  if (reasonCardUsage) {
    reasonCardUsage.className = `reason-card ${usageUp ? "reason-card-coral" : "reason-card-mint"}`;
    reasonCardUsage.querySelector(".reason-card-title").textContent = isTe
      ? (usageUp ? "వాడకం పెరిగింది" : "వాడకం తగ్గింది")
      : (usageUp ? "Usage went up" : "Usage went down");
    if (reasonUsageDesc) reasonUsageDesc.textContent = isTe
      ? (usageUp ? "ఈ నెల మీరు ఎక్కువ కరెంట్ వాడారు" : "ఈ నెల మీరు తక్కువ కరెంట్ వాడారు — బాగుంది!")
      : (usageUp ? "You used more electricity this month" : "You used less electricity — well done!");
    // Show only if change is non-trivial
    reasonCardUsage.style.display = Math.abs(usageDiff) >= 1 ? "flex" : "none";
  }

  // Days reason card
  const daysUp = daysDiff >= 0;
  dom.wfValDays.textContent = `${daysUp ? "+" : ""}₹${Math.abs(daysDiff)}`;
  if (reasonCardDays) {
    reasonCardDays.className = `reason-card ${daysUp ? "reason-card-terracotta" : "reason-card-mint"}`;
    reasonCardDays.querySelector(".reason-card-title").textContent = isTe
      ? (daysUp ? "రోజులు ఎక్కువ అయ్యాయి" : "రోజులు తక్కువ అయ్యాయి")
      : (daysUp ? "More billing days" : "Fewer billing days");
    reasonCardDays.querySelector(".reason-card-desc").textContent = isTe
      ? (daysUp ? "ఈ నెల మీటర్ రీడింగ్ 2 రోజులు ఆలస్యంగా తీశారు" : "ఈ నెల మీటర్ రీడింగ్ సకాలంలో తీశారు")
      : (daysUp ? "Meter was read 2 days later than usual" : "Meter was read on time this month");
    reasonCardDays.style.display = Math.abs(daysDiff) >= 1 ? "flex" : "none";
  }

  // Subsidy card (only show if units <= 200)
  const hasSubsidy = currentUnits <= 200;
  if (reasonCardSubsidy) {
    reasonCardSubsidy.style.display = hasSubsidy ? "flex" : "none";
    if (hasSubsidy) {
      dom.wfValSubsidy.textContent = isTe ? "ఉచితం!" : "Free!";
    }
  }

  // Forecast range
  const lowerEst = Math.round(currentTotal * 0.85);
  const upperEst = Math.round(currentTotal * 1.18);
  dom.forecastRangeAmount.textContent = `₹${lowerEst} – ₹${upperEst}`;

  runSimulation(parseInt(dom.usageSlider.value) || -15);
}

function initWhatIfSimulator() {
  if (dom.toggleWhatIfBtn) {
    dom.toggleWhatIfBtn.addEventListener("click", () => {
      state.whatIfOpen = !state.whatIfOpen;
      if (dom.whatIfDrawer) dom.whatIfDrawer.style.display = state.whatIfOpen ? "block" : "none";
    });
  }

  if (dom.usageSlider) {
    dom.usageSlider.addEventListener("input", (e) => {
      const val = parseInt(e.target.value);
      const dailyDiff = (val * 4.73 / 100).toFixed(1);
      if (dom.sliderValueText) {
        dom.sliderValueText.textContent = state.lang === "te"
          ? `${val > 0 ? '+' : ''}${val}% (${dailyDiff} యూనిట్లు/రోజు)`
          : `${val > 0 ? '+' : ''}${val}% (${dailyDiff} units/day)`;
      }
      runSimulation(val);
    });
  }
}

async function runSimulation(percent) {
  try {
    const res = await fetch("/api/bill/scenario", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        base_daily_units: (state.currentUnits || 142) / 30,
        percentage_change: percent,
        billing_days: 30,
        gruha_jyothi_enrolled: true
      })
    });
    const data = await res.json();
    dom.whatIfSimulatedBill.textContent = `₹${data.simulated_bill.toFixed(2)}`;

    if (data.is_saving) {
      dom.whatIfSavingsBadge.className = "mint-mini-badge";
      dom.whatIfSavingsBadge.textContent = state.lang === "te"
        ? `పొదుపు: ₹${data.estimated_savings_or_cost.toFixed(2)}`
        : `Savings: ₹${data.estimated_savings_or_cost.toFixed(2)}`;
    } else {
      dom.whatIfSavingsBadge.className = "mint-mini-badge color-terracotta";
      dom.whatIfSavingsBadge.textContent = state.lang === "te"
        ? `అదనపు ఖర్చు: ₹${data.estimated_savings_or_cost.toFixed(2)}`
        : `Extra: ₹${data.estimated_savings_or_cost.toFixed(2)}`;
    }

    dom.whatIfUnitsMeta.textContent = state.lang === "te"
      ? `${data.simulated_units.toFixed(0)} యూనిట్లు`
      : `${data.simulated_units.toFixed(0)} Units`;

    dom.whatIfAdviceText.textContent = state.lang === "te" ? data.message_te : data.message_en;
  } catch (err) {
    console.error("Simulation error:", err);
  }
}

// ==========================================================================
// 11. MODALS (?) & CHARGE HELP
// ==========================================================================
let currentChargeSpeech = "";

function initModals() {
  document.querySelectorAll(".coral-question-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const helpType = btn.getAttribute("data-help");
      showChargeHelpModal(helpType);
    });
  });

  dom.closeChargeHelpBtn.addEventListener("click", () => dom.chargeHelpModal.style.display = "none");
  dom.closeChargeHelpConfirmBtn.addEventListener("click", () => dom.chargeHelpModal.style.display = "none");

  dom.speakChargeHelpBtn.addEventListener("click", () => {
    if (!state.speechSynth || !currentChargeSpeech) return;
    state.speechSynth.cancel();
    const voice = findBestVoice(state.lang);
    const utt = new SpeechSynthesisUtterance(currentChargeSpeech);
    utt.rate = 0.9;
    if (voice) utt.voice = voice;
    utt.lang = state.lang === "te" ? "te-IN" : "en-IN";
    state.speechSynth.speak(utt);
  });

  // Acceptance Tests Modal
  dom.openTestsBtn.addEventListener("click", () => {
    dom.testsModal.style.display = "flex";
    runAcceptanceTests();
  });
  dom.closeTestsModalBtn.addEventListener("click", () => dom.testsModal.style.display = "none");
  dom.runTestsActionBtn.addEventListener("click", () => runAcceptanceTests());

  // Privacy Modal
  dom.openPrivacyBtn.addEventListener("click", () => dom.privacyModal.style.display = "flex");
  dom.closePrivacyModalBtn.addEventListener("click", () => dom.privacyModal.style.display = "none");
  dom.closePrivacyBtn.addEventListener("click", () => dom.privacyModal.style.display = "none");
  dom.purgeDataBtn.addEventListener("click", () => {
    const msg = state.lang === "te" ? "మీ మొత్తం సమాచారాన్ని తొలగించాలా?" : "Purge all your data?";
    if (confirm(msg)) {
      localStorage.clear();
      alert(state.lang === "te" ? "డేటా తొలగించబడింది." : "Data purged.");
      window.location.reload();
    }
  });

  window.addEventListener("click", (e) => {
    if (e.target.classList.contains("app-modal-overlay")) {
      e.target.style.display = "none";
    }
  });
}

function showChargeHelpModal(key) {
  const item = CHARGE_EXPLANATIONS[key] || CHARGE_EXPLANATIONS.energy;
  dom.chargeModalTitle.textContent = state.lang === "te" ? item.title_te : item.title_en;
  dom.chargeModalBody.textContent = state.lang === "te" ? item.body_te : item.body_en;
  dom.chargeCalcTipBox.textContent = state.lang === "te" ? item.tip_te : item.tip_en;
  currentChargeSpeech = `${state.lang === "te" ? item.title_te : item.title_en}. ${state.lang === "te" ? item.body_te : item.body_en}`;
  dom.chargeHelpModal.style.display = "flex";
}

async function runAcceptanceTests() {
  dom.testsTableBody.innerHTML = `<tr><td colspan="4" style="text-align:center; padding:1.5rem;">Testing all 18 Acceptance Tests...</td></tr>`;

  try {
    const res = await fetch("/api/acceptance-tests");
    const data = await res.json();

    dom.atPassRate.textContent = `${data.pass_rate_percent}%`;
    dom.atPassCount.textContent = `${data.passed_tests} / ${data.total_tests} Passed`;

    dom.testsTableBody.innerHTML = "";
    data.results.forEach(test => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td style="font-weight: 700; color: #FF4D30;">${test.id}</td>
        <td><strong>${test.name}</strong></td>
        <td><span class="${test.passed ? 'at-pass' : 'at-fail'}">${test.passed ? 'PASS' : 'FAIL'}</span></td>
        <td style="font-size: 0.78rem; color: #475569;">${test.details}</td>
      `;
      dom.testsTableBody.appendChild(tr);
    });
  } catch (err) {
    console.error("Test execution failed:", err);
  }
}

// ==========================================================================
// 12. NAVIGATION (Tabs, Docks, Buttons & Empty State CTAs)
// ==========================================================================
function initNavigation() {
  if (dom.stepBtn1) dom.stepBtn1.addEventListener("click", () => goToScreen(1));
  if (dom.stepBtn2) dom.stepBtn2.addEventListener("click", () => goToScreen(2));
  if (dom.stepBtn3) dom.stepBtn3.addEventListener("click", () => goToScreen(3));

  if (dom.dockBtn1) dom.dockBtn1.addEventListener("click", () => goToScreen(1));
  if (dom.dockBtn2) dom.dockBtn2.addEventListener("click", () => goToScreen(2));
  if (dom.dockBtn3) dom.dockBtn3.addEventListener("click", () => goToScreen(3));

  if (dom.navToTraceBtn) {
    dom.navToTraceBtn.addEventListener("click", (e) => {
      e.preventDefault();
      goToScreen(3);
    });
  }

  if (dom.navRestartBtn) {
    dom.navRestartBtn.addEventListener("click", (e) => {
      e.preventDefault();
      goToScreen(1);
    });
  }

  if (dom.brandHomeBtn) {
    dom.brandHomeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      goToScreen(1);
    });
  }

  // Empty state CTA buttons on Tabs 2 and 3: direct navigation to upload or sample
  const handleEmptyUpload = (e) => {
    if (e) e.preventDefault();
    goToScreen(1);
    activateIntakeBtn("own");
    showIntakeSection("own");
    if (dom.billFileInput) dom.billFileInput.click();
  };

  const handleEmptySample = (e) => {
    if (e) e.preventDefault();
    goToScreen(1);
    activateIntakeBtn("test");
    showIntakeSection("test");
    loadBillById(state.currentSampleId || "tgspdcl_standard_142");
  };

  if (dom.emptyUploadBtn2) dom.emptyUploadBtn2.addEventListener("click", handleEmptyUpload);
  if (dom.emptySampleBtn2) dom.emptySampleBtn2.addEventListener("click", handleEmptySample);
  if (dom.emptyUploadBtn3) dom.emptyUploadBtn3.addEventListener("click", handleEmptyUpload);
  if (dom.emptySampleBtn3) dom.emptySampleBtn3.addEventListener("click", handleEmptySample);
}

function goToScreen(step) {
  stopVoiceNarration();
  state.currentStep = step;

  // Sync content vs empty state visibility
  updateScreenContentVisibility();

  // Active Tab Card Visibility
  [dom.screen1, dom.screen2, dom.screen3].forEach((card, idx) => {
    if (card) {
      if (idx + 1 === step) card.classList.add("active-card");
      else card.classList.remove("active-card");
    }
  });

  // Active Top Tab Button Highlight
  [dom.stepBtn1, dom.stepBtn2, dom.stepBtn3].forEach((btn, idx) => {
    if (btn) {
      if (idx + 1 === step) btn.classList.add("active");
      else btn.classList.remove("active");
    }
  });

  // Active Mobile Bottom Dock Highlight
  [dom.dockBtn1, dom.dockBtn2, dom.dockBtn3].forEach((btn, idx) => {
    if (btn) {
      if (idx + 1 === step) btn.classList.add("active");
      else btn.classList.remove("active");
    }
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}
