import React from 'react';
import { ShieldCheck, Lock, Trash2, History } from 'lucide-react';

export function PrivacyTab({ lang, t }) {
  const handlePurge = async () => {
    if (window.confirm(t.purgeConfirm)) {
      try {
        await fetch('/api/privacy/delete', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ session_id: 'active_browser_session' })
        });
        localStorage.clear();
        alert(lang === 'te' ? 'మీ డేటా విజయవంతంగా తొలగించబడింది.' : 'All session data has been permanently purged.');
        window.location.reload();
      } catch (err) {
        console.error('Purge error:', err);
      }
    }
  };

  return (
    <div>
      <div className="card-box">
        <div className="card-title-row">
          <h2 className="card-heading">
            <ShieldCheck size={24} color="#2563eb" />
            <span>{t.privacyTitle}</span>
          </h2>
          <span className="badge-chip badge-verified">DPDP Act 2023 Compliant</span>
        </div>

        <p style={{ fontSize: '0.92rem', color: '#475569', marginBottom: '1.5rem', lineHeight: 1.6 }}>
          {t.privacyDesc}
        </p>

        {/* Feature Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
          <div style={{ padding: '1.25rem', background: '#f8fafc', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: '#1e3a8a', marginBottom: '6px' }}>
              <Lock size={18} />
              <span>{lang === 'te' ? '🔐 PII మాస్కింగ్ (రక్షణ):' : '🔐 PII Masking:'}</span>
            </div>
            <p style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.5 }}>
              {lang === 'te'
                ? 'మీ పేరు, చిరునామా, ఫోన్ నంబర్లు నిల్వ చేయబడవు మరియు బాహ్య AI వ్యవస్థలకు చేరవు.'
                : 'Customer names, addresses, and phone numbers are redacted. Never transmitted to external LLMs.'}
            </p>
          </div>

          <div style={{ padding: '1.25rem', background: '#f8fafc', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: '#1e3a8a', marginBottom: '6px' }}>
              <History size={18} />
              <span>{lang === 'te' ? '📜 ఆడిట్ లాగ్ & వెర్షనింగ్:' : '📜 Versioned Audit Trail:'}</span>
            </div>
            <p style={{ fontSize: '0.82rem', color: '#64748b', lineHeight: 1.5 }}>
              {lang === 'te'
                ? 'ప్రతి గణన TGERC అధికారిక టారిఫ్ వెర్షన్ (TGERC-2024-V1) తో ఖచ్చితంగా సరిచూడబడుతుంది.'
                : 'Every calculation records the exact TGERC tariff configuration version used for full reproducibility.'}
            </p>
          </div>
        </div>

        {/* Permanent Data Erasure Section */}
        <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '1.25rem' }}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#991b1b', marginBottom: '0.5rem' }}>
            {lang === 'te' ? 'డేటా శాశ్వత తొలగింపు (Right to Erasure):' : 'Permanent Data Erasure (Right to Erasure):'}
          </h3>
          <p style={{ fontSize: '0.85rem', color: '#7f1d1d', marginBottom: '1rem', lineHeight: 1.5 }}>
            {lang === 'te'
              ? 'మీరు ఇప్పటివరకు సమర్పించిన బిల్లుల చిత్రాలు, సంగ్రహించిన విలువలు మరియు విశ్లేషణను సర్వర్ మరియు బ్రౌజర్ నుండి శాశ్వతంగా తుడిచివేయడానికి క్రింది బటన్ నొక్కండి.'
              : 'Permanently remove all your uploaded bill images, extracted values, and analysis history from server memory and local browser cache.'}
          </p>
          <button
            onClick={handlePurge}
            className="btn-act btn-danger"
          >
            <Trash2 size={16} />
            <span>{t.purgeBtn}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
