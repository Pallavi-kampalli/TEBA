import React, { useState, useEffect } from 'react';
import { CalendarDays, AlertCircle, HelpCircle, Sparkles, TrendingUp, Zap, Sliders } from 'lucide-react';
import { GruhaJyothiCard } from './GruhaJyothiCard';

export function NextMonthScreen({ lang, t, historyLength = 3 }) {
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [sliderPct, setSliderPct] = useState(-15);
  const [scenarioData, setScenarioData] = useState(null);

  // Default past 3 cycles history
  const defaultHistory = [
    { units_consumed: 120, billing_days: 28, total_amount_payable: 533, bill_date: '2026-08-15' },
    { units_consumed: 135, billing_days: 30, total_amount_payable: 605, bill_date: '2026-09-15' },
    { units_consumed: 142, billing_days: 30, total_amount_payable: 640, bill_date: '2026-10-15' }
  ];

  // Selected history slice based on historyLength prop
  const currentHistory = defaultHistory.slice(0, historyLength);

  useEffect(() => {
    fetchForecast();
  }, [historyLength]);

  useEffect(() => {
    runScenario(sliderPct);
  }, [sliderPct]);

  const fetchForecast = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/bill/forecast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          history: currentHistory,
          forecast_days: 30,
          gruha_jyothi_enrolled: false
        })
      });
      const data = await res.json();
      setForecastData(data);
    } catch (err) {
      console.error('Forecast fetch failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const runScenario = async (pct) => {
    try {
      const res = await fetch('/api/bill/scenario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          base_daily_units: 4.73,
          percentage_change: pct,
          billing_days: 30,
          gruha_jyothi_enrolled: false
        })
      });
      const data = await res.json();
      setScenarioData(data);
    } catch (err) {
      console.error('Scenario error:', err);
    }
  };

  const canForecast = forecastData?.can_forecast === true;
  const lowerAmount = forecastData?.range?.bill_amount?.lower ? Math.round(forecastData.range.bill_amount.lower) : 580;
  const upperAmount = forecastData?.range?.bill_amount?.upper ? Math.round(forecastData.range.bill_amount.upper) : 630;
  const estimatedUnits = forecastData?.range?.units?.central ? Math.round(forecastData.range.units.central) : 135;

  return (
    <div>
      <div className="friendly-card" style={{ padding: '1.4rem' }}>
        <h2 className="card-title-simple">
          <CalendarDays size={24} color="#0f766e" />
          <span>{t.nextMonthTitle}</span>
        </h2>
        <p style={{ fontSize: '0.92rem', color: '#4b635c', marginBottom: '1.25rem', lineHeight: 1.5 }}>
          {t.nextMonthSub}
        </p>

        {/* Case 1: Insufficient Historical Data (Do not generate predictions) */}
        {!canForecast && forecastData && (
          <div style={{
            background: '#fffbeb',
            border: '1.5px solid #fde68a',
            borderRadius: '12px',
            padding: '1.5rem',
            textAlign: 'center',
            marginBottom: '1.5rem'
          }}>
            <div style={{
              width: '48px', height: '48px', borderRadius: '50%', background: '#fef3c7',
              color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center',
              margin: '0 auto 0.75rem'
            }}>
              <AlertCircle size={26} />
            </div>
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#92400e', marginBottom: '0.4rem' }}>
              {t.insufficientHistoryTitle}
            </h3>
            <p style={{ fontSize: '0.92rem', color: '#78350f', maxWidth: '440px', margin: '0 auto', lineHeight: 1.5 }}>
              {t.insufficientHistoryDesc}
            </p>
          </div>
        )}

        {/* Case 2: Sufficient Historical Data -> Clear Responsible Estimate */}
        {canForecast && (
          <div>
            {/* Prominent Next Month Estimate Range */}
            <div className="range-display-box" style={{ margin: '0 0 1.25rem' }}>
              <span style={{ fontSize: '0.92rem', fontWeight: 700, color: '#115e59', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {t.estimateRangeTitle}
              </span>
              <div className="range-numbers">
                {lang === 'te'
                  ? `${t.nextBillRangePrefix} ₹${lowerAmount}–₹${upperAmount} ${t.nextBillRangeSuffix}`
                  : `${t.nextBillRangePrefix} ₹${lowerAmount}–₹${upperAmount}${t.nextBillRangeSuffix}`}
              </div>
              <div style={{ fontSize: '0.92rem', color: '#0f766e', fontWeight: 600 }}>
                {lang === 'te' 
                  ? `సుమారు ${forecastData.range?.units?.lower?.toFixed(0)} నుండి ${forecastData.range?.units?.upper?.toFixed(0)} యూనిట్లు` 
                  : `Expected consumption: approx. ${forecastData.range?.units?.lower?.toFixed(0)} to ${forecastData.range?.units?.upper?.toFixed(0)} units`}
              </div>
            </div>

            {/* Note: This is an estimate, not your official electricity bill */}
            <div style={{
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
              borderRadius: '10px',
              padding: '0.85rem 1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '1.5rem'
            }}>
              <HelpCircle size={18} color="#64748b" style={{ flexShrink: 0 }} />
              <p style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.4, margin: 0 }}>
                {t.notOfficialDisclaimer}
              </p>
            </div>

            {/* Explaining the Estimate in 3 Simple Everyday Cards */}
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f766e', marginBottom: '0.85rem' }}>
                {t.estimateExplHeading}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {/* 1. Previous Consumption Card */}
                <div className="friendly-card" style={{ padding: '1rem', margin: 0, display: 'flex', alignItems: 'flex-start', gap: '0.75rem', background: '#ffffff' }}>
                  <div style={{
                    width: '38px', height: '38px', borderRadius: '50%', background: '#f0fdf4',
                    color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    <Zap size={20} />
                  </div>
                  <div>
                    <strong style={{ fontSize: '0.95rem', color: '#132a24', display: 'block' }}>
                      {t.basisPastConsumptionTitle}
                    </strong>
                    <p style={{ fontSize: '0.85rem', color: '#4b635c', marginTop: '2px', lineHeight: 1.4 }}>
                      {t.basisPastConsumptionDesc}
                    </p>
                  </div>
                </div>

                {/* 2. Recent Usage Trends Card */}
                <div className="friendly-card" style={{ padding: '1rem', margin: 0, display: 'flex', alignItems: 'flex-start', gap: '0.75rem', background: '#ffffff' }}>
                  <div style={{
                    width: '38px', height: '38px', borderRadius: '50%', background: '#eff6ff',
                    color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    <TrendingUp size={20} />
                  </div>
                  <div>
                    <strong style={{ fontSize: '0.95rem', color: '#132a24', display: 'block' }}>
                      {t.basisUsageTrendsTitle}
                    </strong>
                    <p style={{ fontSize: '0.85rem', color: '#4b635c', marginTop: '2px', lineHeight: 1.4 }}>
                      {t.basisUsageTrendsDesc}
                    </p>
                  </div>
                </div>

                {/* 3. Applicable Tariff Assumptions Card */}
                <div className="friendly-card" style={{ padding: '1rem', margin: 0, display: 'flex', alignItems: 'flex-start', gap: '0.75rem', background: '#ffffff' }}>
                  <div style={{
                    width: '38px', height: '38px', borderRadius: '50%', background: '#fef3c7',
                    color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <strong style={{ fontSize: '0.95rem', color: '#132a24', display: 'block' }}>
                      {t.basisTariffAssumptionsTitle}
                    </strong>
                    <p style={{ fontSize: '0.85rem', color: '#4b635c', marginTop: '2px', lineHeight: 1.4 }}>
                      {t.basisTariffAssumptionsDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Gruha Jyothi Status for Next Month Consumption */}
            <div style={{ marginBottom: '1.5rem' }}>
              <GruhaJyothiCard
                units={estimatedUnits}
                lang={lang}
                t={t}
                isVerified={true}
              />
            </div>

            {/* Simple Household What-If Savings Slider */}
            <div style={{ background: '#f8faf9', border: '1.5px solid #d6e2de', borderRadius: '12px', padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <strong style={{ fontSize: '1rem', color: '#132a24' }}>
                  {t.whatIfTitle}
                </strong>
                <span style={{ fontSize: '1.05rem', fontWeight: 800, color: sliderPct < 0 ? '#059669' : (sliderPct > 0 ? '#dc2626' : '#64748b') }}>
                  {sliderPct > 0 ? '+' : ''}{sliderPct}% {t.usageLabel}
                </span>
              </div>

              <input
                type="range"
                min="-40"
                max="40"
                step="5"
                value={sliderPct}
                onChange={(e) => setSliderPct(parseInt(e.target.value))}
                className="clean-slider"
              />

              <p style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '1rem' }}>
                {t.sliderHint}
              </p>

              {scenarioData && (
                <div style={{ background: '#ffffff', border: '1.5px solid #99f6e4', borderRadius: '10px', padding: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                        {t.projectedBillLabel}
                      </div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f766e' }}>
                        ₹{scenarioData.simulated_bill.toFixed(0)}
                      </div>
                    </div>

                    <div style={{ textAlign: 'right' }}>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                        {t.saveAmountLabel}
                      </div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: scenarioData.is_saving ? '#059669' : '#dc2626' }}>
                        {scenarioData.is_saving 
                          ? `₹${scenarioData.estimated_savings_or_cost.toFixed(0)} ${t.savedText}` 
                          : `₹${scenarioData.estimated_savings_or_cost.toFixed(0)} ${t.extraText}`}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
