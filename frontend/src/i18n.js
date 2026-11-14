/**
 * Telangana Electricity Bill Assistant (TEBA)
 * Central Bilingual Translation Dictionary (i18n.js)
 * Natural, Conversational, Household-Friendly Telugu and English
 */

export const I18N = {
  te: {
    // Brand & Header
    appName: "తెలంగాణ విద్యుత్ సహాయకుడు",
    appSubtitle: "మీ కరెంట్ బిల్లు సులభ సహాయకుడు",
    settingsTitle: "సెట్టింగులు & సహాయం",
    verifiedTariffTag: "TGERC అధికారిక టారిఫ్",

    // Navigation Tabs (4 Sections)
    navHome: "హోమ్",
    navMyBill: "నా బిల్లు",
    navHistory: "గత బిల్లులు",
    navNextMonth: "వచ్చే నెల",

    // Home Screen - Redesigned Upload Flow
    welcomeHeading: "నమస్కారం! మీ విద్యుత్ బిల్లును సులభంగా అర్థం చేసుకుందాం.",
    welcomeSubheading: "బిల్లు ఫోటో తీయండి లేదా అప్‌లోడ్ చేయండి. మీ బిల్లు ఎంత వచ్చిందో, ఎందుకు వచ్చిందో క్షణాల్లో తెలుసుకోండి.",
    takePhotoBtn: "ఫోటో తీయండి (Take a Photo)",
    uploadBillBtn: "బిల్లు అప్‌లోడ్ చేయండి (Upload Bill)",
    supportedFormatsHint: "ఫోటోలు (JPEG, PNG) మరియు PDF ఫైల్స్ సపోర్ట్ చేయబడతాయి",
    trySampleLink: "లేదా నమూనా బిల్లుతో ప్రయత్నించండి",
    howAssistantHelps: "ఈ సహాయకుడు మీకు ఎలా తోడ్పడుతుంది?",

    // Three Benefits
    benefit1Title: "మీ బిల్లును అర్థం చేసుకోండి",
    benefit1Desc: "ఏ ఛార్జీ దేనికి వేశారో సులభంగా తెలుసుకోండి. ఎలాంటి కష్టమైన పదాలు లేకుండా అర్థమవుతుంది.",
    benefit2Title: "బిల్లు ఎందుకు మారిందో తెలుసుకోండి",
    benefit2Desc: "గత నెల కంటే బిల్లు ఎందుకు పెరిగిందో లేదా తగ్గిందో కారణాలను స్పష్టంగా చూడండి.",
    benefit3Title: "వచ్చే నెల బిల్లును అంచనా వేయండి",
    benefit3Desc: "రాబోయే నెలలో కరెంట్ బిల్లు సుమారు ఎంత రావచ్చో ముందే తెలుసుకుని ప్లాన్ చేసుకోండి.",

    // Loading State
    readingBillTitle: "మీ విద్యుత్ బిల్లును చదువుతున్నాము...",
    readingBillSub: "దయచేసి కొన్ని క్షణాలు వేచి ఉండండి, వివరాలు సరిచూస్తున్నాము...",

    // Quality Retry State
    unclearPhotoTitle: "బిల్లును స్పష్టంగా చదవలేకపోయాము",
    unclearPhotoSub: "దయచేసి క్రింది సూచనలతో స్పష్టమైన ఫోటో తీయండి:",
    tip1Steady: "కెమెరాను కదలకుండా స్థిరంగా ఉంచండి",
    tip2Light: "మంచి వెలుతురులో ఫోటో తీయండి, లైట్ లేదా ఫ్లాష్ మెరుపులు నేరుగా పడకుండా చూడండి",
    tip3Flat: "మొత్తం బిల్లు అంచులు స్పష్టంగా కనిపించేలా కాగితాన్ని ఫ్లాట్‌గా ఉంచండి",
    tryAgainBtn: "మళ్ళీ ఫోటో తీయండి",

    // Uncertain Fields Confirmation
    confirmFieldsTitle: "దయచేసి ఈ వివరాలను నిర్ధారించండి:",
    confirmFieldsSub: "కొన్ని అంకెలు సరిగ్గా కనిపించలేదు. సరైన లెక్కల కోసం దయచేసి క్రింది వివరాలు సరిచూడండి:",
    confirmAndContinueBtn: "నిర్ధారించి బిల్లు చూడండి",

    // Clean Result Screen ("Your electricity bill")
    yourElectricityBill: "మీ విద్యుత్ బిల్లు",
    youNeedToPayBy: "మీరు చెల్లించవలసిన చివరి తేదీ",
    youConsumedUnitsPrefix: "మీరు",
    youConsumedUnitsSuffix: "యూనిట్లు వాడారు.",
    
    // The 3 Clear Questions
    sectionWhyAmount: "ఈ మొత్తం ఎందుకు వచ్చింది?",
    sectionWhereMoneyWent: "మీ బిల్లు డబ్బులు ఎందులో ఎంత ఖర్చయ్యాయి?",
    sectionIsMoreThanPrevious: "ఇది మీ గత నెల బిల్లు కంటే ఎక్కువా?",
    
    explainThisChargeBtn: "ఈ ఛార్జీ ఏమిటి?",
    hideExplanationBtn: "వివరణ దాచండి",

    // Simplified Gruha Jyothi Card (No technical GOs, no calculation formulas)
    gjCardTitle: "గృహజ్యోతి (Gruha Jyothi)",
    gjCardSubtitle: "ఈ పథకం మీ కరెంట్ బిల్లుపై ఎలా ప్రభావం చూపుతుందో తెలుసుకోవాలనుకుంటున్నారా?",
    gjThresholdInfo: "గృహజ్యోతి పథకం కింద గృహ వినియోగదారులకు నెలవారీ పరిమితి 200 యూనిట్లు.",
    gjYouUsedPrefix: "మీరు ఈ నెలలో",
    gjYouUsedSuffix: "యూనిట్లు వాడారు.",
    gjUsageBelow: "మీ వాడకం 200 యూనిట్ల లోపు ఉంది.",
    gjUsageBelowMeaning: "మీరు నమోదు చేసిన విద్యుత్ వాడకం ఈ పథకం యొక్క 200 యూనిట్ల పరిమితి లోపలే ఉంది.",
    gjUsageAbove: "మీ వాడకం 200 యూనిట్లను దాటింది.",
    gjUsageAboveMeaning: "నెలవారీ వాడకం 200 యూనిట్లు దాటినప్పుడు, పూర్తి యూనిట్లకు సాధారణ స్లాబ్ ఛార్జీలు వర్తిస్తాయి.",
    gjVisualMin: "0 యూనిట్లు",
    gjVisualMax: "200 యూనిట్ల పరిమితి",
    gjConditionsTitle: "అధికారిక నిబంధనలు (తెలంగాణ విద్యుత్ శాఖ):",
    gjCondition1: "కేవలం గృహ వినియోగదారులకు (LT-I కేటగిరీ) మాత్రమే వర్తిస్తుంది.",
    gjCondition2: "ఒక కుటుంబానికి ఒకే ఒక్క మీటర్‌కు మాత్రమే ఇది వర్తిస్తుంది (ప్రజాపాలన / ఆధార్ ధ్రువీకరణ ద్వారా).",
    gjDisclaimerNotice: "ముఖ్య గమనిక: వాడకం 200 యూనిట్ల లోపు ఉన్నంత మాత్రాన ఉచిత విద్యుత్ స్వయంచాలకంగా వర్తిస్తుందని నిర్ధారించలేము. పథకం అర్హత అనేది ప్రభుత్వం నిర్దేశించిన అధికారిక నిబంధనలపై ఆధారపడి ఉంటుంది. కేవలం విద్యుత్ వాడకం ఆధారంగా అర్హతను నిర్ధారించలేము.",
    gjRulesUnavailable: "అధికారిక గృహజ్యోతి నిబంధనలు ప్రస్తుతం నవీకరించబడుతున్నాయి. నిర్ధారణ లేని సమాచారాన్ని ఈ యాప్ ఊహించదు.",

    // Why this amount explanation text
    whyAmountDesc: "మీరు ఈ నెలలో వాడిన కరెంట్ యూనిట్లకు తెలంగాణ రాష్ట్ర విద్యుత్ నియంత్రణ మండలి (TGERC) అధికారిక స్లాబ్ రేట్ల ప్రకారం ఈ మొత్తం లెక్కించబడింది.",
    gruhaBenefitAppliedText: "ఈ బిల్లులో గృహజ్యోతి ప్రభుత్వ రాయితీ వర్తింపజేయబడింది (గృహజ్యోతి జీరో విద్యుత్ ఛార్జీలు).",

    // Where money went charge titles & explanations
    energyChargesTitle: "కరెంట్ వాడకం ఖర్చు (Energy Charges)",
    energyChargesDesc: "మీ ఇంట్లో ఖర్చయిన కరెంట్ యూనిట్లకు అయ్యే ప్రాథమిక ఛార్జీ.",
    energyChargesDetail: "ఈ నెలలో మీటర్ ద్వారా నమోదైన కరెంట్ వాడకానికి అధికారిక స్లాబ్ ప్రకారం విధించిన మొత్తం. గృహజ్యోతి పరిధిలో ఉంటే ప్రభుత్వం ఈ ఛార్జీని పూర్తిగా భరిస్తుంది.",

    customerChargesTitle: "మీటర్ సర్వీస్ ఛార్జీ (Customer Charges)",
    customerChargesDesc: "మీటర్ నిర్వహణ మరియు విద్యుత్ లైన్ల సౌకర్యం కోసం ప్రతి నెలా ఉండే సాధారణ ఛార్జీ.",
    customerChargesDetail: "మీ ఇంటికి వచ్చే విద్యుత్ లైన్లు, స్తంభాలు మరియు మీటర్ పనితీరును క్రమబద్ధంగా నిర్వహించడానికి డిస్కం వసూలు చేసే నెలవారీ స్థిర రుసుము.",

    electricityDutyTitle: "ప్రభుత్వ సుంకం (Electricity Duty)",
    electricityDutyDesc: "తెలంగాణ ప్రభుత్వం నిర్ణయించిన చట్టబద్ధమైన సుంకం (ప్రతి యూనిట్‌కు 6 పైసలు).",
    electricityDutyDetail: "తెలంగాణ విద్యుత్ చట్టం ప్రకారం రాష్ట్ర ప్రభుత్వం నిర్ణయించిన చట్టబద్ధమైన పన్ను. ప్రతి యూనిట్‌కు సరిగ్గా 6 పైసలు మాత్రమే ఉంటుంది.",

    subsidyTitle: "గృహజ్యోతి ఉచిత విద్యుత్ రాయితీ (Subsidy)",
    subsidyDesc: "తెలంగాణ ప్రభుత్వ గృహజ్యోతి పథకం కింద 200 యూనిట్ల లోపు వాడకానికి లభించిన ఉచిత రాయితీ.",
    subsidyDetail: "తెలంగాణ ప్రభుత్వ ప్రజాపాలన గృహజ్యోతి పథకం కింద నెలకు 200 యూనిట్ల లోపు వాడే అర్హత గల గృహాలకు విద్యుత్ వాడకం ఛార్జీలు 100% ఉచితం.",

    otherChargesTitle: "ఇతర సర్దుబాట్లు లేదా పాత బకాయిలు",
    otherChargesDesc: "మునుపటి నెలల నుండి మిగిలిన బకాయిలు లేదా అధికారిక సర్దుబాటు ఛార్జీలు.",
    otherChargesDetail: "గత నెలల్లో చెల్లించకుండా మిగిలిన పాత బకాయిలు లేదా ఇంధన సర్దుబాటు చట్టబద్ధమైన రుసుములు.",

    // Is this more than previous bill?
    comparisonHigher: "అవును, మీ బిల్లు గత నెల కంటే పెరిగింది.",
    comparisonLower: "మీ బిల్లు గత నెల కంటే తగ్గింది.",
    comparisonSame: "మీ బిల్లు గత నెల బిల్లుతో సమానంగా ఉంది.",
    comparisonDetailText: "మునుపటి నెలతో పోలిస్తే కరెంట్ వాడకం మార్పు వల్ల సుమారు ₹75, బిల్లింగ్ రోజులు ఎక్కువ ఉండటం వల్ల సుమారు ₹32 తేడా వచ్చింది.",
    viewHistoryLink: "గత బిల్లుల పూర్తి వివరాలు చూడండి",

    // Bill Comparison (Trace)
    billIncreasedPrefix: "మీ బిల్లు గత నెల కంటే",
    billIncreasedSuffix: "పెరిగింది.",
    billDecreasedPrefix: "మీ బిల్లు గత నెల కంటే",
    billDecreasedSuffix: "తగ్గింది.",
    billSameAsLastMonth: "మీ బిల్లు గత నెల బిల్లుతో సమానంగా ఉంది.",
    reasonConsumedMore: "మీరు ఎక్కువ విద్యుత్ వాడారు.",
    reasonConsumedLess: "మీరు తక్కువ విద్యుత్ వాడారు.",
    reasonPeriodLonger: "మీ బిల్లింగ్ రోజుల కాలం ఎక్కువైంది.",
    reasonPeriodShorter: "మీ బిల్లింగ్ రోజుల కాలం తక్కువగా ఉంది.",
    reasonOtherCharges: "ఇతర బిల్లు ఛార్జీలలో మార్పు వచ్చింది.",
    reasonTariffChanged: "అధికారిక టారిఫ్ స్లాబ్ రేట్లు మారాయి.",
    previousMonthLabel: "మునుపటి నెల",
    currentMonthLabel: "ప్రస్తుత నెల",
    compareChartTitle: "గత నెల మరియు ప్రస్తుత నెల పోలిక",
    whyBillChangedTitle: "బిల్లు మారడానికి గల కారణాలు:",

    // Next Month Estimate
    nextBillRangePrefix: "మీ వచ్చే నెల బిల్లు సుమారు",
    nextBillRangeSuffix: "వరకు ఉండవచ్చు.",
    estimateExplHeading: "ఈ అంచనా ఎలా లెక్కించబడింది?",
    basisPastConsumptionTitle: "గత నెలల విద్యుత్ వాడకం",
    basisPastConsumptionDesc: "ఇటీవలి నెలల్లో మీ ఇంట్లో సగటున 135 యూనిట్ల విద్యుత్ ఖర్చయింది.",
    basisUsageTrendsTitle: "ఇటీవలి వాడకం తీరు",
    basisUsageTrendsDesc: "మీ రోజువారీ కరెంట్ వాడకం సగటున రోజుకు 4.3 నుండి 4.7 యూనిట్ల మధ్య స్థిరంగా కొనసాగుతోంది.",
    basisTariffAssumptionsTitle: "వర్తించే టారిఫ్ అంచనాలు",
    basisTariffAssumptionsDesc: "తెలంగాణ విద్యుత్ నియంత్రణ మండలి (TGERC) ప్రస్తుత అధికారిక గృహ స్లాబ్ రేట్లు మరియు సాధారణ 30 రోజుల బిల్లింగ్ కాలాన్ని ప్రాతిపదికగా తీసుకుని లెక్కించబడింది.",
    insufficientHistoryTitle: "అంచనా వేయడానికి మరిన్ని బిల్లులు అవసరం",
    insufficientHistoryDesc: "సరైన, బాధ్యతాయుతమైన అంచనా కోసం కనీసం 2 నెలల బిల్లుల రికార్డు అవసరం. మునుపటి బిల్లును అప్‌లోడ్ చేసి చూడండి.",
    notOfficialDisclaimer: "గమనిక: ఇది మీ గత వాడకం ఆధారంగా వేసిన సహాయక అంచనా మాత్రమే, ఇది అధికారిక విద్యుత్ బిల్లు కాదు.",

    // Voice Narration
    listenSummary: "బిల్లు సారాంశాన్ని వినండి",
    listenExplanation: "వాయిస్ వినండి",
    pauseAudio: "ఆపండి",
    replayAudio: "మళ్లీ వినండి",

    // Bill Photo Toggle
    showBillImage: "బిల్లు అసలు ఫోటో చూడండి",
    hideBillImage: "బిల్లు ఫోటో దాచండి",
    billImageHint: "మీ అసలు బిల్లు కాపీలో ఏ సంఖ్య ఎక్కడ ముద్రించబడిందో ఇక్కడ చూడవచ్చు.",

    // Sample Picker Modal
    sampleModalTitle: "పరిశీలించడానికి ఒక నమూనా బిల్లును ఎంచుకోండి:",
    sampleModalClose: "మూసివేయి",
    sampleZeroBillTag: "ఉచిత జీరో బిల్లు",
    sampleGruhaBenefit: "గృహజ్యోతి ఉచిత విద్యుత్ వర్తింపు",

    // Sample Bill Names (Conversational Telugu)
    samples: {
      tgspdcl_standard_142: {
        title: "TGSPDCL సాధారణ గృహ బిల్లు (142 యూనిట్లు)",
        desc: "దక్షిణ తెలంగాణ • సాధారణ నెలవారీ గృహ వినియోగం"
      },
      tgspdcl_gruha_jyothi_195: {
        title: "గృహజ్యోతి ఉచిత విద్యుత్ జీరో బిల్లు (195 యూనిట్లు)",
        desc: "200 యూనిట్ల లోపు వాడకం • విద్యుత్ ఛార్జీలు పూర్తిగా ఉచితం"
      },
      tgspdcl_prior_month_120: {
        title: "మునుపటి నెల బేస్‌లైన్ బిల్లు (120 యూనిట్లు)",
        desc: "ఆగస్టు 2026 బిల్లు • పోలిక కోసం"
      },
      tgnpdcl_standard_180: {
        title: "TGNPDCL వరంగల్ సర్కిల్ బిల్లు (180 యూనిట్లు)",
        desc: "ఉత్తర తెలంగాణ • హనుమకొండ సర్కిల్ గృహ బిల్లు"
      },
      test_inconsistent_total: {
        title: "తేడా ఉన్న బిల్లు పరీక్ష (పరిశీలన గమనిక కోసం)",
        desc: "ముద్రిత మొత్తం మరియు లెక్కల మధ్య తేడాను చూపే నమూనా"
      },
      test_different_connection: {
        title: "వేరే కనెక్షన్ నంబర్ ఉన్న బిల్లు",
        desc: "రెండు వేర్వేరు కనెక్షన్ల భద్రతా పరీక్ష కోసం"
      }
    },

    // Units and Labels
    unitsSuffix: "యూనిట్లు",
    daysSuffix: "రోజులు",
    serviceNumber: "సర్వీస్ కనెక్షన్ నంబర్",

    // Bill History Screen
    historyTitle: "మీ గత బిల్లుల రికార్డు",
    historyDesc: "మునుపటి నెలల విద్యుత్ వాడకం మరియు బిల్లు మొత్తాల వివరాలు ఇక్కడ ఉన్నాయి.",
    noHistoryYet: "ఇంకా బిల్లుల హిస్టరీ నమోదు కాలేదు. హోమ్‌కి వెళ్లి బిల్లు అప్‌లోడ్ చేయండి.",
    currentBillBadge: "ప్రస్తుత బిల్లు",
    paidBadge: "చెల్లించబడింది",
    zeroBillBadge: "గృహజ్యోతి ఉచితం",
    viewDetails: "వివరాలు చూడండి",

    // Month Names
    months: {
      october2026: "అక్టోబర్ 2026",
      september2026: "సెప్టెంబర్ 2026",
      august2026: "ఆగస్టు 2026"
    },

    // Next Month Screen
    nextMonthTitle: "వచ్చే నెల బిల్లు అంచనా",
    nextMonthSub: "గత నెలల వాడకం ఆధారంగా వచ్చే నెల బిల్లు సుమారు ఎంత ఉండవచ్చో ఇక్కడ చూడండి.",
    estimateRangeTitle: "అంచనా బిల్లు మొత్తం (సుమారు శ్రేణి)",
    approxUnitsDesc: "సుమారు 118 నుండి 166 కరెంట్ యూనిట్లు ఖర్చయ్యే అవకాశం ఉంది",
    disclaimerEstimate: "గమనిక: ఇది మీ గత వాడకం ఆధారంగా తయారుచేసిన సహాయక అంచనా మాత్రమే. ఇది అధికారిక బిల్లు కాదు.",
    gruhaStatusTitle: "గృహజ్యోతి 200 యూనిట్ల పరిమితి స్థితి",
    withinLimit: "మీ వాడకం 200 యూనిట్ల లోపు ఉంది (నెలవారీ పరిమితి లోపలే). తుది అర్హత అధికారిక ప్రభుత్వ నిబంధనలపై ఆధారపడి ఉంటుంది.",
    exceedsLimit: "మీ వాడకం 200 యూనిట్లు దాటింది. పూర్తి బిల్లు చెల్లించాల్సి ఉంటుంది.",
    whatIfTitle: "ఒకవేళ కరెంట్ వాడకం కొంచెం తగ్గిస్తే?",
    sliderHint: "స్లైడర్‌ను జరిపి వాడకం తగ్గించినప్పుడు బిల్లు ఎంత తగ్గుతుందో చూడండి.",
    usageLabel: "వాడకం",
    projectedBillLabel: "అంచనా వేసిన కొత్త బిల్లు:",
    saveAmountLabel: "మీరు ఆదా చేసుకోగల మొత్తం:",
    savedText: "ఆదా",
    extraText: "అదనం",

    // Settings Modal
    settingsHeading: "సెట్టింగులు & సహాయం",
    changeLang: "భాష ఎంచుకోండి (Language)",
    activeLangText: "ప్రస్తుత భాష: తెలుగు",
    gruhaGuideTitle: "గృహజ్యోతి పథకం సమాచారం (Gruha Jyothi)",
    gruhaGuideText: "తెలంగాణ ప్రభుత్వ గృహజ్యోతి పథకం కింద నెలకు 200 యూనిట్ల లోపు కరెంట్ వాడే అర్హత కలిగిన గృహాలకు విద్యుత్ రాయితీ లభిస్తుంది. కుటుంబానికి ఒకే మీటర్, ప్రజాపాలన ధ్రువీకరణ వంటి అధికారిక నిబంధనలపై అర్హత ఆధారపడి ఉంటుంది. 200 యూనిట్లు దాటితే పూర్తి సాధారణ బిల్లు చెల్లించాలి.",
    privacyHeading: "సమాచార భద్రత & నియంత్రణ (DPDP)",
    privacyText: "మీ వ్యక్తిగత వివరాలు (పేరు, చిరునామా, ఫోన్ నంబరు) ఎల్లప్పుడూ గోప్యంగా ఉంచబడతాయి. ఎలాంటి బయటి కంపెనీలకు లేదా ప్రకటనల కోసం పంపబడవు.",
    clearDataBtn: "నా బిల్లుల డేటాను పూర్తిగా తొలగించు",
    clearDataConfirm: "ఖచ్చితంగా మీ ఫోన్/సర్వర్ నుండి మీ బిల్లుల డేటాను పూర్తిగా తొలగించాలనుకుంటున్నారా?",
    systemAuditTitle: "సిస్టమ్ వెరిఫికేషన్ & ఆడిట్ పరీక్షలు (AT-01 to AT-18)",
    runAuditBtn: "18 ఆడిట్ పరీక్షలను రన్ చేయండి",
    runningAuditBtn: "పరీక్షిస్తోంది...",
    testsPassedLabel: "పరీక్షలు విజయవంతమయ్యాయి",

    // Loading & Empty States
    noBillLoaded: "ఇంకా ఎలాంటి బిల్లు లోడ్ కాలేదు. దయచేసి హోమ్‌కి వెళ్లి ఫోటో తీయండి లేదా బిల్లు అప్‌లోడ్ చేయండి.",

    // Footer
    footerGovtNotice: "తెలంగాణ విద్యుత్ శాఖ & డిస్కం నిబంధనలకు అనుగుణంగా రూపొందించిన వినియోగదారు సహాయక యాప్",
    footerDisclaimer: "డిస్కం అధికారిక బిల్లు మరియు కార్యాలయ నిబంధనలే అంతిమమైనవి.",

    // Toast / Alerts
    dataPurgedSuccess: "మీ బిల్లుల డేటా పూర్తిగా తొలగించబడింది.",
    fileTooLarge: "ఫైల్ పరిమాణం చాలా పెద్దదిగా ఉంది (గరిష్ట పరిమితి: 15 MB). దయచేసి చిన్న ఫైల్ ఎంచుకోండి."
  },

  en: {
    // Brand & Header
    appName: "Telangana Electricity Assistant",
    appSubtitle: "Simple Electricity Bill Assistant",
    settingsTitle: "Settings & Help",
    verifiedTariffTag: "TGERC Approved Tariff",

    // Navigation Tabs (4 Sections)
    navHome: "Home",
    navMyBill: "My Bill",
    navHistory: "Bill History",
    navNextMonth: "Next Month",

    // Home Screen - Redesigned Upload Flow
    welcomeHeading: "Hello! Let's understand your electricity bill.",
    welcomeSubheading: "Take a photo or upload your electricity bill to see how much you need to pay and why within seconds.",
    takePhotoBtn: "Take a Photo",
    uploadBillBtn: "Upload Bill",
    supportedFormatsHint: "Supported image (JPEG, PNG) and PDF formats accepted",
    trySampleLink: "Or try with a sample bill",
    howAssistantHelps: "How this assistant helps your household:",

    // Three Benefits
    benefit1Title: "Understand your bill",
    benefit1Desc: "See what each charge means in plain, everyday language without confusing technical jargon.",
    benefit2Title: "Know why your bill changed",
    benefit2Desc: "Clearly understand whether higher usage or more billing days caused your bill to go up or down.",
    benefit3Title: "Estimate your next bill",
    benefit3Desc: "Get a sensible estimate of your next electricity bill so you can plan your household budget.",

    // Loading State
    readingBillTitle: "Reading your electricity bill...",
    readingBillSub: "Please wait a few moments while we read the numbers...",

    // Quality Retry State
    unclearPhotoTitle: "Could not clearly read the bill",
    unclearPhotoSub: "Please follow these tips to capture a clearer bill photo:",
    tip1Steady: "Hold your phone steady without shaking",
    tip2Light: "Ensure good lighting and avoid reflections or direct glare",
    tip3Flat: "Keep the full bill paper flat so all numbers are clearly visible",
    tryAgainBtn: "Take Photo Again",

    // Uncertain Fields Confirmation
    confirmFieldsTitle: "Please confirm these bill details:",
    confirmFieldsSub: "A few numbers need your confirmation to ensure exact calculation:",
    confirmAndContinueBtn: "Confirm & View Bill",

    // Clean Result Screen ("Your electricity bill")
    yourElectricityBill: "Your electricity bill",
    youNeedToPayBy: "You need to pay by",
    youConsumedUnitsPrefix: "You consumed",
    youConsumedUnitsSuffix: "units.",

    // The 3 Clear Questions
    sectionWhyAmount: "Why this amount?",
    sectionWhereMoneyWent: "Where did your money go?",
    sectionIsMoreThanPrevious: "Is this more than your previous bill?",

    explainThisChargeBtn: "Explain this charge",
    hideExplanationBtn: "Hide explanation",

    // Simplified Gruha Jyothi Card (No technical GOs, no calculation formulas)
    gjCardTitle: "Gruha Jyothi",
    gjCardSubtitle: "Want to understand how the scheme may affect your electricity bill?",
    gjThresholdInfo: "Under the Gruha Jyothi scheme, the monthly usage threshold is 200 units for domestic households.",
    gjYouUsedPrefix: "You used",
    gjYouUsedSuffix: "units this month.",
    gjUsageBelow: "Your usage is below 200 units.",
    gjUsageBelowMeaning: "Your recorded consumption is within the scheme's 200-unit monthly threshold.",
    gjUsageAbove: "Your usage is above 200 units.",
    gjUsageAboveMeaning: "When consumption exceeds 200 units, the full bill applies to all units without scheme subsidy.",
    gjVisualMin: "0 Units",
    gjVisualMax: "200 Units Threshold",
    gjConditionsTitle: "Official Conditions (Telangana Energy Dept & DISCOM):",
    gjCondition1: "Applicable only to domestic households (LT-I category).",
    gjCondition2: "Limited strictly to a single meter per household (linked with Praja Palana / Aadhaar).",
    gjDisclaimerNotice: "Important: Using under 200 units does not mean you automatically qualify for free electricity. Scheme eligibility depends on official government conditions and cannot be confirmed using consumption alone.",
    gjRulesUnavailable: "Official Gruha Jyothi guidelines are currently being verified or updated. The assistant does not guess or estimate unconfirmed scheme terms.",

    // Why this amount explanation text
    whyAmountDesc: "This amount is calculated using the official Telangana State Electricity Regulatory Commission (TGERC) slab rates for your consumption during this billing cycle.",
    gruhaBenefitAppliedText: "Gruha Jyothi government subsidy applied on this bill (Zero Energy Charges).",

    // Where money went charge titles & explanations
    energyChargesTitle: "Electricity Usage Charges",
    energyChargesDesc: "Cost for the actual electricity units consumed by your household.",
    energyChargesDetail: "The base charge for the electricity units consumed by your appliances during this billing month, calculated under official TGERC domestic slabs.",

    customerChargesTitle: "Fixed / Customer Charges",
    customerChargesDesc: "Monthly charge for electric lines, safety, and your meter maintenance.",
    customerChargesDetail: "A fixed statutory monthly fee charged by the DISCOM for maintaining neighborhood lines, transformers, and meter calibration.",

    electricityDutyTitle: "Electricity Duty",
    electricityDutyDesc: "Statutory state tax mandated by the Government of Telangana (6 paise per unit).",
    electricityDutyDetail: "A state statutory tax mandated by the Telangana government on electricity consumption, fixed at exactly 6 paise (₹0.06) per unit.",

    subsidyTitle: "Gruha Jyothi Free Subsidy",
    subsidyDesc: "Government subsidy providing 100% free electricity charges for usage under 200 units.",
    subsidyDetail: "Government of Telangana Gruha Jyothi scheme subsidy providing free energy charges for eligible domestic households consuming up to 200 units.",

    otherChargesTitle: "Other Charges or Past Balance",
    otherChargesDesc: "Any past unpaid balance carried forward or approved adjustments.",
    otherChargesDetail: "Any previous unpaid balance carried over from earlier months or approved fuel surcharge adjustments.",

    // Is this more than previous bill?
    comparisonHigher: "Yes, this is higher than your previous bill.",
    comparisonLower: "Your bill is lower than your previous bill.",
    comparisonSame: "Your bill is the same as your previous bill.",
    comparisonDetailText: "Compared to last month, approximately ₹75 was due to higher electricity usage, and ₹32 was due to a longer billing period.",
    viewHistoryLink: "View all previous bills in Bill History",

    // Bill Comparison (Trace)
    billIncreasedPrefix: "Your bill increased by",
    billIncreasedSuffix: "compared to last month.",
    billDecreasedPrefix: "Your bill decreased by",
    billDecreasedSuffix: "compared to last month.",
    billSameAsLastMonth: "Your bill is the same as last month.",
    reasonConsumedMore: "You consumed more electricity.",
    reasonConsumedLess: "You consumed less electricity.",
    reasonPeriodLonger: "Your billing period was longer.",
    reasonPeriodShorter: "Your billing period was shorter.",
    reasonOtherCharges: "Other bill charges changed.",
    reasonTariffChanged: "Official tariff rates changed.",
    previousMonthLabel: "Previous Month",
    currentMonthLabel: "Current Month",
    compareChartTitle: "Previous month vs Current month",
    whyBillChangedTitle: "Reasons for the change:",

    // Next Month Estimate
    nextBillRangePrefix: "Your next bill may be around",
    nextBillRangeSuffix: ".",
    estimateExplHeading: "How this estimate is explained:",
    basisPastConsumptionTitle: "Previous consumption",
    basisPastConsumptionDesc: "Based on your recent bills, your household consumed an average of 135 units per month.",
    basisUsageTrendsTitle: "Recent usage trends",
    basisUsageTrendsDesc: "Your daily electricity consumption has remained steady between 4.3 and 4.7 units per day.",
    basisTariffAssumptionsTitle: "Applicable tariff assumptions",
    basisTariffAssumptionsDesc: "Calculated for a standard 30-day billing cycle under current official TGERC domestic slab rates.",
    insufficientHistoryTitle: "More bill history needed for an estimate",
    insufficientHistoryDesc: "To responsibly estimate your next bill, we need at least 2 billing cycles. Please upload an earlier bill to enable your estimate.",
    notOfficialDisclaimer: "This is an estimate, not your official electricity bill.",

    // Voice Narration
    listenSummary: "Listen to Bill Summary",
    listenExplanation: "Listen Voice",
    pauseAudio: "Pause Voice",
    replayAudio: "Listen Again",

    // Bill Photo Toggle
    showBillImage: "View Original Bill Photo",
    hideBillImage: "Hide Bill Photo",
    billImageHint: "See where each number appears on your printed electricity bill copy.",

    // Sample Picker Modal
    sampleModalTitle: "Choose a sample bill to explore:",
    sampleModalClose: "Close",
    sampleZeroBillTag: "Zero Bill",
    sampleGruhaBenefit: "Gruha Jyothi Free Subsidy Applied",

    // Sample Bill Names
    samples: {
      tgspdcl_standard_142: {
        title: "TGSPDCL Standard Domestic Bill (142 Units)",
        desc: "Southern Telangana • Typical monthly household usage"
      },
      tgspdcl_gruha_jyothi_195: {
        title: "Gruha Jyothi Free Zero-Bill (195 Units)",
        desc: "Usage under 200 units • Energy charges fully subsidized"
      },
      tgspdcl_prior_month_120: {
        title: "Previous Month Baseline Bill (120 Units)",
        desc: "August 2026 cycle • For bill comparison"
      },
      tgnpdcl_standard_180: {
        title: "TGNPDCL Warangal Circle Bill (180 Units)",
        desc: "Northern Telangana • Hanamkonda circle household"
      },
      test_inconsistent_total: {
        title: "Test Bill with Difference (Discrepancy Demo)",
        desc: "Demonstrates neutral verification when printed total differs"
      },
      test_different_connection: {
        title: "Test Bill with Different Service Number",
        desc: "Tests cross-connection safety protection"
      }
    },

    // Units and Labels
    unitsSuffix: "Units",
    daysSuffix: "Days",
    serviceNumber: "Service Number",

    // Bill History Screen
    historyTitle: "Your Past Bills",
    historyDesc: "Overview of your past electricity consumption and payments.",
    noHistoryYet: "No bill history found yet. Upload a bill from Home to get started.",
    currentBillBadge: "Current Bill",
    paidBadge: "Paid",
    zeroBillBadge: "Gruha Jyothi Zero Bill",
    viewDetails: "View Details",

    // Month Names
    months: {
      october2026: "October 2026",
      september2026: "September 2026",
      august2026: "August 2026"
    },

    // Next Month Screen
    nextMonthTitle: "Next Month Bill Estimate",
    nextMonthSub: "Helpful estimate of your upcoming bill based on your past daily consumption.",
    estimateRangeTitle: "Estimated Bill Range",
    approxUnitsDesc: "Expected usage: approx. 118 to 166 electricity units",
    disclaimerEstimate: "Note: This is a helpful estimate based on your average consumption, not your official electricity bill.",
    gruhaStatusTitle: "Gruha Jyothi 200-Unit Threshold Status",
    withinLimit: "Your usage is below 200 units (within the monthly threshold). Official eligibility depends on government conditions.",
    exceedsLimit: "Your usage exceeds 200 units. Full electricity tariff will apply without subsidy.",
    whatIfTitle: "What if you use a little less electricity?",
    sliderHint: "Adjust the slider to see how much money you can save by turning off unused appliances.",
    usageLabel: "Usage",
    projectedBillLabel: "Projected monthly bill:",
    saveAmountLabel: "Estimated Monthly Savings:",
    savedText: "Saved",
    extraText: "Extra",

    // Settings Modal
    settingsHeading: "Settings & Information",
    changeLang: "Select Language",
    activeLangText: "Current Language: English",
    gruhaGuideTitle: "Gruha Jyothi Scheme Guide",
    gruhaGuideText: "Under the Telangana Government's Gruha Jyothi Scheme, domestic households consuming up to 200 units per month may receive subsidized energy charges. Eligibility depends on official conditions (including single domestic meter per household and Praja Palana verification) and cannot be confirmed by consumption alone. If consumption exceeds 200 units, full charges apply.",
    privacyHeading: "Privacy & Data Protection (DPDP)",
    privacyText: "Your personal details (name, phone, address) are strictly protected. They are never sold or shared with external companies.",
    clearDataBtn: "Delete All My Stored Bill Data",
    clearDataConfirm: "Are you sure you want to permanently clear all your bill records from this device?",
    systemAuditTitle: "System Verification & Acceptance Tests (AT-01 to AT-18)",
    runAuditBtn: "Run 18 Acceptance Tests",
    runningAuditBtn: "Testing...",
    testsPassedLabel: "Tests Passed",

    // Loading & Empty States
    noBillLoaded: "No bill loaded yet. Please take a photo or upload a bill on Home.",

    // Footer
    footerGovtNotice: "Telangana Electricity Consumer Assistance App • Built for Challenge 13",
    footerDisclaimer: "Official DISCOM rules and bills remain authoritative.",

    // Toast / Alerts
    dataPurgedSuccess: "All bill records have been successfully deleted.",
    fileTooLarge: "File size is too large (maximum limit: 15 MB). Please choose a smaller file."
  }
};
