import React, { useState, useEffect } from 'react';
import { TrendingUp, Sliders, Zap, CheckCircle2, AlertCircle } from 'lucide-react';

export function ForecastTab({ lang, t }) {
  const [sliderPct, setSliderPct] = useState(-15);
  const [scenarioData, setScenarioData] = useState(null);
  const [forecastRange, setForecastRange] = useState({
    lowerUnits: 118,
    centralUnits: 142,
    upperUnits: 166,
    lowerBill: 520,
    centralBill: 640,
    upperBill: 760
  });

  // Run simulation whenever sliderPct changes
  useEffect(() => {
    runSimulation(sliderPct);
  }, [sliderPct]);

  const runSimulation = async (pct) => {
    try {
      const res = await fetch('/api/bill/scenario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          base_daily_units: 4.73, // 142 units / 30 days
          percentage_change: pct,
          billing_days: 30,
          gruha_jyothi_enrolled: true
        })
      });
      const data = await res.json();
      setScenarioData(data);
    } catch (err) {
      console.error('Scenario error:', err);
    }
  };

  const handleApplianceToggle = (deltaDaily) => {
    const baseDaily = 4.73;
    const newDaily = Math.max(1.0, baseDaily + deltaDaily);
    const pct = Math.round(((newDaily - baseDaily) / baseDaily) * 100);
    setSliderPct(pct);
  };

  const unitsCurrent = scenarioData?.simulated_units || 142;
  const isWithinGj = unitsCurrent <= 200;
  const gaugePercent = Math.min(100, Math.round((unitsCurrent / 200) * 100));

  return (
    <div>
      <div className="card-box">
        <div className="card-title-row">
          <h2 className="card-heading">
            <TrendingUp size={24} color="#2563eb" />
            <span>{t.forecastTitle}</span>
          </h2>
          <span className="badge-chip badge-calculated">FR-FOR Probabilistic Model</span>
        </div>

        <p style={{ fontSize: '0.92rem', color: '#475569', marginBottom: '1.25rem', lineHeight: 1.5 }}>
          {t.forecastDesc}
        </p>

        {/* Responsible Range Forecast Cards */}
        <div className="forecast-ranges-grid">
          <div className="forecast-card">
            <span className="badge-chip badge-estimated">{t.lowerEst}</span>
            <div className="forecast-val" style={{ color: '#0f172a' }}>
              ₹{forecastRange.lowerBill}
            </div>
            <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '2px' }}>
              ~ {forecastRange.lowerUnits} {lang === 'te' ? 'యూనిట్లు' : 'Units'}
            </div>
          </div>

          <div className="forecast-card central">
            <span className="badge-chip badge-calculated">{t.centralEst}</span>
            <div className="forecast-val" style={{ color: '#1d4ed8' }}>
              ₹{forecastRange.centralBill}
            </div>
            <div style={{ fontSize: '0.85rem', color: '#1e40af', fontWeight: 700, marginTop: '2px' }}>
              ~ {forecastRange.centralUnits} {lang === 'te' ? 'యూనిట్లు' : 'Units'} (Expected)
            </div>
          </div>

          <div className="forecast-card">
            <span className="badge-chip badge-estimated">{t.upperEst}</span>
            <div className="forecast-val" style={{ color: '#0f172a' }}>
              ₹{forecastRange.upperBill}
            </div>
            <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '2px' }}>
              ~ {forecastRange.upperUnits} {lang === 'te' ? 'యూనిట్లు' : 'Units'}
            </div>
          </div>
        </div>

        {/* Dynamic Gruha Jyothi 200-Unit Free Threshold Gauge */}
        <div style={{
          padding: '1.25rem', borderRadius: '10px',
          background: isWithinGj ? '#f0fdf4' : '#fffbeb',
          border: isWithinGj ? '1px solid #bbf7d0' : '1px solid #fde68a',
          margin: '1.5rem 0'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '0.92rem', color: isWithinGj ? '#166534' : '#92400e' }}>
              {isWithinGj ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
              <span>{t.gaugeTitle}</span>
            </div>
            <span style={{ fontWeight: 800, fontSize: '0.9rem', color: isWithinGj ? '#15803d' : '#b45309' }}>
              {unitsCurrent.toFixed(0)} / 200 Units ({gaugePercent}%)
            </span>
          </div>

          {/* Meter Bar */}
          <div style={{ background: '#e2e8f0', height: '14px', borderRadius: '7px', overflow: 'hidden' }}>
            <div
              style={{
                width: `${gaugePercent}%`,
                height: '100%',
                background: isWithinGj ? '#10b981' : '#f59e0b',
                borderRadius: '7px',
                transition: 'width 0.4s ease, background 0.4s ease'
              }}
            />
          </div>

          <p style={{ fontSize: '0.82rem', color: isWithinGj ? '#166534' : '#92400e', marginTop: '0.5rem', lineHeight: 1.4 }}>
            {isWithinGj
              ? (lang === 'te' ? 'మీ వినియోగం 200 యూనిట్ల లోపు ఉంది. గృహజ్యోతి అర్హత ఉంటే విద్యుత్ ఛార్జీలు జీరో-బిల్లు వర్తిస్తుంది.' : 'Your consumption is within 200 units. If enrolled in Gruha Jyothi, energy charges are 100% subsidized (Zero Bill).')
              : (lang === 'te' ? `వినియోగం 200 యూనిట్ల పరిమితిని ${(unitsCurrent - 200).toFixed(0)} యూనిట్లు దాటింది. పూర్తి టారిఫ్ బిల్లు వర్తిస్తుంది.` : `Consumption exceeds the 200-unit threshold by ${(unitsCurrent - 200).toFixed(0)} units. Full tariff applies.`)}
          </p>
        </div>

        {/* Live Interactive What-If Simulator (FR-FOR-08) */}
        <div style={{ background: '#f8fafc', padding: '1.5rem', borderRadius: '10px', border: '1px solid #cbd5e1' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '1rem', color: '#1e3a8a' }}>
              <Sliders size={20} />
              <span>{t.whatIfTitle}</span>
            </div>
            <span style={{ fontWeight: 800, fontSize: '1.1rem', color: sliderPct < 0 ? '#10b981' : (sliderPct > 0 ? '#ef4444' : '#64748b') }}>
              {sliderPct > 0 ? '+' : ''}{sliderPct}% {lang === 'te' ? 'వాడకం' : 'Usage'}
            </span>
          </div>

          <input
            type="range"
            min="-50"
            max="50"
            step="5"
            value={sliderPct}
            onChange={(e) => setSliderPct(parseInt(e.target.value))}
            className="slider-styled"
          />

          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', marginBottom: '1.25rem' }}>
            <span>-50% ({lang === 'te' ? 'భారీ పొదుపు' : 'High Savings'})</span>
            <span>0% ({lang === 'te' ? 'ప్రస్తుత సగటు' : 'Baseline'})</span>
            <span>+50% ({lang === 'te' ? 'అధిక వినియోగం' : 'Higher Usage'})</span>
          </div>

          {/* Quick Appliance Scenario Shortcuts */}
          <div style={{ marginBottom: '1.25rem' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#475569', display: 'block', marginBottom: '0.5rem' }}>
              {t.applianceSimTitle}
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button
                onClick={() => handleApplianceToggle(-1.8)}
                className="btn-act btn-outline"
                style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
              >
                ❄️ {lang === 'te' ? 'AC వాడకం 2 గం/రోజు తగ్గించండి (-1.8 u)' : 'AC -2 hrs/day (-1.8 u)'}
              </button>
              <button
                onClick={() => handleApplianceToggle(-0.9)}
                className="btn-act btn-outline"
                style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
              >
                ⚡ {lang === 'te' ? '5-స్టార్ ఇన్వర్టర్ ఫ్రిజ్ (-0.9 u)' : '5-Star Inverter Fridge (-0.9 u)'}
              </button>
              <button
                onClick={() => handleApplianceToggle(2.2)}
                className="btn-act btn-outline"
                style={{ fontSize: '0.8rem', padding: '0.4rem 0.8rem' }}
              >
                ♨️ {lang === 'te' ? 'గీజర్ / వాటర్ హీటర్ (+2.2 u)' : 'Water Heater (+2.2 u)'}
              </button>
            </div>
          </div>

          {/* Live Dynamic Scenario Recomputed Result */}
          {scenarioData && (
            <div style={{ background: '#ffffff', padding: '1rem 1.25rem', borderRadius: '8px', border: '1.5px solid #93c5fd' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div>
                  <span style={{ fontSize: '0.82rem', color: '#64748b' }}>
                    {lang === 'te' ? 'పునర్లెక్కించిన బిల్లు మొత్తం:' : 'Recomputed Projected Bill:'}
                  </span>
                  <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#1d4ed8' }}>
                    ₹{scenarioData.simulated_bill.toFixed(2)}
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <span className={`badge-chip ${scenarioData.is_saving ? 'badge-verified' : 'badge-estimated'}`} style={{ fontSize: '0.85rem' }}>
                    {scenarioData.is_saving 
                      ? (lang === 'te' ? `నెలవారీ పొదుపు: ₹${scenarioData.estimated_savings_or_cost.toFixed(2)}` : `Monthly Savings: ₹${scenarioData.estimated_savings_or_cost.toFixed(2)}`)
                      : (lang === 'te' ? `అదనపు ఖర్చు: ₹${scenarioData.estimated_savings_or_cost.toFixed(2)}` : `Additional Cost: ₹${scenarioData.estimated_savings_or_cost.toFixed(2)}`)}
                  </span>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '3px' }}>
                    {scenarioData.simulated_units.toFixed(0)} Units ({scenarioData.simulated_daily.toFixed(1)} u/day)
                  </div>
                </div>
              </div>

              <p style={{ fontSize: '0.82rem', color: '#334155', marginTop: '0.75rem', lineHeight: 1.4 }}>
                {lang === 'te' ? scenarioData.message_te : scenarioData.message_en}
              </p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
