import React from 'react';
import { Globe, Home, Shield, Trash2, Lock } from 'lucide-react';

export function SettingsModal({ lang, t, isOpen, onClose, onSelectLang, onOpenAdmin }) {
  if (!isOpen) return null;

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
    <div className="simple-modal-backdrop" onClick={onClose}>
      <div className="simple-modal-content" onClick={(e) => e.stopPropagation()}>
        
        {/* Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid #e6edea', paddingBottom: '0.75rem' }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f766e' }}>
            {t.settingsHeading}
          </h3>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: '1.3rem', cursor: 'pointer', color: '#64748b' }}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* 1. Language Switcher (Segmented English | తెలుగు) */}
        <div style={{ background: '#f8faf9', padding: '1rem', borderRadius: '12px', border: '1.5px solid #d6e2de', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '0.98rem' }}>
              <Globe size={20} color="#0f766e" />
              <span>{t.changeLang}</span>
            </div>

            <div className="lang-switcher-pill">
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
          </div>
        </div>

        {/* 2. Gruha Jyothi Guide */}
        <div style={{ background: '#f8faf9', padding: '1rem', borderRadius: '12px', border: '1.5px solid #d6e2de', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '0.98rem', color: '#132a24', marginBottom: '6px' }}>
            <Home size={20} color="#059669" />
            <span>{t.gruhaGuideTitle}</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#4b635c', lineHeight: 1.5 }}>
            {t.gruhaGuideText}
          </p>
        </div>

        {/* 3. Privacy & Clear Data */}
        <div style={{ background: '#f8faf9', padding: '1rem', borderRadius: '12px', border: '1.5px solid #d6e2de', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '0.98rem', color: '#132a24', marginBottom: '6px' }}>
            <Shield size={20} color="#2563eb" />
            <span>{t.privacyHeading}</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: '#4b635c', lineHeight: 1.5, marginBottom: '0.85rem' }}>
            {t.privacyText}
          </p>

          <button
            onClick={handlePurge}
            style={{
              background: '#fef2f2', border: '1.5px solid #fecaca', color: '#b91c1c',
              padding: '0.5rem 0.9rem', borderRadius: '8px', fontWeight: 700, fontSize: '0.82rem',
              display: 'inline-flex', alignItems: 'center', gap: '6px', cursor: 'pointer'
            }}
          >
            <Trash2 size={16} />
            <span>{t.clearDataBtn}</span>
          </button>
        </div>

        {/* 4. Protected Administrator & Developer Portal Link */}
        <div style={{ borderTop: '1px solid #e6edea', paddingTop: '0.85rem', textAlign: 'center' }}>
          <button
            onClick={() => {
              onClose();
              if (onOpenAdmin) onOpenAdmin();
            }}
            style={{
              background: 'none', border: 'none', color: '#94a3b8', fontSize: '0.78rem',
              fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px'
            }}
          >
            <Lock size={12} />
            <span>{lang === 'te' ? 'సిస్టమ్ అడ్మినిస్ట్రేటర్ లాగిన్ (Staff)' : 'System Administrator Login (Staff)'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
