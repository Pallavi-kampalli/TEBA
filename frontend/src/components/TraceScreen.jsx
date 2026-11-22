import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, Sliders, Calendar, Target, Zap } from 'lucide-react';
import { WhatIfSimulator } from './WhatIfSimulator';
import { SeasonalBaseline } from './SeasonalBaseline';
import { SavingsGoal } from './SavingsGoal';

export function TraceScreen({
  lang,
  t,
  billData,
  consumptionHistory = [],
  onNavigateToScan
}) {
  const isTe = lang === 'te';
  const [activeSubTab, setActiveSubTab] = useState('waterfall'); // 'waterfall' | 'seasonal' | 'savings' | 'simulator'

  const fields = billData?.fields || {};
  const currentUnits = fields?.units?.value ?? fields?.units_consumed?.value ?? 142;
  const currentAmount = fields?.net_amount?.value ?? fields?.total_amount?.value ?? 640;
  const prevAmount = 510;
  const diff = currentAmount - prevAmount;

  return (
    <section className="phone-screen-card active-card" id="screen3">
      <div className="screen-card-inner">
        {/* CARD HEADER */}
        <div className="trace-top-title-area" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
          <h2 className="serif-card-title">
            {isTe ? 'మార్పులు & అంచనా' : 'Why it changed & Forecast'}
          </h2>
          <span className="source-pill">
            {isTe ? 'ధోరణుల విశ్లేషణ' : 'Trend Analysis'}
          </span>
        </div>

        <p className="trace-sub-desc" style={{ fontSize: '0.92rem', color: 'var(--taupe-grey)', marginBottom: '1.25rem' }}>
          {isTe
            ? `గత నెల కంటే ఈ నెల వాడకం పెరిగింది (+₹85), మరియు 2 రోజులు ఎక్కువ కాలానికి రీడింగ్ తీశారు (+₹45).`
            : `Bill is higher than last month (+₹${diff}) primarily due to increased consumption (+₹85) and 2 extra billing days (+₹45).`}
        </p>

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
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#181816' }}>₹510</span>
                  <div style={{ width: '44px', height: '110px', background: 'var(--taupe-grey)', borderRadius: '6px 6px 0 0' }}></div>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>{isTe ? 'గత నెల' : 'Prev'}</span>
                </div>

                {/* Column 2: Usage Difference */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--coral-red)' }}>+₹85</span>
                  <div style={{ width: '44px', height: '35px', background: 'var(--coral-red)', borderRadius: '6px 6px 0 0', opacity: 0.9 }}></div>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>{isTe ? 'వాడకం' : 'Usage'}</span>
                </div>

                {/* Column 3: Days Difference */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--terracotta)' }}>+₹45</span>
                  <div style={{ width: '44px', height: '22px', background: 'var(--terracotta)', borderRadius: '6px 6px 0 0', opacity: 0.9 }}></div>
                  <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)', fontWeight: 600 }}>{isTe ? 'రోజులు' : 'Days'}</span>
                </div>

                {/* Column 4: Current Month */}
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#181816' }}>₹640</span>
                  <div style={{ width: '48px', height: '145px', background: '#181816', borderRadius: '6px 6px 0 0' }}></div>
                  <span style={{ fontSize: '0.74rem', color: '#181816', fontWeight: 800 }}>{isTe ? 'ఈ నెల' : 'Current'}</span>
                </div>
              </div>

              {/* Reasons Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem', marginTop: '1.25rem' }}>
                <div style={{ background: 'rgba(255, 77, 48, 0.08)', border: '1px solid rgba(255, 77, 48, 0.25)', borderRadius: '12px', padding: '0.85rem' }}>
                  <strong style={{ display: 'block', fontSize: '0.88rem', color: 'var(--coral-red)', marginBottom: '4px' }}>
                    📈 {isTe ? 'వాడకం పెరిగింది (+22 యూనిట్లు)' : 'Usage Increased (+22 Units)'}
                  </strong>
                  <p style={{ fontSize: '0.8rem', color: '#444', margin: 0, lineHeight: 1.4 }}>
                    {isTe
                      ? 'ఈ నెలలో ఫ్యాన్లు మరియు ఇతర ఉపకరణాలు ఎక్కువ సమయం వాడటం వల్ల వాడకం పెరిగింది.'
                      : 'More fan and appliance usage contributed to an extra 22 units.'}
                  </p>
                </div>

                <div style={{ background: 'rgba(193, 59, 34, 0.08)', border: '1px solid rgba(193, 59, 34, 0.25)', borderRadius: '12px', padding: '0.85rem' }}>
                  <strong style={{ display: 'block', fontSize: '0.88rem', color: 'var(--terracotta)', marginBottom: '4px' }}>
                    🗓️ {isTe ? '2 రోజులు ఎక్కువ కాలం (32 రోజులు)' : '2 Extra Billing Days (32 Days)'}
                  </strong>
                  <p style={{ fontSize: '0.8rem', color: '#444', margin: 0, lineHeight: 1.4 }}>
                    {isTe
                      ? 'మీటర్ రీడింగ్ 2 రోజులు ఆలస్యంగా తీశారు. ఇది మీ తప్పు కాదు, కేవలం రీడింగ్ సైకిల్ ఆలస్యం.'
                      : 'Meter reader visited 2 days later than previous cycle, naturally adding 2 days of baseline energy.'}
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
              currentBillData={billData}
              consumptionHistory={consumptionHistory}
            />
          </div>
        )}

        {/* SUBTAB 4: SAVINGS GOAL (FEATURE 3) */}
        {activeSubTab === 'savings' && (
          <div style={{ marginBottom: '1.5rem' }}>
            <SavingsGoal
              lang={lang}
              t={t}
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
            <span>{isTe ? 'మరొక బిల్లు స్కాన్ చేయండి' : 'Scan Another Bill'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
