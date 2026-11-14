import React from 'react';
import { Home, FileCheck2, AlertTriangle, ShieldCheck } from 'lucide-react';

export function GruhaJyothiTab({ lang, t }) {
  return (
    <div>
      <div className="card-box">
        <div className="card-title-row">
          <h2 className="card-heading">
            <Home size={24} color="#059669" />
            <span>{t.gjTitle}</span>
          </h2>
          <span className="badge-chip badge-verified">
            <ShieldCheck size={14} /> G.O.Ms.No.4 Verified
          </span>
        </div>

        {/* Source Box */}
        <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px', padding: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
          <FileCheck2 size={24} color="#15803d" style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong style={{ fontSize: '0.92rem', color: '#166534' }}>
              {lang === 'te' ? 'అధికారిక జీవో మరియు డిస్కం ఉత్తర్వులు:' : 'Official Regulatory Government Orders:'}
            </strong>
            <p style={{ fontSize: '0.85rem', color: '#15803d', marginTop: '3px' }}>
              {t.gjSourceRef}
            </p>
          </div>
        </div>

        {/* Policy Details */}
        <div style={{ lineHeight: 1.7, fontSize: '0.95rem', color: '#1e293b' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#1e3a8a', marginBottom: '0.75rem' }}>
            {lang === 'te' ? 'ముఖ్య నిబంధనలు & మార్గదర్శకాలు:' : 'Core Scheme Guidelines:'}
          </h3>

          <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.5rem' }}>
            <li>
              <strong>{lang === 'te' ? '200 యూనిట్ల వరకు ఉచితం:' : 'Up to 200 Units Free:'} </strong>
              <span>{t.gjRule1}</span>
            </li>
            <li>
              <strong>{lang === 'te' ? '200 యూనిట్లు దాటిన సందర్భంలో:' : 'If Consumption Exceeds 200 Units:'} </strong>
              <span>{t.gjRule2}</span>
            </li>
            <li>
              <strong>{lang === 'te' ? 'ఒకే కుటుంబానికి ఒకే కనెక్షన్:' : 'Single Domestic Meter Limit:'} </strong>
              <span>{lang === 'te' ? 'ప్రజాపాలన దరఖాస్తు మరియు ఆధార్ అనుసంధానమైన ఏకైక గృహ విద్యుత్ కనెక్షన్‌కు మాత్రమే ఈ సబ్సిడీ వర్తిస్తుంది.' : 'Subsidized benefits apply strictly to a single domestic Praja Palana / Aadhaar-linked service connection.'}</span>
            </li>
          </ul>

          {/* Strict Disclaimer (BR-06, BR-07) */}
          <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '8px', padding: '1rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
            <AlertTriangle size={22} color="#b45309" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <strong style={{ fontSize: '0.9rem', color: '#92400e' }}>
                {lang === 'te' ? 'అధికారిక అర్హత గమనిక (BR-06, BR-07):' : 'Official Eligibility Disclaimer (BR-06, BR-07):'}
              </strong>
              <p style={{ fontSize: '0.85rem', color: '#78350f', marginTop: '3px', lineHeight: 1.5 }}>
                {t.gjDisclaimer}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
