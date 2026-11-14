import React from 'react';
import { Home, AlertCircle, Info, ShieldAlert, CheckCircle2 } from 'lucide-react';

export function GruhaJyothiCard({ 
  units = 142, 
  lang = 'te', 
  t, 
  isVerified = true 
}) {
  const threshold = 200;
  const recordedUnits = Number(units) || 0;
  const isBelowThreshold = recordedUnits <= threshold;
  
  // Visual percentage for progress gauge (max visual cap 100%)
  const gaugePercent = Math.min(100, Math.max(0, Math.round((recordedUnits / threshold) * 100)));

  return (
    <div className="friendly-card" style={{ padding: '1.4rem', border: '1.5px solid #d6e2de' }}>
      {/* 1. Simple Card Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
        <div style={{ 
          width: '38px', height: '38px', borderRadius: '50%', background: '#ecfdf5', 
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#059669', flexShrink: 0 
        }}>
          <Home size={22} />
        </div>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f766e', lineHeight: 1.2 }}>
            {t.gjCardTitle}
          </h3>
        </div>
      </div>

      <p style={{ fontSize: '0.95rem', fontWeight: 600, color: '#334155', marginBottom: '1.15rem' }}>
        {t.gjCardSubtitle}
      </p>

      {/* Case A: If official rules are unavailable or outdated, display clear message instead of guessing */}
      {!isVerified ? (
        <div style={{
          background: '#fffbeb', border: '1.5px solid #fde68a', borderRadius: '10px',
          padding: '1rem', display: 'flex', alignItems: 'flex-start', gap: '0.65rem'
        }}>
          <AlertCircle size={20} color="#b45309" style={{ flexShrink: 0, marginTop: '2px' }} />
          <p style={{ fontSize: '0.88rem', color: '#78350f', lineHeight: 1.5 }}>
            {t.gjRulesUnavailable}
          </p>
        </div>
      ) : (
        /* Case B: Verified Official Information */
        <div>
          {/* Threshold Information */}
          <p style={{ fontSize: '0.9rem', color: '#4b635c', lineHeight: 1.5, marginBottom: '1rem' }}>
            {t.gjThresholdInfo}
          </p>

          {/* Consumer's Recorded Consumption */}
          <div style={{
            background: isBelowThreshold ? '#f0fdf4' : '#fffbeb',
            border: isBelowThreshold ? '1px solid #bbf7d0' : '1px solid #fde68a',
            borderRadius: '10px',
            padding: '0.85rem 1rem',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.5rem'
          }}>
            <div style={{ fontSize: '0.95rem', color: '#1e293b' }}>
              <span>{t.gjYouUsedPrefix} </span>
              <strong style={{ fontSize: '1.15rem', color: isBelowThreshold ? '#059669' : '#d97706' }}>
                {recordedUnits.toFixed(0)}
              </strong>
              <span> {t.gjYouUsedSuffix}</span>
            </div>

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '0.3rem 0.75rem',
              borderRadius: '20px',
              background: isBelowThreshold ? '#dcfce7' : '#fef3c7',
              color: isBelowThreshold ? '#166534' : '#92400e',
              fontSize: '0.85rem',
              fontWeight: 700
            }}>
              {isBelowThreshold ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
              <span>{isBelowThreshold ? t.gjUsageBelow : t.gjUsageAbove}</span>
            </div>
          </div>

          {/* Simple Visual Indicator showing consumption against 200 units */}
          <div style={{ marginBottom: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: '#64748b', marginBottom: '0.35rem', fontWeight: 600 }}>
              <span>{t.gjVisualMin}</span>
              <span style={{ color: '#0f766e', fontWeight: 700 }}>{t.gjVisualMax}</span>
            </div>

            {/* Gauge Track */}
            <div style={{
              width: '100%',
              height: '14px',
              background: '#e2e8f0',
              borderRadius: '7px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                width: `${gaugePercent}%`,
                height: '100%',
                background: isBelowThreshold ? 'linear-gradient(90deg, #10b981 0%, #059669 100%)' : 'linear-gradient(90deg, #f59e0b 0%, #d97706 100%)',
                borderRadius: '7px',
                transition: 'width 0.4s ease-in-out'
              }} />
            </div>

            <div style={{ textAlign: 'right', marginTop: '0.3rem', fontSize: '0.8rem', color: '#64748b' }}>
              <span>{gaugePercent}% of monthly threshold</span>
            </div>
          </div>

          {/* Clear Explanation of what the threshold means */}
          <div style={{ marginBottom: '1.15rem' }}>
            <p style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.5 }}>
              {isBelowThreshold ? t.gjUsageBelowMeaning : t.gjUsageAboveMeaning}
            </p>
          </div>

          {/* Official Scheme Conditions */}
          <div style={{
            background: '#f8fafc',
            border: '1px solid #e2e8f0',
            borderRadius: '10px',
            padding: '0.85rem 1rem',
            marginBottom: '1rem'
          }}>
            <strong style={{ fontSize: '0.88rem', color: '#1e293b', display: 'block', marginBottom: '0.4rem' }}>
              {t.gjConditionsTitle}
            </strong>
            <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.84rem', color: '#475569', lineHeight: 1.5 }}>
              <li style={{ marginBottom: '0.3rem' }}>{t.gjCondition1}</li>
              <li>{t.gjCondition2}</li>
            </ul>
          </div>

          {/* Mandatory Strict Disclaimer: Cannot confirm eligibility using consumption alone */}
          <div style={{
            background: '#fffbeb',
            border: '1.5px solid #fde68a',
            borderRadius: '10px',
            padding: '0.9rem 1rem',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '0.65rem'
          }}>
            <ShieldAlert size={20} color="#b45309" style={{ flexShrink: 0, marginTop: '2px' }} />
            <p style={{ fontSize: '0.84rem', color: '#78350f', lineHeight: 1.5, margin: 0 }}>
              {t.gjDisclaimerNotice}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
