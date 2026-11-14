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
  
  // Upload & Verification States: 'idle' | 'loading' | 'unclear_photo' | 'confirm_uncertain'
  const [uploadState, setUploadState] = useState('idle');
  const [unclearError, setUnclearError] = useState(null);
  const [uncertainReviewData, setUncertainReviewData] = useState(null);
  const [confirmedFormValues, setConfirmedFormValues] = useState({});

  const t = I18N[lang] || I18N.te;

  useEffect(() => {
    localStorage.setItem('teba_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  // Load sample bills list on mount (filter out developer/tester fixtures from normal household view)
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

      // If there are uncertain/unreadable fields, ask user to confirm ONLY those fields
      if (ext.has_uncertain_fields && ext.uncertain_fields?.length > 0) {
        const initUncertain = {};
        ext.uncertain_fields.forEach(f => {
          initUncertain[f.field] = f.value;
        });
        setConfirmedFormValues(initUncertain);
        setUncertainReviewData({
          sample_id: ext.sample_id || 'custom_upload',
          rawExtracted: ext.fields,
          uncertainList: ext.uncertain_fields
        });
        setUploadState('confirm_uncertain');
        return;
      }

      // If all fields are clearly extracted, compute immediately
      const initFields = {};
      Object.entries(ext.fields || {}).forEach(([k, v]) => {
        initFields[k] = v.value;
      });

      const calcRes = await fetch('/api/bill/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sample_id: 'custom_upload',
          fields: initFields,
          user_enrolled_gj: true
        })
      });
      const calcData = await calcRes.json();

      setCurrentBillData({
        sample_id: 'custom_upload',
        fields: ext.fields,
        calculation: calcData.calculation,
        explanation: calcData.explanation
      });

      setUploadState('idle');
      setActiveTab('mybill');
    } catch (err) {
      console.error('File upload failed:', err);
      setUploadState('unclear_photo');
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

  const handleSelectSample = (sampleId) => {
    loadBillById(sampleId);
    setActiveTab('mybill');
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

        {/* State C: Missing / Uncertain Fields Confirmation Screen (No confidence scores!) */}
        {uploadState === 'confirm_uncertain' && uncertainReviewData && (
          <div className="confirm-fields-box">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
              <div style={{ padding: '8px', background: '#e0f2fe', borderRadius: '50%', color: '#0284c7' }}>
                <CheckCircle2 size={24} />
              </div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f766e' }}>
                {t.confirmFieldsTitle}
              </h3>
            </div>

            <p style={{ fontSize: '0.92rem', color: '#475569', marginBottom: '1.5rem', lineHeight: 1.5 }}>
              {t.confirmFieldsSub}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.75rem' }}>
              {uncertainReviewData.uncertainList.map((item) => {
                const label = lang === 'te' ? item.label_te : item.label_en;
                return (
                  <div key={item.field} className="confirm-form-group">
                    <label className="confirm-form-label">
                      {label}
                    </label>
                    <input
                      type="text"
                      className="confirm-form-input"
                      value={confirmedFormValues[item.field] ?? ''}
                      onChange={(e) => {
                        const val = e.target.value;
                        setConfirmedFormValues(prev => ({
                          ...prev,
                          [item.field]: val
                        }));
                      }}
                    />
                  </div>
                );
              })}
            </div>

            <button
              onClick={handleConfirmUncertainFields}
              className="big-button-primary"
            >
              <span>{t.confirmAndContinueBtn}</span>
              <ArrowRight size={20} />
            </button>
          </div>
        )}

        {/* State D: Standard Screen Views */}
        {uploadState === 'idle' && (
          <>
            {activeTab === 'home' && (
              <HomeScreen
                lang={lang}
                t={t}
                currentBillData={currentBillData}
                savedAppliances={savedAppliances}
                onNavigateToSettings={() => {
                  setUploadState('idle');
                  setActiveTab('settings');
                }}
                onNavigateToMyBill={() => {
                  setUploadState('idle');
                  setActiveTab('mybill');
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
