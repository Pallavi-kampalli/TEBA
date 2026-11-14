import React, { useState, useEffect } from 'react';
import { I18N } from './i18n';
import { Header } from './components/Header';
import { ConsentModal } from './components/ConsentModal';
import { ExplainItTab } from './components/ExplainItTab';
import { TraceItTab } from './components/TraceItTab';
import { ForecastTab } from './components/ForecastTab';
import { GruhaJyothiTab } from './components/GruhaJyothiTab';
import { AcceptanceTestsTab } from './components/AcceptanceTestsTab';
import { PrivacyTab } from './components/PrivacyTab';
import { Search, BarChart3, TrendingUp, Home, ShieldCheck, Lock } from 'lucide-react';

export default function App() {
  const [lang, setLang] = useState(() => localStorage.getItem('teba_lang') || 'te');
  const [showConsent, setShowConsent] = useState(() => localStorage.getItem('teba_consent') !== 'true');
  const [activeTab, setActiveTab] = useState('explain');

  const t = I18N[lang] || I18N.te;

  useEffect(() => {
    localStorage.setItem('teba_lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const handleToggleLang = () => {
    setLang(l => l === 'te' ? 'en' : 'te');
  };

  const handleAcceptConsent = (storeHistory) => {
    localStorage.setItem('teba_consent', 'true');
    localStorage.setItem('teba_history_consent', storeHistory ? 'true' : 'false');
    setShowConsent(false);
  };

  return (
    <div className="app-root">
      {/* Consent Modal (FR-USR-01) */}
      {showConsent && (
        <ConsentModal
          lang={lang}
          t={t}
          onAccept={handleAcceptConsent}
        />
      )}

      {/* Main Header */}
      <Header
        lang={lang}
        onToggleLang={handleToggleLang}
        t={t}
      />

      {/* Navigation Tabs Bar */}
      <nav className="nav-tabs-bar">
        <div className="tabs-wrapper">
          <button
            className={`tab-button ${activeTab === 'explain' ? 'active' : ''}`}
            onClick={() => setActiveTab('explain')}
          >
            <Search size={18} />
            <span>{t.tabExplain}</span>
          </button>

          <button
            className={`tab-button ${activeTab === 'trace' ? 'active' : ''}`}
            onClick={() => setActiveTab('trace')}
          >
            <BarChart3 size={18} />
            <span>{t.tabTrace}</span>
          </button>

          <button
            className={`tab-button ${activeTab === 'forecast' ? 'active' : ''}`}
            onClick={() => setActiveTab('forecast')}
          >
            <TrendingUp size={18} />
            <span>{t.tabForecast}</span>
          </button>

          <button
            className={`tab-button ${activeTab === 'gruha' ? 'active' : ''}`}
            onClick={() => setActiveTab('gruha')}
          >
            <Home size={18} />
            <span>{t.tabGruha}</span>
          </button>

          <button
            className={`tab-button ${activeTab === 'tests' ? 'active' : ''}`}
            onClick={() => setActiveTab('tests')}
          >
            <ShieldCheck size={18} />
            <span>{t.tabTests}</span>
          </button>

          <button
            className={`tab-button ${activeTab === 'privacy' ? 'active' : ''}`}
            onClick={() => setActiveTab('privacy')}
          >
            <Lock size={18} />
            <span>{t.tabPrivacy}</span>
          </button>
        </div>
      </nav>

      {/* Dynamic Tab Content */}
      <main className="main-wrapper">
        {activeTab === 'explain' && <ExplainItTab lang={lang} t={t} />}
        {activeTab === 'trace' && <TraceItTab lang={lang} t={t} />}
        {activeTab === 'forecast' && <ForecastTab lang={lang} t={t} />}
        {activeTab === 'gruha' && <GruhaJyothiTab lang={lang} t={t} />}
        {activeTab === 'tests' && <AcceptanceTestsTab lang={lang} t={t} />}
        {activeTab === 'privacy' && <PrivacyTab lang={lang} t={t} />}
      </main>

      {/* Footer (NFR-LEG-01) */}
      <footer className="app-footer-box">
        <p style={{ fontWeight: 600, color: '#334155', marginBottom: '4px' }}>
          {lang === 'te'
            ? 'గమనిక: ఈ అప్లికేషన్ వినియోగదారుల అవగాహన కోసం రూపొందించిన స్వతంత్ర సహాయక వ్యవస్థ. డిస్కం అధికారిక బిల్లు మరియు కార్యాలయ నిబంధనలే అంతిమమైనవి.'
            : 'Notice: This assistant is an independent informational service. Official DISCOM bills and guidelines remain authoritative.'}
        </p>
        <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
          Telangana Electricity Bill Assistant (TEBA) • Built for Challenge 13 (Energy Department, Telangana)
        </p>
      </footer>
    </div>
  );
}
