import React from 'react';
import { Globe } from 'lucide-react';

export function Header({ lang, onToggleLang, t }) {
  return (
    <header className="app-header">
      <div className="header-container">
        <div className="brand-section">
          <div className="brand-badge-icon">⚡</div>
          <div>
            <h1 className="brand-title">{t.appTitle}</h1>
            <p className="brand-sub">{t.appSubtitle}</p>
          </div>
        </div>

        <div className="header-actions">
          <span style={{ fontSize: '0.78rem', background: 'rgba(255,255,255,0.2)', padding: '4px 10px', borderRadius: '12px' }}>
            {t.verifiedTariff}
          </span>
          <button onClick={onToggleLang} className="lang-btn">
            <Globe size={18} />
            <span>{t.langSwitch}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
