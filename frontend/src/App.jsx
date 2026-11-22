import React, { useState, useEffect } from 'react';
import { I18N } from './i18n';
import { Header } from './components/Header';
import { ScanScreen } from './components/ScanScreen';
import { ExplainScreen } from './components/ExplainScreen';
import { TraceScreen } from './components/TraceScreen';
import { AcceptanceTestsModal } from './components/AcceptanceTestsModal';
import { PrivacyModal } from './components/PrivacyModal';
import { ChatBot } from './components/ChatBot';

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('teba_lang') || 'te');
  const [currentStep, setCurrentStep] = useState(1); // 1: Scan, 2: Explain, 3: Trace & Forecast

  // Modals State
  const [isTestsOpen, setIsTestsOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);

  // Bill Intake State: Starts with NO active bill until user uploads or chooses one
  const [hasActiveBill, setHasActiveBill] = useState(false);
  const [selectedSampleId, setSelectedSampleId] = useState(null);
  const [currentUnits, setCurrentUnits] = useState(0);
  const [customImageSrc, setCustomImageSrc] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentBillData, setCurrentBillData] = useState(null);

  // Monthly Consumption History (6 billing cycles)
  const [consumptionHistory, setConsumptionHistory] = useState([
    { id: 'h1', month: 'May 2026', units: 110, days: 30, bill_date: '2026-05-15', total: 490 },
    { id: 'h2', month: 'Jun 2026', units: 125, days: 31, bill_date: '2026-06-15', total: 558 },
    { id: 'h3', month: 'Jul 2026', units: 130, days: 30, bill_date: '2026-07-15', total: 582 },
    { id: 'h4', month: 'Aug 2026', units: 120, days: 28, bill_date: '2026-08-15', total: 533 },
    { id: 'h5', month: 'Sep 2026', units: 135, days: 30, bill_date: '2026-09-15', total: 605 },
    { id: 'h6', month: 'Oct 2026', units: 142, days: 30, bill_date: '2026-10-15', total: 640 },
  ]);

  const t = I18N[lang] || I18N.te;
  const isTe = lang === 'te';

  useEffect(() => {
    localStorage.setItem('teba_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const loadBillData = async (sampleId, units = 142) => {
    setIsProcessing(true);
    try {
      const formData = new FormData();
      formData.append('sample_id', sampleId);

      const procRes = await fetch('/api/bill/process', {
        method: 'POST',
        body: formData
      });
      const ext = await procRes.json();

      const initFields = {};
      Object.entries(ext.fields || {}).forEach(([k, v]) => {
        initFields[k] = v.value;
      });

      if (units) {
        initFields.units = units;
        initFields.units_consumed = units;
      }

      const calcRes = await fetch('/api/bill/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sample_id: sampleId,
          fields: initFields,
          user_enrolled_gj: true
        })
      });
      const calcData = await calcRes.json();

      setCurrentBillData({
        sample_id: sampleId,
        fields: ext.fields,
        calculation: calcData.calculation,
        explanation: calcData.explanation
      });
      setHasActiveBill(true);
    } catch (err) {
      console.error('Failed to load bill data:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSelectSample = (sampleId) => {
    setSelectedSampleId(sampleId);
    setCustomImageSrc(null);
    let sampleUnits = 142;
    if (sampleId === 'tgspdcl_gruha_jyothi_195') sampleUnits = 195;
    else if (sampleId === 'tgnpdcl_standard_180') sampleUnits = 180;
    else if (sampleId === 'tgspdcl_prior_month_120') sampleUnits = 120;
    setCurrentUnits(sampleUnits);
  };

  const handleUpdateUnits = (units) => {
    setCurrentUnits(units);
    if (hasActiveBill && selectedSampleId) {
      loadBillData(selectedSampleId, units);
    }
  };

  const handleUploadFile = async (file) => {
    setIsProcessing(true);
    try {
      const previewUrl = URL.createObjectURL(file);
      setCustomImageSrc(previewUrl);

      const formData = new FormData();
      formData.append('file', file);

      const procRes = await fetch('/api/bill/process', {
        method: 'POST',
        body: formData
      });
      const ext = await procRes.json();

      const initFields = {};
      Object.entries(ext.fields || {}).forEach(([k, v]) => {
        initFields[k] = v.value;
      });

      const parsedUnits = Number(initFields.units ?? initFields.units_consumed ?? 142);
      setCurrentUnits(parsedUnits);

      const calcRes = await fetch('/api/bill/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sample_id: 'uploaded_bill',
          fields: initFields,
          user_enrolled_gj: true
        })
      });
      const calcData = await calcRes.json();

      setCurrentBillData({
        sample_id: 'uploaded_bill',
        fields: ext.fields,
        calculation: calcData.calculation,
        explanation: calcData.explanation
      });
      setHasActiveBill(true);
      setCurrentStep(2);
    } catch (err) {
      console.error('File upload processing failed:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleExplainBill = async () => {
    const targetSample = selectedSampleId || 'tgspdcl_standard_142';
    const targetUnits = currentUnits || 142;
    if (!selectedSampleId && !customImageSrc) {
      setSelectedSampleId(targetSample);
      setCurrentUnits(targetUnits);
    }

    if (!hasActiveBill || !currentBillData) {
      await loadBillData(targetSample, targetUnits);
    }
    setHasActiveBill(true);
    setCurrentStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="teba-app-root" style={{ minHeight: '100vh', background: '#121210', color: '#F5EFEB' }}>
      {/* 1. TOP APP BAR */}
      <Header
        lang={lang}
        onSelectLang={setLang}
        onOpenTests={() => setIsTestsOpen(true)}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
      />

      {/* 2. THREE-STEP SEGMENTED NAVIGATION BAR */}
      <nav className="flow-stepper-bar" aria-label="3 Tabs Navigation">
        <div className="stepper-inner">
          <button
            className={`flow-step-btn ${currentStep === 1 ? 'active' : ''}`}
            onClick={() => setCurrentStep(1)}
          >
            <span className="step-badge">01</span>
            <span className="step-label">{isTe ? '01 స్కాన్' : '01 Scan'}</span>
          </button>

          <button
            className={`flow-step-btn ${currentStep === 2 ? 'active' : ''}`}
            onClick={() => setCurrentStep(2)}
          >
            <span className="step-badge">02</span>
            <span className="step-label">{isTe ? '02 వివరణ' : '02 Explain'}</span>
          </button>

          <button
            className={`flow-step-btn ${currentStep === 3 ? 'active' : ''}`}
            onClick={() => setCurrentStep(3)}
          >
            <span className="step-badge">03</span>
            <span className="step-label">{isTe ? '03 మార్పులు & అంచనా' : '03 Trace & Forecast'}</span>
          </button>
        </div>
      </nav>

      {/* 3. MAIN CARD CONTAINER */}
      <main className="app-stage-wrapper">
        {currentStep === 1 && (
          <ScanScreen
            lang={lang}
            t={t}
            selectedSampleId={selectedSampleId}
            onSelectSample={handleSelectSample}
            currentUnits={currentUnits}
            onUpdateUnits={handleUpdateUnits}
            customImageSrc={customImageSrc}
            onUploadFile={handleUploadFile}
            onExplainBill={handleExplainBill}
            isProcessing={isProcessing}
          />
        )}

        {currentStep === 2 && (
          <ExplainScreen
            lang={lang}
            t={t}
            billData={currentBillData}
            hasActiveBill={hasActiveBill}
            onNavigateToTrace={() => setCurrentStep(3)}
            onNavigateToScan={() => setCurrentStep(1)}
            selectedSampleId={selectedSampleId}
          />
        )}

        {currentStep === 3 && (
          <TraceScreen
            lang={lang}
            t={t}
            billData={currentBillData}
            hasActiveBill={hasActiveBill}
            consumptionHistory={consumptionHistory}
            onNavigateToScan={() => setCurrentStep(1)}
          />
        )}
      </main>

      {/* 4. ACCEPTANCE TESTS AUDIT MODAL */}
      <AcceptanceTestsModal
        isOpen={isTestsOpen}
        onClose={() => setIsTestsOpen(false)}
        lang={lang}
      />

      {/* 5. PRIVACY & SETTINGS MODAL */}
      <PrivacyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
        lang={lang}
      />

      {/* 6. FLOATING BILINGUAL VOICE ASSISTANT & CHATBOT */}
      <ChatBot
        lang={lang}
        t={t}
        currentBillData={hasActiveBill ? currentBillData : null}
        consumptionHistory={hasActiveBill ? consumptionHistory : []}
      />

      {/* 7. APP BOTTOM FOOTER */}
      <footer className="app-bottom-footer">
        <p style={{ fontWeight: 600, color: '#D5C4A1', marginBottom: '4px' }}>
          {isTe 
            ? 'తెలంగాణ విద్యుత్ నియంత్రణ మండలి (TGERC) నిబంధనలకు అనుగుణంగా రూపొందించబడింది.'
            : 'Designed in compliance with Telangana Electricity Regulatory Commission (TGERC) Orders.'}
        </p>
        <p className="footer-small-note">
          {isTe
            ? 'ఇది పౌరుల అవగాహన కోసం స్వతంత్రంగా నిర్మించిన విశ్లేషణ సాధనం.'
            : 'Independent billing explanation and anticipation assistant for domestic consumers.'}
        </p>
      </footer>
    </div>
  );
}
