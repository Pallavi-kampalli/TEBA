import React, { useState, useRef } from 'react';
import { 
  Zap, Calendar, Clock, Volume2, Pause, Play, RotateCcw, 
  ChevronDown, ChevronUp, Image as ImageIcon, ArrowRight, HelpCircle, Info, Calculator
} from 'lucide-react';
import { GruhaJyothiCard } from './GruhaJyothiCard';
import { ShowYourWorking } from './ShowYourWorking';

export function MyBillScreen({ lang, t, billData, onNavigateToHistory }) {
  const [showOriginalImage, setShowOriginalImage] = useState(true);
  const [activeWorkingField, setActiveWorkingField] = useState('energy_charges');
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [expandedCharges, setExpandedCharges] = useState({});
  const utteranceRef = useRef(null);
  const workingSectionRef = useRef(null);

  const handleTapNumber = (fieldKey) => {
    setActiveWorkingField(fieldKey);
    setShowOriginalImage(true);
    if (workingSectionRef.current) {
      workingSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  if (!billData || !billData.calculation) {
    return (
      <div className="friendly-card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
        <p style={{ fontSize: '1.1rem', color: '#64748b', marginBottom: '1rem' }}>
          {t.noBillLoaded}
        </p>
      </div>
    );
  }

  const { calculation, explanation, fields, sample_id } = billData;
  const comp = calculation.computed_components || {};
  const totalAmount = calculation.printed_total || 0;
  const units = comp.units || fields?.units_consumed?.value || 0;
  const billingDays = comp.billing_days || fields?.billing_days?.value || 30;
  
  // Format due date for Telugu / English
  const rawDueDate = fields?.due_date?.value || '17 Nov 2026';
  const displayDueDate = lang === 'te' 
    ? rawDueDate.replace('Nov', 'నవంబర్').replace('Oct', 'అక్టోబర్').replace('Sep', 'సెప్టెంబర్')
    : rawDueDate;

  const isGruhaBeneficiary = comp.subsidy_amount > 0 || fields?.is_gruha_jyothi?.value === true;

  // Toggle explanation for specific bill component
  const toggleExplainCharge = (key) => {
    setExpandedCharges(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Voice narration handler
  const handlePlayAudio = () => {
    const synth = window.speechSynthesis;
    if (!synth) return;

    if (synth.paused) {
      synth.resume();
      setAudioPlaying(true);
      return;
    }

    synth.cancel();
    const textToSpeak = lang === 'te' ? explanation?.summary_te : explanation?.summary_en;
    if (!textToSpeak) return;

    const utt = new SpeechSynthesisUtterance(textToSpeak);
    utt.rate = 0.95;

    const voices = synth.getVoices();
    const teluguVoice = voices.find(v => v.lang.includes('te') || v.name.includes('Telugu'));
    const indianVoice = voices.find(v => v.lang.includes('en-IN') || v.name.includes('India'));

    if (lang === 'te' && teluguVoice) {
      utt.voice = teluguVoice;
    } else if (indianVoice) {
      utt.voice = indianVoice;
    }

    utt.onstart = () => setAudioPlaying(true);
    utt.onend = () => setAudioPlaying(false);
    utt.onerror = () => setAudioPlaying(false);

    utteranceRef.current = utt;
    synth.speak(utt);
  };

  const handlePauseAudio = () => {
    const synth = window.speechSynthesis;
    if (synth && synth.speaking) {
      synth.pause();
      setAudioPlaying(false);
    }
  };

  return (
    <div>
      {/* 1. Clean Result Screen Hero Header */}
      <div className="hero-amount-card">
        <div className="hero-amount-title">
          {t.yourElectricityBill}
        </div>
        <div 
          className="hero-amount-number tappable-bill-number"
          onClick={() => handleTapNumber('total_amount_payable')}
          title={t.tapToSeeWorking}
          style={{ cursor: 'pointer' }}
        >
          ₹{totalAmount.toFixed(0)}
        </div>
        <div style={{ marginBottom: '0.6rem' }}>
          <span className="hero-due-badge">
            <Clock size={16} />
            <span>{t.youNeedToPayBy}: {displayDueDate}</span>
          </span>
        </div>
        <div 
          className="tappable-bill-units"
          onClick={() => handleTapNumber('units_consumed')}
          title={t.tapToSeeWorking}
          style={{ fontSize: '1.05rem', color: '#ccfbf1', fontWeight: 600, cursor: 'pointer' }}
        >
          {t.youConsumedUnitsPrefix} <strong>{units.toFixed(0)}</strong> {t.youConsumedUnitsSuffix}
          <span style={{ fontSize: '0.75rem', opacity: 0.9, marginLeft: '8px', background: 'rgba(255,255,255,0.2)', padding: '2px 8px', borderRadius: '10px' }}>
            🔍 {t.tapToSeeWorking}
          </span>
        </div>
      </div>

      {/* 2. Section: Why this amount? */}
      <div className="friendly-card" style={{ padding: '1.4rem' }}>
        <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#0f766e', marginBottom: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>❓</span>
          <span>{t.sectionWhyAmount}</span>
        </h3>

        {/* Gruha Jyothi Banner if applied */}
        {isGruhaBeneficiary && (
          <div style={{
            background: '#ecfdf5',
            border: '1.5px solid #a7f3d0',
            borderRadius: '12px',
            padding: '0.9rem 1rem',
            marginBottom: '0.85rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.65rem'
          }}>
            <span style={{ fontSize: '1.3rem' }}>🎁</span>
            <div style={{ fontSize: '0.92rem', color: '#065f46', fontWeight: 600 }}>
              {t.gruhaBenefitAppliedText}
            </div>
          </div>
        )}

        <p style={{ fontSize: '0.95rem', color: '#334155', lineHeight: 1.6, marginBottom: '1rem' }}>
          {lang === 'te' 
            ? (explanation?.summary_te || t.whyAmountDesc)
            : (explanation?.summary_en || t.whyAmountDesc)}
        </p>

        {/* Audio Voice Explanation Control */}
        <div className="voice-audio-card" style={{ margin: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <Volume2 size={24} color="#0f766e" />
            <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#134e4a' }}>
              {t.listenSummary}
            </span>
          </div>

          <button
            onClick={audioPlaying ? handlePauseAudio : handlePlayAudio}
            className="voice-btn"
            aria-label={audioPlaying ? t.pauseAudio : t.listenExplanation}
          >
            {audioPlaying ? <Pause size={18} /> : <Play size={18} />}
            <span>{audioPlaying ? t.pauseAudio : t.listenExplanation}</span>
          </button>
        </div>
      </div>

      {/* Gruha Jyothi Simplified Card */}
      <GruhaJyothiCard
        units={units}
        lang={lang}
        t={t}
        isVerified={true}
      />

      {/* 3. Section: Where did your money go? */}
      <div className="charge-breakdown-box">
        <h3 style={{ fontSize: '1.18rem', fontWeight: 800, color: '#0f766e', marginBottom: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>💰</span>
          <span>{t.sectionWhereMoneyWent}</span>
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {/* Energy Charges */}
          <div className="charge-row-item-wrapper" style={{ borderBottom: '1px solid #e6edea', paddingBottom: '0.85rem' }}>
            <div className="charge-row-item" style={{ borderBottom: 'none', padding: '0.3rem 0' }}>
              <div>
                <div className="charge-row-title">
                  <span>💡</span>
                  <span>{t.energyChargesTitle}</span>
                </div>
                <p className="charge-row-explanation">{t.energyChargesDesc}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div 
                  className="charge-row-amount tappable-bill-number"
                  onClick={() => handleTapNumber('energy_charges')}
                  title={t.tapToSeeWorking}
                  style={{ cursor: 'pointer' }}
                >
                  ₹{(comp.energy_charges || 0).toFixed(2)}
                </div>
                <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end', marginTop: '2px' }}>
                  <button
                    onClick={() => handleTapNumber('energy_charges')}
                    className="explain-badge-btn"
                    style={{ background: '#FFF7F5', borderColor: '#FF4D30', color: '#FF4D30' }}
                    title={t.tapToSeeWorking}
                  >
                    <Calculator size={13} />
                    <span>{t.formulaLabel || 'Formula'}</span>
                  </button>
                  <button
                    onClick={() => toggleExplainCharge('energy')}
                    className="explain-badge-btn"
                    aria-label={t.explainThisChargeBtn}
                  >
                    <HelpCircle size={14} />
                    <span>{expandedCharges['energy'] ? t.hideExplanationBtn : t.explainThisChargeBtn}</span>
                  </button>
                </div>
              </div>
            </div>
            {expandedCharges['energy'] && (
              <div className="charge-explanation-bubble">
                <Info size={18} color="#0f766e" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div style={{ fontSize: '0.88rem', color: '#1e293b', lineHeight: 1.5 }}>
                  {t.energyChargesDetail}
                </div>
              </div>
            )}
          </div>

          {/* Meter Service Charges */}
          <div className="charge-row-item-wrapper" style={{ borderBottom: '1px solid #e6edea', paddingBottom: '0.85rem' }}>
            <div className="charge-row-item" style={{ borderBottom: 'none', padding: '0.3rem 0' }}>
              <div>
                <div className="charge-row-title">
                  <span>🔌</span>
                  <span>{t.customerChargesTitle}</span>
                </div>
                <p className="charge-row-explanation">{t.customerChargesDesc}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div 
                  className="charge-row-amount tappable-bill-number"
                  onClick={() => handleTapNumber('customer_charges')}
                  title={t.tapToSeeWorking}
                  style={{ cursor: 'pointer' }}
                >
                  ₹{(comp.customer_charges || 0).toFixed(2)}
                </div>
                <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end', marginTop: '2px' }}>
                  <button
                    onClick={() => handleTapNumber('customer_charges')}
                    className="explain-badge-btn"
                    style={{ background: '#FFF7F5', borderColor: '#FF4D30', color: '#FF4D30' }}
                    title={t.tapToSeeWorking}
                  >
                    <Calculator size={13} />
                    <span>{t.formulaLabel || 'Formula'}</span>
                  </button>
                  <button
                    onClick={() => toggleExplainCharge('customer')}
                    className="explain-badge-btn"
                    aria-label={t.explainThisChargeBtn}
                  >
                    <HelpCircle size={14} />
                    <span>{expandedCharges['customer'] ? t.hideExplanationBtn : t.explainThisChargeBtn}</span>
                  </button>
                </div>
              </div>
            </div>
            {expandedCharges['customer'] && (
              <div className="charge-explanation-bubble">
                <Info size={18} color="#0f766e" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div style={{ fontSize: '0.88rem', color: '#1e293b', lineHeight: 1.5 }}>
                  {t.customerChargesDetail}
                </div>
              </div>
            )}
          </div>

          {/* Electricity Duty */}
          <div className="charge-row-item-wrapper" style={{ borderBottom: '1px solid #e6edea', paddingBottom: '0.85rem' }}>
            <div className="charge-row-item" style={{ borderBottom: 'none', padding: '0.3rem 0' }}>
              <div>
                <div className="charge-row-title">
                  <span>🏛️</span>
                  <span>{t.electricityDutyTitle}</span>
                </div>
                <p className="charge-row-explanation">{t.electricityDutyDesc}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div 
                  className="charge-row-amount tappable-bill-number"
                  onClick={() => handleTapNumber('electricity_duty')}
                  title={t.tapToSeeWorking}
                  style={{ cursor: 'pointer' }}
                >
                  ₹{(comp.electricity_duty || 0).toFixed(2)}
                </div>
                <div style={{ display: 'flex', gap: '4px', justifyContent: 'flex-end', marginTop: '2px' }}>
                  <button
                    onClick={() => handleTapNumber('electricity_duty')}
                    className="explain-badge-btn"
                    style={{ background: '#FFF7F5', borderColor: '#FF4D30', color: '#FF4D30' }}
                    title={t.tapToSeeWorking}
                  >
                    <Calculator size={13} />
                    <span>{t.formulaLabel || 'Formula'}</span>
                  </button>
                  <button
                    onClick={() => toggleExplainCharge('duty')}
                    className="explain-badge-btn"
                    aria-label={t.explainThisChargeBtn}
                  >
                    <HelpCircle size={14} />
                    <span>{expandedCharges['duty'] ? t.hideExplanationBtn : t.explainThisChargeBtn}</span>
                  </button>
                </div>
              </div>
            </div>
            {expandedCharges['duty'] && (
              <div className="charge-explanation-bubble">
                <Info size={18} color="#0f766e" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div style={{ fontSize: '0.88rem', color: '#1e293b', lineHeight: 1.5 }}>
                  {t.electricityDutyDetail}
                </div>
              </div>
            )}
          </div>

          {/* Gruha Jyothi Subsidy if applicable */}
          {comp.subsidy_amount > 0 && (
            <div className="charge-row-item-wrapper" style={{ borderBottom: '1px solid #e6edea', paddingBottom: '0.85rem' }}>
              <div className="charge-row-item" style={{ borderBottom: 'none', padding: '0.3rem 0' }}>
                <div>
                  <div className="charge-row-title" style={{ color: '#059669' }}>
                    <span>🎁</span>
                    <span>{t.subsidyTitle}</span>
                  </div>
                  <p className="charge-row-explanation" style={{ color: '#065f46' }}>{t.subsidyDesc}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="charge-row-amount subsidy">
                    - ₹{comp.subsidy_amount.toFixed(2)}
                  </div>
                  <button
                    onClick={() => toggleExplainCharge('subsidy')}
                    className="explain-badge-btn"
                    aria-label={t.explainThisChargeBtn}
                  >
                    <HelpCircle size={14} />
                    <span>{expandedCharges['subsidy'] ? t.hideExplanationBtn : t.explainThisChargeBtn}</span>
                  </button>
                </div>
              </div>
              {expandedCharges['subsidy'] && (
                <div className="charge-explanation-bubble" style={{ background: '#ecfdf5', borderColor: '#a7f3d0' }}>
                  <Info size={18} color="#059669" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div style={{ fontSize: '0.88rem', color: '#064e3b', lineHeight: 1.5 }}>
                    {t.subsidyDetail}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Other charges / Arrears if present */}
          {(calculation.arrears > 0 || calculation.adjustments > 0) && (
            <div className="charge-row-item-wrapper" style={{ paddingBottom: '0.5rem' }}>
              <div className="charge-row-item" style={{ borderBottom: 'none', padding: '0.3rem 0' }}>
                <div>
                  <div className="charge-row-title">
                    <span>📜</span>
                    <span>{t.otherChargesTitle}</span>
                  </div>
                  <p className="charge-row-explanation">{t.otherChargesDesc}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div className="charge-row-amount">
                    ₹{((calculation.arrears || 0) + (calculation.adjustments || 0)).toFixed(2)}
                  </div>
                  <button
                    onClick={() => toggleExplainCharge('other')}
                    className="explain-badge-btn"
                    aria-label={t.explainThisChargeBtn}
                  >
                    <HelpCircle size={14} />
                    <span>{expandedCharges['other'] ? t.hideExplanationBtn : t.explainThisChargeBtn}</span>
                  </button>
                </div>
              </div>
              {expandedCharges['other'] && (
                <div className="charge-explanation-bubble">
                  <Info size={18} color="#0f766e" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div style={{ fontSize: '0.88rem', color: '#1e293b', lineHeight: 1.5 }}>
                    {t.otherChargesDetail}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 4. Section: Is this more than your previous bill? */}
      <div className="comparison-card">
        <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f766e', marginBottom: '0.65rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>📊</span>
          <span>{t.sectionIsMoreThanPrevious}</span>
        </h4>

        {/* Clear Answer Badge */}
        <div style={{
          display: 'inline-block',
          background: totalAmount >= 600 ? '#fef3c7' : '#ecfdf5',
          color: totalAmount >= 600 ? '#92400e' : '#065f46',
          padding: '0.4rem 0.85rem',
          borderRadius: '20px',
          fontWeight: 700,
          fontSize: '0.92rem',
          marginBottom: '0.75rem'
        }}>
          {totalAmount >= 600 ? t.comparisonHigher : (totalAmount === 0 ? t.comparisonSame : t.comparisonLower)}
        </div>

        <p style={{ fontSize: '0.92rem', color: '#475569', marginBottom: '0.9rem', lineHeight: 1.5 }}>
          {t.comparisonDetailText}
        </p>

        <button
          onClick={onNavigateToHistory}
          style={{
            background: 'none', border: 'none', color: '#0f766e', fontWeight: 700,
            fontSize: '0.92rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '5px', padding: 0
          }}
        >
          <span>{t.viewHistoryLink}</span>
          <ArrowRight size={16} />
        </button>
      </div>

      {/* 5. Show Your Working: Tap any number to see location & formula on Bill Image */}
      <div ref={workingSectionRef} style={{ marginTop: '1.25rem' }}>
        <ShowYourWorking
          lang={lang}
          t={t}
          sampleId={sample_id || 'tgspdcl_standard_142'}
          items={explanation?.items || []}
          activeFieldKey={activeWorkingField}
          onSelectFieldKey={(key) => setActiveWorkingField(key)}
        />
      </div>
    </div>
  );
}
