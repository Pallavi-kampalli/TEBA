import React from 'react';
import { Settings } from 'lucide-react';

export function Header({ lang, onSelectLang, onOpenSettings, t }) {
  return (
    <header className="simple-header">
      <div className="header-inner">
        <div className="brand-badge">
          <div className="brand-icon-circle">⚡</div>
          <div>
            <h1 className="brand-name">{t.appName}</h1>
            <p className="brand-sub">{t.appSubtitle}</p>
          </div>
        </div>

        <div className="header-right-tools">
          {/* Requirement 2: Clearly visible language switcher English | తెలుగు */}
          <div className="lang-switcher-pill" role="group" aria-label="Language selection">
            <button
              onClick={() => onSelectLang('en')}
              className={`lang-btn-opt ${lang === 'en' ? 'active' : ''}`}
              title="Switch to English"
            >
              English
            </button>
            <span className="lang-divider">|</span>
            <button
              onClick={() => onSelectLang('te')}
              className={`lang-btn-opt ${lang === 'te' ? 'active' : ''}`}
              title="తెలుగులోకి మార్చండి"
            >
              తెలుగు
            </button>
          </div>
          
          <button
            onClick={onOpenSettings}
            className="header-btn"
            title={t.settingsTitle}
            aria-label={t.settingsTitle}
          >
            <Settings size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}
