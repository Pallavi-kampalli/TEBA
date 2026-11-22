import React, { useState, useEffect } from 'react';
import { I18N } from './i18n';
import { Header } from './components/Header';
import { HomeScreen } from './components/HomeScreen';
import { MyBillScreen } from './components/MyBillScreen';
import { BillHistoryScreen } from './components/BillHistoryScreen';
import { NextMonthScreen } from './components/NextMonthScreen';
import { SettingsScreen } from './components/SettingsScreen';
import { SettingsModal } from './components/SettingsModal';
import { AdminConsole } from './components/AdminConsole';
import { ExtractedFieldVerification } from './components/ExtractedFieldVerification';
import { ChatBot } from './components/ChatBot';
import { 
  Home, Receipt, History, CalendarDays, Zap, Camera, AlertTriangle, CheckCircle2, ArrowRight
} from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('teba_lang') || 'te');
  const [activeTab, setActiveTab] = useState('home');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  
  // Appliance Preferences State (Persisted across visits)
  const [savedAppliances, setSavedAppliances] = useState(() => {
    try {
      const raw = localStorage.getItem('teba_home_appliances');
      return raw ? JSON.parse(raw) : ['ac', 'fridge', 'geyser', 'pump'];
    } catch (e) {
      return ['ac', 'fridge', 'geyser', 'pump'];
    }
  });

  const handleSaveAppliances = (newAppliances) => {
    setSavedAppliances(newAppliances);
    localStorage.setItem('teba_home_appliances', JSON.stringify(newAppliances));
  };
  
  // Bill State
  const [sampleList, setSampleList] = useState([]);
  const [currentBillData, setCurrentBillData] = useState(null);

  // Feature 1: Monthly Consumption History (6 billing cycles)
  const [consumptionHistory, setConsumptionHistory] = useState([
    { id: 'h1', month: 'May 2026', units: 110, days: 30, bill_date: '2026-05-15', total: 490 },
    { id: 'h2', month: 'Jun 2026', units: 125, days: 31, bill_date: '2026-06-15', total: 558 },
    { id: 'h3', month: 'Jul 2026', units: 130, days: 30, bill_date: '2026-07-15', total: 582 },
    { id: 'h4', month: 'Aug 2026', units: 120, days: 28, bill_date: '2026-08-15', total: 533 },
    { id: 'h5', month: 'Sep 2026', units: 135, days: 30, bill_date: '2026-09-15', total: 605 },
    { id: 'h6', month: 'Oct 2026', units: 142, days: 30, bill_date: '2026-10-15', total: 640 },
  ]);
  const [forecastData, setForecastData] = useState(null);

  // Feature 2: Extracted Field Verification State
  const [verificationData, setVerificationData] = useState(null);
  
  // Upload & Verification States: 'idle' | 'loading' | 'unclear_photo' | 'verifying' | 'confirm_uncertain'
  const [uploadState, setUploadState] = useState('idle');
  const [unclearError, setUnclearError] = useState(null);
  const [uncertainReviewData, setUncertainReviewData] = useState(null);
  const [confirmedFormValues, setConfirmedFormValues] = useState({});

  const t = I18N[lang] || I18N.te;

  useEffect(() => {
    localStorage.setItem('teba_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  // Fetch forecast using the existing forecast_engine API
  const updateForecastFromHistory = async (historyList) => {
    try {
      const historyPayload = historyList.map(h => ({
        units_consumed: Number(h.units || h.units_consumed || 0),
        billing_days: Number(h.days || h.billing_days || 30),
        total_amount_payable: Number(h.total || 0),
        bill_date: h.bill_date || '2026-10-15'
      }));

      const res = await fetch('/api/bill/forecast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history: historyPayload,
          forecast_days: 30,
          gruha_jyothi_enrolled: false
        })
      });
      const data = await res.json();
      setForecastData(data);
    } catch (err) {
      console.error('Forecast fetch failed:', err);
    }
  };

  // Load sample bills list on mount and compute initial forecast
  useEffect(() => {
    fetch('/api/samples')
      .then(res => res.json())
      .then(data => {
        if (data.samples) {
          const householdSamples = data.samples.filter(s => !s.id.startsWith('test_'));
          setSampleList(householdSamples);
        }
      })
      .catch(console.error);

    // Initial forecast based on default 6-cycle history
    updateForecastFromHistory(consumptionHistory);

    // Pre-load default standard bill
    loadBillById('tgspdcl_standard_142');
  }, []);

  const loadBillById = async (sampleId) => {
    setUploadState('loading');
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
      setUploadState('idle');
    } catch (err) {
      console.error('Failed to load bill:', err);
      setUploadState('idle');
    }
  };

  const handleUploadFile = async (file) => {
    if (file.size > 15 * 1024 * 1024) {
      alert(t.fileTooLarge);
      return;
    }

    setUploadState('loading');
    try {
      const formData = new FormData();
      formData.append('file', file);

      const procRes = await fetch('/api/bill/process', {
        method: 'POST',
        body: formData
      });
      const ext = await procRes.json();

      // If document could not be read or failed image quality check
      if (!ext.success) {
        setUnclearError(ext);
        setUploadState('unclear_photo');
        return;
      }

      // Feature 2: Route directly to dedicated Extracted Field Verification screen
      setVerificationData(ext);
      setUploadState('verifying');
    } catch (err) {
      console.error('File upload failed:', err);
      setUploadState('unclear_photo');
    }
  };

  // Feature 2: Confirm Extracted Field Verification and recompute deterministically
  const handleConfirmVerification = async (confirmedFields) => {
    setUploadState('loading');
    try {
      const initFields = {};
      Object.entries(confirmedFields || {}).forEach(([k, v]) => {
        initFields[k] = (v && typeof v === 'object' && 'value' in v) ? v.value : v;
      });

      const calcRes = await fetch('/api/bill/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sample_id: verificationData?.sample_id || 'verified_bill',
          fields: initFields,
          user_enrolled_gj: true
        })
      });
      const calcData = await calcRes.json();

      const newBill = {
        sample_id: verificationData?.sample_id || 'verified_bill',
        fields: confirmedFields,
        calculation: calcData.calculation,
        explanation: calcData.explanation
      };
      setCurrentBillData(newBill);

      // Feature 1: Update latest billing cycle in Monthly Consumption History
      const verifiedUnits = Number(initFields.units_consumed ?? initFields.units ?? 142);
      const verifiedDays = Number(initFields.billing_days ?? 30);
      const verifiedPayable = Number(calcData.calculation?.grand_computed_total ?? initFields.total_amount_payable ?? 640);

      setConsumptionHistory(prev => {
        const nextHist = [...prev];
        if (nextHist.length > 0) {
          nextHist[nextHist.length - 1] = {
            ...nextHist[nextHist.length - 1],
            units: verifiedUnits,
            days: verifiedDays,
            total: verifiedPayable
          };
        }
        updateForecastFromHistory(nextHist);
        return nextHist;
      });

      setUploadState('idle');
      setActiveTab('home');
    } catch (err) {
      console.error('Calculation after verification failed:', err);
      setUploadState('idle');
    }
  };

  // Submit confirmed uncertain fields
  const handleConfirmUncertainFields = async () => {
    if (!uncertainReviewData) return;
    setUploadState('loading');

    try {
      const mergedFields = {};
      Object.entries(uncertainReviewData.rawExtracted || {}).forEach(([k, v]) => {
        mergedFields[k] = v.value;
      });
      // Override with user confirmed values
      Object.entries(confirmedFormValues).forEach(([k, v]) => {
        mergedFields[k] = isNaN(Number(v)) ? v : Number(v);
      });

      const calcRes = await fetch('/api/bill/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sample_id: uncertainReviewData.sample_id,
          fields: mergedFields,
          user_enrolled_gj: true
        })
      });
      const calcData = await calcRes.json();

      setCurrentBillData({
        sample_id: uncertainReviewData.sample_id,
        fields: uncertainReviewData.rawExtracted,
        calculation: calcData.calculation,
        explanation: calcData.explanation
      });

      setUploadState('idle');
      setActiveTab('mybill');
    } catch (err) {
      console.error('Calculation after review failed:', err);
      setUploadState('idle');
    }
  };

  const handleSelectSample = async (sampleId) => {
    setUploadState('loading');
    try {
      const formData = new FormData();
      formData.append('sample_id', sampleId);

      const procRes = await fetch('/api/bill/process', {
        method: 'POST',
        body: formData
      });
      const ext = await procRes.json();
      setVerificationData(ext);
      setUploadState('verifying');
    } catch (err) {
      console.error('Failed to load sample for verification:', err);
      setUploadState('idle');
    }
  };

  const handleSelectLanguage = (newLang) => {
    setLang(newLang);
  };

  return (
    <div className="simple-app-root">
      {/* Friendly Clean Header with clearly visible English | తెలుగు switcher */}
      <Header
        lang={lang}
        onSelectLang={handleSelectLanguage}
        onOpenSettings={() => {
          setUploadState('idle');
          setActiveTab('settings');
        }}
        t={t}
      />

      {/* Simplified 4-Tab Navigation */}
      <nav className="simple-nav">
        <div className="nav-container">
          <button
            className={`nav-item ${activeTab === 'home' && uploadState === 'idle' ? 'active' : ''}`}
            onClick={() => {
              setUploadState('idle');
              setActiveTab('home');
            }}
            aria-label={t.navHome}
          >
            <Home className="nav-item-icon" size={20} />
            <span>{t.navHome}</span>
          </button>

          <button
            className={`nav-item ${activeTab === 'mybill' && uploadState === 'idle' ? 'active' : ''}`}
            onClick={() => {
              setUploadState('idle');
              setActiveTab('mybill');
            }}
            aria-label={t.navMyBill}
          >
            <Receipt className="nav-item-icon" size={20} />
            <span>{t.navMyBill}</span>
          </button>

          <button
            className={`nav-item ${activeTab === 'history' && uploadState === 'idle' ? 'active' : ''}`}
            onClick={() => {
              setUploadState('idle');
              setActiveTab('history');
            }}
            aria-label={t.navHistory}
          >
            <History className="nav-item-icon" size={20} />
            <span>{t.navHistory}</span>
          </button>

          <button
            className={`nav-item ${activeTab === 'nextmonth' && uploadState === 'idle' ? 'active' : ''}`}
            onClick={() => {
              setUploadState('idle');
              setActiveTab('nextmonth');
            }}
            aria-label={t.navNextMonth}
          >
            <CalendarDays className="nav-item-icon" size={20} />
            <span>{t.navNextMonth}</span>
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="content-container">
        {/* State A: Loading Animation Screen */}
        {uploadState === 'loading' && (
          <div className="loading-overlay-box">
            <div className="pulse-spinner">
              <Zap size={34} />
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0f766e', marginBottom: '0.4rem' }}>
              {t.readingBillTitle}
            </h3>
            <p style={{ fontSize: '0.95rem', color: '#475569' }}>
              {t.readingBillSub}
            </p>
          </div>
        )}

        {/* State B: Unclear Photo Friendly Guidance Screen */}
        {uploadState === 'unclear_photo' && (
          <div className="unclear-photo-box">
            <div style={{
              width: '56px', height: '56px', borderRadius: '50%', background: '#fee2e2',
              color: '#dc2626', display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 1rem'
            }}>
              <AlertTriangle size={30} />
            </div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#991b1b', marginBottom: '0.4rem' }}>
              {t.unclearPhotoTitle}
            </h3>
            <p style={{ fontSize: '0.95rem', color: '#475569', marginBottom: '1.25rem' }}>
              {t.unclearPhotoSub}
            </p>

            <div className="tips-list-container">
              <div className="tips-list-item">
                <span style={{ fontSize: '1.1rem' }}>📱</span>
                <div>
                  <strong>{t.tip1Steady}</strong>
                </div>
              </div>
              <div className="tips-list-item">
                <span style={{ fontSize: '1.1rem' }}>💡</span>
                <div>
                  <strong>{t.tip2Light}</strong>
                </div>
              </div>
              <div className="tips-list-item">
                <span style={{ fontSize: '1.1rem' }}>📄</span>
                <div>
                  <strong>{t.tip3Flat}</strong>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setUploadState('idle');
                setActiveTab('home');
              }}
              className="big-button-primary"
              style={{ maxWidth: '320px', margin: '0 auto' }}
            >
              <Camera size={20} />
              <span>{t.tryAgainBtn}</span>
            </button>
          </div>
        )}

        {/* State C: Feature 2 - Dedicated Extracted Field Verification Screen */}
        {uploadState === 'verifying' && verificationData && (
          <ExtractedFieldVerification
            extractedData={verificationData}
            lang={lang}
            t={t}
            onConfirm={handleConfirmVerification}
            onCancel={() => {
              setUploadState('idle');
              setActiveTab('home');
            }}
          />
        )}

        {/* State D: Standard Screen Views */}
        {uploadState === 'idle' && (
          <>
            {activeTab === 'home' && (
              <HomeScreen
                lang={lang}
                t={t}
                currentBillData={currentBillData}
                consumptionHistory={consumptionHistory}
                forecastData={forecastData}
                savedAppliances={savedAppliances}
                onSaveAppliances={handleSaveAppliances}
                onNavigateToSettings={() => {
                  setUploadState('idle');
                  setActiveTab('settings');
                }}
                onNavigateToMyBill={() => {
                  setUploadState('idle');
                  setActiveTab('mybill');
                }}
                onNavigateToVerification={() => {
                  if (currentBillData) {
                    setVerificationData(currentBillData);
                    setUploadState('verifying');
                  }
                }}
                onUploadFile={handleUploadFile}
                onSelectSample={handleSelectSample}
                sampleList={sampleList}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsScreen
                lang={lang}
                t={t}
                onSelectLang={handleSelectLanguage}
                onBackToHome={() => {
                  setUploadState('idle');
                  setActiveTab('home');
                }}
                savedAppliances={savedAppliances}
                onSaveAppliances={handleSaveAppliances}
                onOpenAdmin={() => setIsAdminOpen(true)}
              />
            )}

            {activeTab === 'mybill' && (
              <MyBillScreen
                lang={lang}
                t={t}
                billData={currentBillData}
                onNavigateToHistory={() => setActiveTab('history')}
              />
            )}

            {activeTab === 'history' && (
              <BillHistoryScreen
                lang={lang}
                t={t}
                currentBillData={currentBillData}
                consumptionHistory={consumptionHistory}
                onSelectBill={(sampleId) => {
                  loadBillById(sampleId);
                  setActiveTab('mybill');
                }}
              />
            )}

            {activeTab === 'nextmonth' && (
              <NextMonthScreen
                lang={lang}
                t={t}
              />
            )}
          </>
        )}
      </main>

      {/* Small Profile / Settings Modal */}
      <SettingsModal
        lang={lang}
        t={t}
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onSelectLang={handleSelectLanguage}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Protected Admin & Developer Console (Password Protected) */}
      <AdminConsole
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        lang={lang}
        t={t}
      />

      {/* Floating Bilingual Telugu & English Voice Assistant & Chatbot */}
      <ChatBot
        lang={lang}
        t={t}
        currentBillData={currentBillData}
        consumptionHistory={consumptionHistory}
      />

      {/* Gentle Footer with complete bilingual translation */}
      <footer className="simple-footer">
        <p style={{ fontWeight: 600, color: '#132a24', marginBottom: '4px' }}>
          {t.footerGovtNotice}
        </p>
        <p style={{ fontSize: '0.78rem', color: '#64748b' }}>
          {t.footerDisclaimer}
        </p>
      </footer>
    </div>
  );
}
