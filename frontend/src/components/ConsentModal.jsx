import React from 'react';
import { ShieldCheck, Lock, Trash2, CheckCircle2 } from 'lucide-react';

export function ConsentModal({ lang, t, onAccept, onDecline }) {
  const [storeHistory, setStoreHistory] = React.useState(true);

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(15, 23, 42, 0.75)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 100, padding: '1rem', backdropFilter: 'blur(4px)'
    }}>
      <div style={{
        background: '#ffffff', borderRadius: '16px', maxWidth: '580px', width: '100%',
        padding: '2rem', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.2)', maxHeight: '90vh', overflowY: 'auto'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ background: '#eff6ff', padding: '10px', borderRadius: '50%', color: '#1d4ed8' }}>
            <ShieldCheck size={28} />
          </div>
          <div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1e3a8a' }}>
              {lang === 'te' ? 'గోప్యతా సమ్మతి & సమాచార భద్రత' : 'Privacy Consent & DPDP Notice'}
            </h2>
            <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 600 }}>DPDP Act 2023 Compliant</span>
          </div>
        </div>

        <p style={{ fontSize: '0.9rem', color: '#334155', lineHeight: 1.6, marginBottom: '1.25rem' }}>
          {lang === 'te'
            ? 'తెలంగాణ విద్యుత్ బిల్లు సహాయకుడు (TEBA) మీ వ్యక్తిగత సమాచార రక్షణకు అత్యంత ప్రాధాన్యతనిస్తుంది. మీ అనుమతి లేకుండా ఎటువంటి డేటా నిల్వ చేయబడదు.'
            : 'Telangana Electricity Bill Assistant (TEBA) protects your personal data in strict compliance with India\'s DPDP Act. No data is stored without explicit consent.'}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.25rem' }}>
          <div style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: '8px', borderLeft: '4px solid #2563eb' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.88rem', color: '#1e3a8a' }}>
              <Lock size={16} /> 1. {lang === 'te' ? 'వ్యక్తిగత వివరాల గోప్యత (PII Masking)' : 'PII Redaction'}
            </div>
            <p style={{ fontSize: '0.82rem', color: '#475569', marginTop: '3px' }}>
              {lang === 'te'
                ? 'మీ పేరు, చిరునామా, ఫోన్ నంబర్లు మాస్క్ చేయబడతాయి. బాహ్య ఆర్టిఫిషియల్ ఇంటెలిజెన్స్ (LLM) కి ఎట్టి పరిస్థితుల్లోనూ పంపబడవు.'
                : 'Names, addresses, and phone numbers are masked. Never dispatched to external AI models.'}
            </p>
          </div>

          <div style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: '8px', borderLeft: '4px solid #10b981' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.88rem', color: '#065f46' }}>
              <CheckCircle2 size={16} /> 2. {lang === 'te' ? 'లక్ష్యం & కనిష్టత (Data Minimisation)' : 'Purpose Limitation'}
            </div>
            <p style={{ fontSize: '0.82rem', color: '#475569', marginTop: '3px' }}>
              {lang === 'te'
                ? 'బిల్లు ఛార్జీలను వివరించడానికి మరియు గణితాన్ని ధ్రువీకరించడానికి మాత్రమే విశ్లేషణ ఉపయోగపడుతుంది.'
                : 'Bill information is analyzed strictly to explain charges and verify deterministic tariff arithmetic.'}
            </p>
          </div>

          <div style={{ background: '#f8fafc', padding: '0.85rem', borderRadius: '8px', borderLeft: '4px solid #d97706' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, fontSize: '0.88rem', color: '#92400e' }}>
              <Trash2 size={16} /> 3. {lang === 'te' ? 'తొలగింపు నియంత్రణ (Erasure Rights)' : 'Right to Erasure'}
            </div>
            <p style={{ fontSize: '0.82rem', color: '#475569', marginTop: '3px' }}>
              {lang === 'te'
                ? 'ఖాతా లేకుండా సింగిల్-సెషన్ మోడ్‌లో ఉపయోగించవచ్చు. ఎప్పుడైనా మీ డేటాను 1-క్లిక్‌తో శాశ్వతంగా తొలగించవచ్చు.'
                : 'Use in single-session mode without an account. Permanently purge your stored data anytime with 1 click.'}
            </p>
          </div>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', cursor: 'pointer', marginBottom: '1.5rem', color: '#1e293b' }}>
          <input
            type="checkbox"
            checked={storeHistory}
            onChange={(e) => setStoreHistory(e.target.checked)}
            style={{ width: '16px', height: '16px', accentColor: '#1d4ed8' }}
          />
          <span>{lang === 'te' ? 'బిల్లుల పోలిక (Trace it) కోసం సెషన్ హిస్టరీని అనుమతించు' : 'Consent to retain session history for bill comparison (Trace It)'}</span>
        </label>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button
            onClick={() => onAccept(storeHistory)}
            className="btn-act btn-primary"
            style={{ width: '100%', padding: '0.85rem' }}
          >
            {lang === 'te' ? 'అంగీకరిస్తున్నాను & కొనసాగించు (Accept & Continue)' : 'Accept & Continue'}
          </button>
        </div>
      </div>
    </div>
  );
}
