import React, { useState } from 'react';
import { ShieldCheck, Trash2, X, Check } from 'lucide-react';

export function PrivacyModal({ isOpen, onClose, lang }) {
  const isTe = lang === 'te';
  const [purged, setPurged] = useState(false);

  if (!isOpen) return null;

  const handlePurge = async () => {
    try {
      await fetch('/api/privacy/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ session_id: 'default' })
      });
      localStorage.clear();
      setPurged(true);
      setTimeout(() => {
        window.location.reload();
      }, 1200);
    } catch (err) {
      console.error('Purge error:', err);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0, 0, 0, 0.75)',
      backdropFilter: 'blur(4px)',
      zIndex: 100,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem'
    }}>
      <div style={{
        background: '#F5EFEB',
        borderRadius: '24px',
        border: '2px solid #181816',
        maxWidth: '540px',
        width: '100%',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6)',
        overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          background: '#181816',
          color: '#F5EFEB',
          padding: '1rem 1.4rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck color="#2DD492" size={20} />
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800 }}>
              {isTe ? 'గోప్యత & సమాచార భద్రత (DPDP Act)' : 'Privacy & Data Protection (DPDP Act)'}
            </h3>
          </div>
          <button
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: '#D5C4A1', cursor: 'pointer', padding: '4px' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '1.25rem 1.4rem' }}>
          <div style={{ marginBottom: '1rem' }}>
            <strong style={{ display: 'block', fontSize: '0.92rem', color: '#181816', marginBottom: '3px' }}>
              {isTe ? '1. ప్రయోజనం (Purpose Limitation):' : '1. Purpose Limitation:'}
            </strong>
            <p style={{ fontSize: '0.84rem', color: '#666', margin: 0, lineHeight: 1.45 }}>
              {isTe 
                ? 'మీ విద్యుత్ బిల్లు ఛార్జీలను లెక్కించి, మీకు సులభంగా వివరించడానికి మాత్రమే ఈ వివరాలు విశ్లేషించబడతాయి.'
                : 'Your bill is analyzed strictly to calculate charges and provide clear household assistance.'}
            </p>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <strong style={{ display: 'block', fontSize: '0.92rem', color: '#181816', marginBottom: '3px' }}>
              {isTe ? '2. వ్యక్తిగత గోప్యత (Zero PII Sharing):' : '2. Zero PII Sharing:'}
            </strong>
            <p style={{ fontSize: '0.84rem', color: '#666', margin: 0, lineHeight: 1.45 }}>
              {isTe
                ? 'మీ పేరు, చిరునామా, ఫోన్ నంబర్లు ఎట్టి పరిస్థితుల్లోనూ బయటకు లేదా ఇతర సిస్టమ్‌లకు పంపబడవు.'
                : 'Your name, address, and mobile number are never transmitted to third-party or LLM systems.'}
            </p>
          </div>

          <div style={{ marginBottom: '1.25rem' }}>
            <strong style={{ display: 'block', fontSize: '0.92rem', color: '#181816', marginBottom: '3px' }}>
              {isTe ? '3. పూర్తి తొలగింపు (Right to Erasure):' : '3. Permanent Erasure:'}
            </strong>
            <p style={{ fontSize: '0.84rem', color: '#666', margin: 0, lineHeight: 1.45 }}>
              {isTe
                ? 'మీరు ఎప్పుడైనా మీ బిల్లు రికార్డులను శాశ్వతంగా తొలగించుకోవచ్చు.'
                : 'You can permanently purge all stored session records and history at any time.'}
            </p>
          </div>

          {purged ? (
            <div style={{ background: '#dcfce7', color: '#15803d', padding: '0.75rem', borderRadius: '10px', textAlign: 'center', fontWeight: 700, fontSize: '0.88rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
              <Check size={18} />
              <span>{isTe ? 'సమాచారం శాశ్వతంగా తొలగించబడింది!' : 'All session data purged successfully!'}</span>
            </div>
          ) : (
            <button
              onClick={handlePurge}
              style={{
                width: '100%',
                background: '#fee2e2',
                color: '#dc2626',
                border: '1.5px solid #fca5a5',
                borderRadius: '12px',
                padding: '0.75rem',
                fontWeight: 700,
                fontSize: '0.86rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <Trash2 size={16} />
              <span>{isTe ? 'నా డేటాను పూర్తిగా తొలగించండి' : 'Purge All My Data (Permanent Erasure)'}</span>
            </button>
          )}
        </div>

        {/* Footer */}
        <div style={{ background: '#ECE3DA', padding: '0.75rem 1.4rem', display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid #D5C4A1' }}>
          <button
            onClick={onClose}
            style={{
              background: '#181816',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '999px',
              padding: '0.45rem 1.25rem',
              fontWeight: 700,
              fontSize: '0.85rem',
              cursor: 'pointer'
            }}
          >
            {isTe ? 'మూసివేయి' : 'Close'}
          </button>
        </div>
      </div>
    </div>
  );
}
