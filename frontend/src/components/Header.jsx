import React from 'react';

export function Header({ lang, onSelectLang, onOpenTests, onOpenPrivacy }) {
  const isTe = lang === 'te';

  return (
    <header className="app-header-bar">
      <div className="header-inner-container">
        <div className="brand-area" role="button" title="Home">
          <div className="brand-logo-circle">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
            </svg>
          </div>
          <div className="brand-titles">
            <h1 className="brand-main-title">
              {isTe ? 'తెలంగాణ విద్యుత్ బిల్లు సహాయకుడు' : 'Telangana Electricity Bill Assistant'}
            </h1>
            <p className="brand-sub-title">
              {isTe ? 'గృహ వినియోగదారుల విద్యుత్ బిల్లు వివరణ & విశ్లేషణ' : 'Household Electricity Billing Intelligence & Explanation'}
            </p>
          </div>
        </div>

        <div className="header-actions">
          {/* Segmented Language Switcher */}
          <div className="lang-toggle-wrap" role="group" aria-label="Language selection">
            <button
              className={`lang-toggle-btn ${isTe ? 'active' : ''}`}
              onClick={() => onSelectLang('te')}
              title="తెలుగులోకి మార్చండి"
            >
              తెలుగు
            </button>
            <span className="lang-sep">/</span>
            <button
              className={`lang-toggle-btn ${!isTe ? 'active' : ''}`}
              onClick={() => onSelectLang('en')}
              title="Switch to English"
            >
              English
            </button>
          </div>

          {/* Tests Modal Trigger */}
          <button
            className="pill-btn pill-btn-sand"
            onClick={onOpenTests}
            title="Acceptance Tests (AT-01 to AT-18)"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 2v7.31L4.69 18.5a2 2 0 0 0 1.7 3h11.22a2 2 0 0 0 1.7-3L14 9.31V2"></path>
              <line x1="8" y1="2" x2="16" y2="2"></line>
            </svg>
            <span>{isTe ? 'పరీక్షలు' : 'Tests'}</span>
          </button>

          {/* Data Privacy & Settings Trigger */}
          <button
            className="pill-btn pill-btn-icon"
            onClick={onOpenPrivacy}
            title="Data Privacy & Settings"
            aria-label="Privacy and Settings"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
