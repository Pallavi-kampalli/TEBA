import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, Sliders, Calendar, Target, Zap, Info } from 'lucide-react';
import { WhatIfSimulator } from './WhatIfSimulator';
import { SeasonalBaseline } from './SeasonalBaseline';
import { SavingsGoal } from './SavingsGoal';

export function TraceScreen({
  lang,
  t,
  billData,
  hasActiveBill = false,
  consumptionHistory = [],
  onNavigateToScan
}) {
  const isTe = lang === 'te';
  const [activeSubTab, setActiveSubTab] = useState('waterfall'); // 'waterfall' | 'simulator' | 'seasonal' | 'savings'

  const fields = billData?.fields || {};
  const currentUnits = hasActiveBill ? (fields?.units?.value ?? fields?.units_consumed?.value ?? 0) : 0;
  const currentAmount = hasActiveBill ? (fields?.net_amount?.value ?? fields?.total_amount?.value ?? 0) : 0;
  const prevAmount = hasActiveBill ? 510 : 0;
  const diff = hasActiveBill ? (currentAmount - prevAmount) : 0;

  return (
    <section className="phone-screen-card active-card" id="screen3">
      <div className="screen-card-inner">
        {/* CARD HEADER */}
        <div className="trace-top-title-area" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
          <h2 className="serif-card-title">
            {isTe ? 'మార్పులు & అంచనా' : 'Why it changed & Forecast'}
          </h2>
          <span className="source-pill">
            {hasActiveBill 
              ? (isTe ? 'ధోరణుల విశ్లేషణ' : 'Trend Analysis') 
              : (isTe ? 'డేటా వేచి ఉంది' : 'Waiting for bill')}
          </span>
        </div>

        <p className="trace-sub-desc" style={{ fontSize: '0.92rem', color: 'var(--taupe-grey)', marginBottom: '1rem' }}>
          {hasActiveBill
            ? (isTe
                ? `గత నెల కంటే ఈ నెల వాడకం పెరిగింది (+₹85), మరియు 2 రోజులు ఎక్కువ కాలానికి రీడింగ్ తీశారు (+₹45).`
                : `Bill is higher than last month (+₹${diff}) primarily due to increased consumption (+₹85) and 2 extra billing days (+₹45).`)
            : (isTe
                ? 'ఇంకా ఎటువంటి బిల్లు డేటా లేదు. గత నెలతో పోలిక మరియు అంచనా చూడటానికి ముందుగా 1వ దశలో బిల్లును స్కాన్ చేయండి.'
                : 'No bill uploaded yet. All values are set to 0. Please scan or select a bill in Step 1 to view variance analysis and forecasts.')}
        </p>

        {/* FRIENDLY NOTICE WHEN NO BILL IS ACTIVE */}
        {!hasActiveBill && (
          <div style={{
            background: 'rgba(213, 196, 161, 0.25)',
            border: '1.5px dashed var(--sand-tan)',
            borderRadius: '16px',
            padding: '0.85rem 1.15rem',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '0.85rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <Info size={20} color="var(--coral-red)" />
              <span style={{ fontSize: '0.86rem', color: '#181816', fontWeight: 600 }}>
                {isTe
                  ? 'ఇంకా ఎటువంటి బిల్లు అప్‌లోడ్ చేయలేదు. అన్ని మార్పులు మరియు అంచనా విలువలు 0 గా ఉన్నాయి.'
                  : 'No bill uploaded yet. All change metrics and forecast values are set to 0.'}
              </span>
            </div>
            <button
              onClick={onNavigateToScan}
              style={{
                background: 'var(--coral-red)',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '999px',
                padding: '0.45rem 1rem',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              {isTe ? '01 స్కాన్ చేయండి' : 'Go to Step 01'}
            </button>
          </div>
        )}

        {/* SUB-NAVIGATION PILLS FOR THE 4 MAJOR TOOLS */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
          <button
            onClick={() => setActiveSubTab('waterfall')}
            style={{
              padding: '0.45rem 0.95rem',
              borderRadius: '999px',
              border: '1.5px solid var(--sand-tan)',
              background: activeSubTab === 'waterfall' ? '#181816' : 'rgba(255, 255, 255, 0.7)',
              color: activeSubTab === 'waterfall' ? '#FFFFFF' : '#181816',
              fontWeight: 700,
              fontSize: '0.84rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <TrendingUp size={15} />
            <span>{isTe ? 'మార్పుల కారణాలు' : 'Variance Waterfall'}</span>
          </button>

          <button
            onClick={() => setActiveSubTab('simulator')}
            style={{
              padding: '0.45rem 0.95rem',
              borderRadius: '999px',
              border: '1.5px solid var(--sand-tan)',
              background: activeSubTab === 'simulator' ? '#181816' : 'rgba(255, 255, 255, 0.7)',
              color: activeSubTab === 'simulator' ? '#FFFFFF' : '#181816',
              fontWeight: 700,
              fontSize: '0.84rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Sliders size={15} />
            <span>{isTe ? 'ఉపకరణాల సిమ్యులేటర్' : 'What-If Simulator'}</span>
          </button>

          <button
            onClick={() => setActiveSubTab('seasonal')}
            style={{
              padding: '0.45rem 0.95rem',
              borderRadius: '999px',
              border: '1.5px solid var(--sand-tan)',
              background: activeSubTab === 'seasonal' ? '#181816' : 'rgba(255, 255, 255, 0.7)',
              color: activeSubTab === 'seasonal' ? '#FFFFFF' : '#181816',
              fontWeight: 700,
              fontSize: '0.84rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Calendar size={15} />
            <span>{isTe ? 'గత ఏడాది పోలిక' : 'Seasonal Baseline'}</span>
          </button>

          <button
            onClick={() => setActiveSubTab('savings')}
            style={{
              padding: '0.45rem 0.95rem',
              borderRadius: '999px',
              border: '1.5px solid var(--sand-tan)',
              background: activeSubTab === 'savings' ? '#181816' : 'rgba(255, 255, 255, 0.7)',
              color: activeSubTab === 'savings' ? '#FFFFFF' : '#181816',
              fontWeight: 700,
              fontSize: '0.84rem',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}
          >
            <Target size={15} />
            <span>{isTe ? 'పొదుపు లక్ష్యం' : 'Savings Goal'}</span>
          </button>
        </div>

        {/* SUBTAB 1: WATERFALL VARIANCE BREAKDOWN */}
        {activeSubTab === 'waterfall' && (
          <div>
            {/* Visual Waterfall Bars */}
            <div style={{ background: '#FFFFFF', border: '1.5px solid var(--sand-tan)', borderRadius: '20px', padding: '1.5rem', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#181816', marginBottom: '1rem' }}>
                {isTe ? 'బిల్లు మార్పుల వివరణ (వాటర్‌ఫాల్ గ్రాఫ్)' : 'Bill Variance Breakdown (Waterfall)'}
              </h3>
              
              <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-around', height: '180px', paddingBottom: '10px', borderBottom: '1.5px solid var(--sand-tan)' }}>
                {/* Column 1: Prev Month */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#181816' }}>₹{prevAmount}</span>
                  <div style={{ width: '44px', height: hasActiveBill ? '110px' : '4px', background: 'var(--taupe-grey)', borderRadius: '6px 6px 0 0', minHeight: '4px' }}></div>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>{isTe ? 'గత నెల' : 'Prev'}</span>
                </div>

                {/* Column 2: Usage Difference */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--coral-red)' }}>{hasActiveBill ? '+₹85' : '₹0'}</span>
                  <div style={{ width: '44px', height: hasActiveBill ? '35px' : '4px', background: 'var(--coral-red)', borderRadius: '6px 6px 0 0', opacity: 0.9, minHeight: '4px' }}></div>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>{isTe ? 'వాడకం' : 'Usage'}</span>
                </div>

                {/* Column 3: Days Difference */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--terracotta)' }}>{hasActiveBill ? '+₹45' : '₹0'}</span>
                  <div style={{ width: '44px', height: hasActiveBill ? '22px' : '4px', background: 'var(--terracotta)', borderRadius: '6px 6px 0 0', opacity: 0.9, minHeight: '4px' }}></div>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>{isTe ? 'రోజులు' : 'Days'}</span>
                </div>

                {/* Column 4: Current Month */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#181816' }}>₹{currentAmount}</span>
                  <div style={{ width: '48px', height: hasActiveBill ? '145px' : '4px', background: '#181816', borderRadius: '6px 6px 0 0', minHeight: '4px' }}></div>
                  <span style={{ fontSize: '0.74rem', color: '#181816', fontWeight: 800 }}>{isTe ? 'ఈ నెల' : 'Current'}</span>
                </div>
              </div>

              {/* Reasons Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', marginTop: '1.25rem' }}>
                <div style={{ background: hasActiveBill ? 'rgba(255, 77, 48, 0.08)' : 'rgba(213, 196, 161, 0.2)', border: '1px solid rgba(255, 77, 48, 0.25)', borderRadius: '12px', padding: '0.85rem' }}>
                  <strong style={{ display: 'block', fontSize: '0.88rem', color: 'var(--coral-red)', marginBottom: '4px' }}>
                    📈 {hasActiveBill ? (isTe ? 'వాడకం పెరిగింది (+22 యూనిట్లు)' : 'Usage Increased (+22 Units)') : (isTe ? 'వాడకం: 0 యూనిట్లు' : 'Usage: 0 Units')}
                  </strong>
                  <p style={{ fontSize: '0.8rem', color: '#444', margin: 0, lineHeight: 1.4 }}>
                    {hasActiveBill
                      ? (isTe
                          ? 'ఈ నెలలో ఫ్యాన్లు మరియు ఇతర ఉపకరణాలు ఎక్కువ సమయం వాడటం వల్ల వాడకం పెరిగింది.'
                          : 'More fan and appliance usage contributed to an extra 22 units.')
                      : (isTe
                          ? 'బిల్లు డేటా ఇంకా అందించలేదు. వాడకం విశ్లేషణ కోసం 1వ దశలో బిల్లును స్కాన్ చేయండి.'
                          : 'No bill data provided yet. Scan or upload a bill in Step 1 to analyze consumption.')}
                  </p>
                </div>

                <div style={{ background: hasActiveBill ? 'rgba(193, 59, 34, 0.08)' : 'rgba(213, 196, 161, 0.2)', border: '1px solid rgba(193, 59, 34, 0.25)', borderRadius: '12px', padding: '0.85rem' }}>
                  <strong style={{ display: 'block', fontSize: '0.88rem', color: 'var(--terracotta)', marginBottom: '4px' }}>
                    🗓️ {hasActiveBill ? (isTe ? '2 రోజులు ఎక్కువ కాలం (32 రోజులు)' : '2 Extra Billing Days (32 Days)') : (isTe ? 'బిల్లింగ్ కాలం: 0 రోజులు' : 'Billing Cycle: 0 Days')}
                  </strong>
                  <p style={{ fontSize: '0.8rem', color: '#444', margin: 0, lineHeight: 1.4 }}>
                    {hasActiveBill
                      ? (isTe
                          ? 'మీటర్ రీడింగ్ 2 రోజులు ఆలస్యంగా తీశారు. ఇది మీ తప్పు కాదు, కేవలం రీడింగ్ సైకిల్ ఆలస్యం.'
                          : 'Meter reader visited 2 days later than previous cycle, naturally adding 2 days of baseline energy.')
                      : (isTe
                          ? 'బిల్లు సమాచారం వచ్చిన తర్వాత ఖచ్చితమైన బిల్లింగ్ రోజులు లెక్కించబడతాయి.'
                          : 'Billing days and meter reading periods will be calculated once a bill is scanned.')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SUBTAB 2: WHAT-IF SIMULATOR (FEATURE 1) */}
        {activeSubTab === 'simulator' && (
          <div style={{ marginBottom: '1.5rem' }}>
            <WhatIfSimulator
              lang={lang}
              t={t}
              currentUnits={currentUnits}
              currentGrandTotal={currentAmount}
            />
          </div>
        )}

        {/* SUBTAB 3: SEASONAL BASELINE (FEATURE 2) */}
        {activeSubTab === 'seasonal' && (
          <div style={{ marginBottom: '1.5rem' }}>
            <SeasonalBaseline
              lang={lang}
              t={t}
              currentBillData={hasActiveBill ? billData : null}
              consumptionHistory={hasActiveBill ? consumptionHistory : []}
            />
          </div>
        )}

        {/* SUBTAB 4: SAVINGS GOAL (FEATURE 3) */}
        {activeSubTab === 'savings' && (
          <div style={{ marginBottom: '1.5rem' }}>
            <SavingsGoal
              lang={lang}
              t={t}
              currentDailyUnits={hasActiveBill ? (currentUnits / 30) : 0}
              currentUnits={currentUnits}
              currentBillTotal={currentAmount}
            />
          </div>
        )}

        {/* FOOTER ACTIONS */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--sand-tan)' }}>
          <button
            onClick={onNavigateToScan}
            style={{
              background: 'none',
              border: '1.5px solid var(--sand-tan)',
              borderRadius: '999px',
              padding: '0.55rem 1.2rem',
              fontWeight: 700,
              fontSize: '0.85rem',
              color: '#181816',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem'
            }}
          >
            <ArrowLeft size={16} />
            <span>{isTe ? '1వ దశకు వెళ్లండి (బిల్లు స్కాన్)' : 'Go to Step 1 (Scan Bill)'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
