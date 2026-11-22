import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, HelpCircle, ArrowRight, Eye, Calculator } from 'lucide-react';
import { ShowYourWorking } from './ShowYourWorking';

export function ExplainScreen({
  lang,
  t,
  billData,
  onNavigateToTrace,
  selectedSampleId
}) {
  const isTe = lang === 'te';
  const calculation = billData?.calculation || {};
  const fields = billData?.fields || {};
  const explanation = billData?.explanation || {};

  // Audio Speech Synthesis
  const [isPlaying, setIsPlaying] = useState(false);
  const [speechSpeed, setSpeechSpeed] = useState(0.95);
  const [liveTranscript, setLiveTranscript] = useState(
    isTe 
      ? 'నమస్కారం! మీ కరెంట్ బిల్లు వివరాలు సులభంగా అర్థం చేసుకుందాం. పైన ఉన్న "వినండి" బటన్ నొక్కండి.'
      : 'Hello! Let us understand your electricity bill simply. Click the "Listen" button above.'
  );

  // Show Your Working state
  const [showWorkingItem, setShowWorkingItem] = useState(null);
  const synthRef = useRef(window.speechSynthesis);

  // Extracted values with fallbacks
  const energyCharges = calculation?.energy_charges_total ?? fields?.energy_charges?.value ?? 558.0;
  const customerCharges = calculation?.customer_charges ?? fields?.customer_charges?.value ?? 50.0;
  const electricityDuty = calculation?.electricity_duty ?? fields?.electricity_duty?.value ?? 8.52;
  const subsidyAmount = calculation?.subsidy_amount ?? calculation?.gruha_jyothi_subsidy ?? 0;
  const grandTotal = calculation?.grand_computed_total ?? fields?.net_amount?.value ?? 640;
  const units = fields?.units?.value ?? fields?.units_consumed?.value ?? 142;
  const billingDays = fields?.billing_days?.value ?? 30;
  const dueDate = fields?.due_date?.value || '25/10/2026';
  const discom = fields?.discom?.value || 'TGSPDCL';

  // Build audio narration text
  const getNarrationText = () => {
    if (isTe) {
      return `నమస్కారం! మీ విద్యుత్ బిల్లు మొత్తం ${grandTotal} రూపాయలు. మీరు ${billingDays} రోజులలో ${units} యూనిట్లు వాడారు. కరెంట్ వాడిన ఖర్చు ${Math.round(energyCharges)} రూపాయలు, మీటర్ సర్వీస్ ఛార్జీ ${Math.round(customerCharges)} రూపాయలు, మరియు విద్యుత్ పన్ను ${Math.round(electricityDuty)} రూపాయలు. చెల్లించవలసిన చివరి తేదీ ${dueDate}.`;
    } else {
      return `Hello! Your total electricity bill is ${grandTotal} rupees. You consumed ${units} units over a period of ${billingDays} days. Energy charges are ${Math.round(energyCharges)} rupees, meter service charges are ${Math.round(customerCharges)} rupees, and electricity duty is ${Math.round(electricityDuty)} rupees. Please pay by ${dueDate}.`;
    }
  };

  const handleToggleAudio = () => {
    if (!synthRef.current) return;

    if (isPlaying) {
      synthRef.current.cancel();
      setIsPlaying(false);
      return;
    }

    synthRef.current.cancel();
    const text = getNarrationText();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = isTe ? 'te-IN' : 'en-IN';
    utterance.rate = speechSpeed;

    utterance.onstart = () => {
      setIsPlaying(true);
      setLiveTranscript(text);
    };

    utterance.onend = () => {
      setIsPlaying(false);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
    };

    synthRef.current.speak(utterance);
  };

  useEffect(() => {
    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  return (
    <section className="phone-screen-card active-card" id="screen2">
      <div className="screen-card-inner">
        {/* CARD HEADER */}
        <div className="explain-top-title-area" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
          <h2 className="serif-card-title">
            {isTe ? 'మీ బిల్లు' : 'My Bill'}
          </h2>
          <span className="card-discom-badge" style={{ background: '#181816', color: '#F5EFEB', padding: '0.25rem 0.75rem', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 700 }}>
            {discom}
          </span>
        </div>

        <p className="bill-meta-subline" style={{ fontSize: '0.92rem', color: 'var(--taupe-grey)', marginBottom: '1.25rem' }}>
          {units} {isTe ? 'యూనిట్లు' : 'Units'} • {billingDays} {isTe ? 'రోజుల కాలం' : 'Days period'}
        </p>

        {/* 2-COLUMN DESKTOP RESPONSIVE GRID */}
        <div className="screen2-desktop-grid">
          {/* LEFT COLUMN: ITEMIZED CHARGES & TOTAL */}
          <div className="screen2-left-col">
            <div className="itemized-charges-container">
              {/* Charge 1: Energy charges */}
              <div className="charge-item-block">
                <div className="charge-item-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span className="charge-name" style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                    {isTe ? 'కరెంట్ వాడిన ఖర్చు' : 'Energy Charges'}
                  </span>
                </div>
                <div className="charge-bar-and-btn-row" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <div className="charge-tan-bar" style={{ flex: 1, background: 'var(--sand-tan)', padding: '0.55rem 0.85rem', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                    <span>₹{energyCharges.toFixed(2)}</span>
                    <small style={{ opacity: 0.75, fontWeight: 500 }}>{units} U</small>
                  </div>
                  <button
                    className="coral-question-btn"
                    title={isTe ? 'ఈ ఛార్జీ లెక్క మరియు ఫార్ములా చూడండి' : 'Show working and formula'}
                    onClick={() => setShowWorkingItem('energy_charges')}
                    style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--coral-red)', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 800, fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    fx
                  </button>
                </div>
              </div>

              {/* Charge 2: Fixed charges */}
              <div className="charge-item-block" style={{ marginTop: '0.75rem' }}>
                <div className="charge-item-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span className="charge-name" style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                    {isTe ? 'మీటర్ సర్వీస్ ఛార్జీ' : 'Fixed / Customer Charges'}
                  </span>
                </div>
                <div className="charge-bar-and-btn-row" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <div className="charge-tan-bar" style={{ flex: 1, background: 'var(--sand-tan)', padding: '0.55rem 0.85rem', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                    <span>₹{customerCharges.toFixed(2)}</span>
                    <small style={{ opacity: 0.75, fontWeight: 500 }}>{isTe ? 'స్థిర ఫీజు' : 'Standard'}</small>
                  </div>
                  <button
                    className="coral-question-btn"
                    title={isTe ? 'ఈ ఛార్జీ లెక్క మరియు ఫార్ములా చూడండి' : 'Show working and formula'}
                    onClick={() => setShowWorkingItem('customer_charges')}
                    style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--coral-red)', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 800, fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    fx
                  </button>
                </div>
              </div>

              {/* Charge 3: Electricity Duty */}
              <div className="charge-item-block" style={{ marginTop: '0.75rem' }}>
                <div className="charge-item-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span className="charge-name" style={{ fontWeight: 700, fontSize: '0.92rem' }}>
                    {isTe ? 'ప్రభుత్వ విద్యుత్ పన్ను' : 'State Electricity Duty'}
                  </span>
                </div>
                <div className="charge-bar-and-btn-row" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <div className="charge-tan-bar" style={{ flex: 1, background: 'var(--sand-tan)', padding: '0.55rem 0.85rem', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
                    <span>₹{electricityDuty.toFixed(2)}</span>
                    <small style={{ opacity: 0.75, fontWeight: 500 }}>@ ₹0.06/U</small>
                  </div>
                  <button
                    className="coral-question-btn"
                    title={isTe ? 'ఈ ఛార్జీ లెక్క మరియు ఫార్ములా చూడండి' : 'Show working and formula'}
                    onClick={() => setShowWorkingItem('electricity_duty')}
                    style={{ width: '34px', height: '34px', borderRadius: '50%', background: 'var(--coral-red)', color: '#fff', border: 'none', cursor: 'pointer', fontWeight: 800, fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  >
                    fx
                  </button>
                </div>
              </div>

              {/* Charge 4: Gruha Jyothi Zero Subsidy (when applicable) */}
              {subsidyAmount > 0 && (
                <div className="charge-item-block subsidy-block" style={{ marginTop: '0.75rem' }}>
                  <div className="charge-item-header" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                    <span className="charge-name" style={{ fontWeight: 700, fontSize: '0.92rem', color: '#16a34a' }}>
                      {isTe ? 'గృహజ్యోతి ఉచిత విద్యుత్ రాయితీ' : 'Gruha Jyothi Zero Subsidy'}
                    </span>
                  </div>
                  <div className="charge-bar-and-btn-row" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div className="charge-tan-bar" style={{ flex: 1, background: 'rgba(45, 212, 146, 0.25)', border: '1px solid #2DD492', padding: '0.55rem 0.85rem', borderRadius: '10px', display: 'flex', justifyContent: 'space-between', fontWeight: 800, color: '#15803d' }}>
                      <span>-₹{subsidyAmount.toFixed(2)}</span>
                      <small>{isTe ? '100% ఉచితం' : '100% Free'}</small>
                    </div>
                    <button
                      className="coral-question-btn"
                      onClick={() => setShowWorkingItem('subsidy')}
                      style={{ width: '34px', height: '34px', borderRadius: '50%', background: '#2DD492', color: '#181816', border: 'none', cursor: 'pointer', fontWeight: 800, fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                    >
                      ✓
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* DASHED HORIZONTAL SEPARATOR */}
            <div className="dashed-card-separator" style={{ borderTop: '2px dashed var(--sand-tan)', margin: '1.25rem 0' }}></div>

            {/* TOTAL ROW: "Total" on left, Solid Black Pill on right */}
            <div className="card-total-bottom-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span className="total-word-label" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem', fontWeight: 800, color: '#181816' }}>
                Total
              </span>
              <div
                className="total-black-pill-box"
                onClick={() => setShowWorkingItem('total')}
                title={isTe ? 'మొత్తం లెక్కను సరిచూడండి' : 'Show working formula'}
                style={{
                  background: '#181816',
                  color: '#FFFFFF',
                  padding: '0.65rem 1.6rem',
                  borderRadius: '999px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1.35rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.3)'
                }}
              >
                ₹{grandTotal}
              </div>
            </div>

            <div className="due-date-sub-text" style={{ marginTop: '0.75rem', fontSize: '0.85rem', color: 'var(--taupe-grey)' }}>
              <span>{isTe ? 'చెల్లించవలసిన చివరి తేదీ:' : 'Due date for payment:'} </span>
              <strong style={{ color: '#181816' }}>{dueDate}</strong>
            </div>

            {/* Tap to Show Working Button */}
            <button
              onClick={() => setShowWorkingItem('energy_charges')}
              style={{
                marginTop: '1rem',
                background: 'none',
                border: '1.5px solid var(--sand-tan)',
                borderRadius: '12px',
                padding: '0.5rem 0.85rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.82rem',
                fontWeight: 700,
                color: '#181816',
                cursor: 'pointer'
              }}
            >
              <Calculator size={16} color="var(--coral-red)" />
              <span>{isTe ? 'మీ లెక్కను సరిచూడండి (Show Your Working)' : 'Show Your Working: See exact formula on bill'}</span>
            </button>
          </div>

          {/* RIGHT COLUMN: AUDIO HERO NARRATION & NEXT STEP */}
          <div className="screen2-right-col">
            {/* SOLID BLACK AUDIO HERO PILL BUTTON: "► వినండి" */}
            <div className="audio-hero-button-wrap" style={{ display: 'flex', justifyContent: 'center' }}>
              <button
                className="black-pill-audio-button"
                onClick={handleToggleAudio}
                title="Listen in Audio"
                style={{
                  background: '#181816',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '0.8rem 2.2rem',
                  borderRadius: '999px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1.05rem',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  cursor: 'pointer',
                  boxShadow: '0 6px 18px rgba(0, 0, 0, 0.35)'
                }}
              >
                <span className="audio-play-symbol" style={{ color: isPlaying ? 'var(--coral-red)' : '#FFFFFF' }}>
                  {isPlaying ? '⏸' : '►'}
                </span>
                <span>
                  {isPlaying 
                    ? (isTe ? 'ఆపండి' : 'Pause') 
                    : (isTe ? 'వినండి' : 'Listen')}
                </span>
              </button>
            </div>

            {/* Voice Speed Selector */}
            <div className="voice-speed-row" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.82rem', color: 'var(--taupe-grey)' }}>
              <span>{isTe ? 'వేగం:' : 'Speed:'}</span>
              <select
                className="speed-dropdown"
                value={speechSpeed}
                onChange={(e) => setSpeechSpeed(parseFloat(e.target.value))}
                style={{
                  background: '#FFFFFF',
                  border: '1px solid var(--sand-tan)',
                  borderRadius: '8px',
                  padding: '2px 8px',
                  fontSize: '0.8rem',
                  fontWeight: 600
                }}
              >
                <option value="0.8">0.8x ({isTe ? 'నెమ్మదిగా' : 'Slow'})</option>
                <option value="0.95">1.0x ({isTe ? 'సాధారణం' : 'Normal'})</option>
                <option value="1.15">1.2x ({isTe ? 'వేగంగా' : 'Fast'})</option>
              </select>
            </div>

            {/* Live speech subtitle banner */}
            <div className="audio-subtitle-box" style={{ background: '#FFFFFF', border: '1.5px solid var(--sand-tan)', borderRadius: '16px', padding: '1rem', minHeight: '90px' }}>
              <div className="audio-eq-wave" style={{ display: 'flex', gap: '4px', marginBottom: '0.5rem' }}>
                <span style={{ width: '3px', height: isPlaying ? '14px' : '4px', background: 'var(--coral-red)', borderRadius: '2px', transition: 'height 0.2s' }}></span>
                <span style={{ width: '3px', height: isPlaying ? '20px' : '6px', background: 'var(--coral-red)', borderRadius: '2px', transition: 'height 0.2s' }}></span>
                <span style={{ width: '3px', height: isPlaying ? '16px' : '4px', background: 'var(--coral-red)', borderRadius: '2px', transition: 'height 0.2s' }}></span>
                <span style={{ width: '3px', height: isPlaying ? '22px' : '8px', background: 'var(--coral-red)', borderRadius: '2px', transition: 'height 0.2s' }}></span>
              </div>
              <p className="subtitle-text" style={{ fontSize: '0.86rem', lineHeight: 1.5, color: '#181816', margin: 0 }}>
                {liveTranscript}
              </p>
            </div>

            {/* Next Step Button (Switches to Tab 3) */}
            <div className="screen2-footer-action" style={{ marginTop: '0.5rem' }}>
              <button
                className="coral-big-button"
                onClick={onNavigateToTrace}
                style={{ width: '100%' }}
              >
                <span>{isTe ? 'మార్పుల విశ్లేషణ చూడండి →' : 'See Why It Changed →'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* SHOW YOUR WORKING MODAL (FEATURE 5) */}
        {showWorkingItem && (
          <ShowYourWorking
            lang={lang}
            t={t}
            billData={billData}
            onClose={() => setShowWorkingItem(null)}
          />
        )}
      </div>
    </section>
  );
}
