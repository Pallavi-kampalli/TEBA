import React, { useState } from 'react';
import { 
  Globe, Home as HomeIcon, Shield, Trash2, Lock, CheckCircle2, ArrowLeft, Save, Sparkles 
} from 'lucide-react';

const APPLIANCE_KEYS = [
  'ac',
  'fridge',
  'geyser',
  'pump',
  'washing_machine',
  'tv',
  'inverter',
  'iron',
  'microwave',
  'dishwasher',
  'continuous'
];

export function SettingsScreen({ 
  lang, 
  t, 
  onSelectLang, 
  onBackToHome, 
  savedAppliances, 
  onSaveAppliances,
  onOpenAdmin 
}) {
  const [selected, setSelected] = useState(() => savedAppliances || []);
  const [showSavedToast, setShowSavedToast] = useState(false);

  const toggleAppliance = (key) => {
    setSelected(prev => 
      prev.includes(key) 
        ? prev.filter(k => k !== key)
        : [...prev, key]
    );
  };

  const handleSave = () => {
    onSaveAppliances(selected);
    setShowSavedToast(true);
    setTimeout(() => {
      onBackToHome();
    }, 900);
  };

  const handlePurge = async () => {
    if (window.confirm(t.clearDataConfirm)) {
      try {
        await fetch('/api/privacy/delete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ session_id: 'household_user_session' })
        });
        localStorage.clear();
        alert(t.dataPurgedSuccess);
        window.location.reload();
      } catch (err) {
        console.error('Purge error:', err);
      }
    }
  };

  return (
    <div className="settings-screen-container">
      {/* Top Header / Back navigation */}
      <div className="settings-page-header">
        <button 
          onClick={onBackToHome}
          className="back-to-home-btn"
          aria-label={t.navHome}
        >
          <ArrowLeft size={18} />
          <span>{lang === 'te' ? 'హోమ్‌కి తిరిగి వెళ్లు' : 'Back to Home'}</span>
        </button>
        <h2 className="settings-page-title">{t.settingsHeading}</h2>
      </div>

      {showSavedToast && (
        <div className="saved-notice-banner">
          <CheckCircle2 size={20} />
          <span>{t.preferencesSavedNotice}</span>
        </div>
      )}

      {/* SECTION 1: MY HOME APPLIANCES (Prominent, Dedicated Section) */}
      <section className="appliance-settings-card" id="appliances-section">
        <div className="appliance-section-head">
          <div className="icon-badge-teal">
            <Sparkles size={24} />
          </div>
          <div>
            <h3 className="section-title-prominent">{t.myHomeAppliancesTitle}</h3>
            <p className="section-desc-friendly">{t.myHomeAppliancesDesc}</p>
          </div>
        </div>

        <div className="appliance-selection-status">
          <span className="selected-count-badge">
            {selected.length} {t.selectedCountText}
          </span>
          <span className="optional-note-text">
            {t.applianceOptionalHint}
          </span>
        </div>

        {/* 11 Appliance Selectable Cards Grid */}
        <div className="appliances-grid">
          {APPLIANCE_KEYS.map((key) => {
            const isSelected = selected.includes(key);
            const appInfo = t.appliances?.[key] || { name: key, icon: '⚡' };

            return (
              <div
                key={key}
                onClick={() => toggleAppliance(key)}
                className={`appliance-card ${isSelected ? 'selected' : ''}`}
                role="checkbox"
                aria-checked={isSelected}
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    toggleAppliance(key);
                  }
                }}
              >
                <div className="appliance-card-top">
                  <span className="appliance-icon">{appInfo.icon}</span>
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => {}} // handled by card click
                    className="appliance-checkbox"
                    tabIndex={-1}
                  />
                </div>
                <div className="appliance-card-name">
                  {appInfo.name}
                </div>
              </div>
            );
          })}
        </div>

        {/* Save Preferences Button */}
        <div className="save-preferences-row">
          <button
            onClick={handleSave}
            className="save-preferences-btn"
          >
            <Save size={18} />
            <span>{t.savePreferencesBtn}</span>
          </button>
        </div>
      </section>

      {/* SECTION 2: LANGUAGE & OTHER PREFERENCES */}
      <div className="settings-secondary-grid">
        {/* Language Selection Card */}
        <section className="settings-subcard">
          <div className="subcard-header">
            <Globe size={20} color="#0f766e" />
            <h4>{t.changeLang}</h4>
          </div>
          <p className="subcard-text">{t.activeLangText}</p>
          <div className="lang-switcher-pill" style={{ display: 'inline-flex', marginTop: '0.75rem' }}>
            <button
              onClick={() => onSelectLang('en')}
              className={`lang-btn-opt ${lang === 'en' ? 'active' : ''}`}
            >
              English
            </button>
            <span className="lang-divider">|</span>
            <button
              onClick={() => onSelectLang('te')}
              className={`lang-btn-opt ${lang === 'te' ? 'active' : ''}`}
            >
              తెలుగు
            </button>
          </div>
        </section>

        {/* Gruha Jyothi Scheme Guide */}
        <section className="settings-subcard">
          <div className="subcard-header">
            <HomeIcon size={20} color="#059669" />
            <h4>{t.gruhaGuideTitle}</h4>
          </div>
          <p className="subcard-text">
            {t.gruhaGuideText}
          </p>
        </section>

        {/* Privacy & DPDP Card */}
        <section className="settings-subcard">
          <div className="subcard-header">
            <Shield size={20} color="#2563eb" />
            <h4>{t.privacyHeading}</h4>
          </div>
          <p className="subcard-text" style={{ marginBottom: '1rem' }}>
            {t.privacyText}
          </p>
          <button
            onClick={handlePurge}
            className="delete-data-btn"
          >
            <Trash2 size={16} />
            <span>{t.clearDataBtn}</span>
          </button>
        </section>

        {/* Protected Developer / Admin Portal Link */}
        <section className="settings-subcard">
          <div className="subcard-header">
            <Lock size={18} color="#64748b" />
            <h4 style={{ color: '#475569' }}>Staff & Developer Access</h4>
          </div>
          <p className="subcard-text" style={{ marginBottom: '0.75rem' }}>
            Protected administration portal for technical verification (AT-01 to AT-18), OCR confidence audit, and tariff engine diagnostics.
          </p>
          <button
            onClick={onOpenAdmin}
            className="admin-access-btn"
          >
            <Lock size={14} />
            <span>Open Admin Console</span>
          </button>
        </section>
      </div>
    </div>
  );
}
