import React, { useState, useEffect } from 'react';
import { CheckSquare, Square, Zap, Flame, Info, Check, Sparkles } from 'lucide-react';

const ALL_APPLIANCES = [
  { key: 'ac', icon: '❄️' },
  { key: 'geyser', icon: '♨️' },
  { key: 'fridge', icon: '🧊' },
  { key: 'pump', icon: '💧' },
  { key: 'washing_machine', icon: '🧺' },
  { key: 'fan', icon: '🪭' },
  { key: 'tv', icon: '📺' },
  { key: 'iron', icon: '👔' },
  { key: 'microwave', icon: '🍲' },
  { key: 'dishwasher', icon: '🍽️' },
  { key: 'inverter', icon: '🔋' },
  { key: 'continuous', icon: '🔌' },
];

export function ApplianceEstimator({
  lang,
  t,
  savedAppliances = ['ac', 'fridge', 'geyser', 'pump'],
  onSaveAppliances,
  actualBillUnits
}) {
  const [selected, setSelected] = useState(() => {
    return savedAppliances.length > 0 ? savedAppliances : ['ac', 'fridge', 'geyser', 'pump', 'fan'];
  });
  const [usageLevel, setUsageLevel] = useState('medium');
  const [estimateData, setEstimateData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEstimate();
  }, [selected, usageLevel, actualBillUnits]);

  const fetchEstimate = async () => {
    if (selected.length === 0) {
      setEstimateData(null);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/bill/appliance-estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          selected_appliances: selected,
          usage_level: usageLevel,
          target_or_actual_units: actualBillUnits || null,
          billing_days: 30,
        }),
      });
      const data = await res.json();
      setEstimateData(data);
    } catch (err) {
      console.error('Appliance estimate failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleAppliance = (key) => {
    const updated = selected.includes(key)
      ? selected.filter((k) => k !== key)
      : [...selected, key];
    setSelected(updated);
    if (onSaveAppliances) onSaveAppliances(updated);
  };

  const getAppName = (key) => {
    const app = t.appliances?.[key];
    if (app) return app.name;
    const fallback = t.whatIfAppliances?.[key];
    if (fallback) return fallback;
    return key.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  };

  const totalUnits = estimateData?.total_estimated_units || 0;

  return (
    <div className="friendly-card appliance-estimator-card" style={{ padding: '1.4rem' }}>
      <div className="estimator-header">
        <h2 className="card-title-simple" style={{ marginBottom: 0 }}>
          <Flame size={22} color="#FF4D30" />
          <span>{t.estimatorTitle}</span>
        </h2>
        <span className="estimator-badge">{t.estimatorBadge}</span>
      </div>

      <p style={{ fontSize: '0.9rem', color: '#6B665C', marginTop: '0.4rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
        {t.estimatorDesc}
      </p>

      {/* Usage Intensity Pills */}
      <div className="estimator-level-selector">
        <span className="estimator-level-label">{t.estimatorLevelLabel}:</span>
        <div className="estimator-levels-row">
          <button
            className={`estimator-level-btn ${usageLevel === 'low' ? 'active' : ''}`}
            onClick={() => setUsageLevel('low')}
          >
            {t.usageLow}
          </button>
          <button
            className={`estimator-level-btn ${usageLevel === 'medium' ? 'active' : ''}`}
            onClick={() => setUsageLevel('medium')}
          >
            {t.usageMedium}
          </button>
          <button
            className={`estimator-level-btn ${usageLevel === 'high' ? 'active' : ''}`}
            onClick={() => setUsageLevel('high')}
          >
            {t.usageHigh}
          </button>
        </div>
      </div>

      {/* Checklist Grid */}
      <div className="estimator-checklist-grid">
        {ALL_APPLIANCES.map(({ key, icon }) => {
          const isChecked = selected.includes(key);
          const isTopDriver = estimateData?.top_driver_keys?.includes(key);

          return (
            <button
              key={key}
              type="button"
              className={`estimator-check-item ${isChecked ? 'checked' : ''} ${isTopDriver ? 'top-driver' : ''}`}
              onClick={() => toggleAppliance(key)}
            >
              <div className="estimator-check-box">
                {isChecked ? <CheckSquare size={18} color="#FF4D30" /> : <Square size={18} color="#D5C4A1" />}
              </div>
              <span className="estimator-app-icon">{icon}</span>
              <span className="estimator-app-name">{getAppName(key)}</span>
              {isTopDriver && isChecked && (
                <span className="top-driver-tag" title={t.estimatorTopDriverTag}>
                  ⚡ {t.estimatorTopDriverTag}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Results: Ranked Drivers with Proportional Bars */}
      {estimateData && estimateData.appliances?.length > 0 && (
        <div className="estimator-results-box">
          <div className="estimator-results-header">
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#181816', margin: 0 }}>
                {t.estimatorRankedTitle}
              </h3>
              <p style={{ fontSize: '0.82rem', color: '#6B665C', margin: '2px 0 0' }}>
                {lang === 'te'
                  ? `మొత్తం అంచనా: సుమారు ${totalUnits.toFixed(0)} యూనిట్లు/నెల`
                  : `Total estimated: approx. ${totalUnits.toFixed(0)} units/month`}
              </p>
            </div>
          </div>

          {/* Stacked Breakdown Bars */}
          <div className="estimator-bars-list">
            {estimateData.appliances.map((app, index) => {
              const meta = ALL_APPLIANCES.find((a) => a.key === app.key) || { icon: '⚡' };
              const isTop = index === 0;

              return (
                <div key={app.key} className={`estimator-bar-item ${isTop ? 'highlight-top' : ''}`}>
                  <div className="estimator-bar-row-top">
                    <div className="estimator-bar-name">
                      <span className="estimator-rank-badge">#{index + 1}</span>
                      <span>{meta.icon}</span>
                      <strong>{getAppName(app.key)}</strong>
                      <span className="estimator-watt-sub">({app.wattage}W)</span>
                    </div>
                    <div className="estimator-bar-units">
                      <span className="units-number">{app.monthly_kwh} {t.unitsSuffix}</span>
                      <span className="pct-number">({app.percentage}%)</span>
                    </div>
                  </div>

                  <div className="estimator-track">
                    <div
                      className={`estimator-fill ${isTop ? 'primary' : ''}`}
                      style={{ width: `${Math.max(app.percentage, 3)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Key Insight Box */}
          <div className="estimator-insight-box">
            <Info size={18} color="#FF4D30" style={{ flexShrink: 0, marginTop: '2px' }} />
            <p style={{ fontSize: '0.84rem', color: '#181816', lineHeight: 1.45, margin: 0 }}>
              {t.estimatorInsightText}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
