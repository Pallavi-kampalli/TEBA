import React, { useState, useEffect, useCallback } from 'react';
import { SlidersHorizontal, Zap, TrendingDown, Info, RotateCcw } from 'lucide-react';

// Appliance catalog with icons matching the existing i18n appliance entries
const APPLIANCE_META = {
  fan:             { icon: '🪭', order: 1 },
  ac:              { icon: '❄️', order: 2 },
  fridge:          { icon: '🧊', order: 3 },
  geyser:          { icon: '♨️', order: 4 },
  lights:          { icon: '💡', order: 5 },
  tv:              { icon: '📺', order: 6 },
  pump:            { icon: '💧', order: 7 },
  washing_machine: { icon: '🧺', order: 8 },
  iron:            { icon: '👔', order: 9 },
  microwave:       { icon: '🍲', order: 10 },
  inverter:        { icon: '🔋', order: 11 },
  dishwasher:      { icon: '🍽️', order: 12 },
  continuous:      { icon: '🔌', order: 13 },
};

export function WhatIfSimulator({ lang, t }) {
  const [catalog, setCatalog] = useState([]);
  const [hours, setHours] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [initialHours, setInitialHours] = useState({});

  // Fetch the appliance catalog from backend on mount
  useEffect(() => {
    fetch('/api/appliance-catalog')
      .then(res => res.json())
      .then(data => {
        const items = (data.appliances || []).sort((a, b) => {
          const oa = APPLIANCE_META[a.key]?.order ?? 99;
          const ob = APPLIANCE_META[b.key]?.order ?? 99;
          return oa - ob;
        });
        setCatalog(items);

        // Set initial hours from defaults
        const defaults = {};
        items.forEach(app => {
          defaults[app.key] = app.default_hours;
        });
        setHours(defaults);
        setInitialHours(defaults);
      })
      .catch(console.error);
  }, []);

  // Debounced simulation call
  useEffect(() => {
    if (Object.keys(hours).length === 0) return;

    const timer = setTimeout(() => {
      runSimulation(hours);
    }, 300);

    return () => clearTimeout(timer);
  }, [hours]);

  const runSimulation = async (appHours) => {
    setLoading(true);
    try {
      const res = await fetch('/api/bill/simulate-appliances', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          appliance_hours: appHours,
          billing_days: 30,
          gruha_jyothi_enrolled: false,
        }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error('Simulation failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSliderChange = (key, value) => {
    setHours(prev => ({ ...prev, [key]: parseFloat(value) }));
  };

  const handleReset = () => {
    setHours({ ...initialHours });
  };

  const getApplianceName = (key) => {
    // Use i18n appliance names if available, otherwise fallback
    const i18nApp = t.appliances?.[key];
    if (i18nApp) return i18nApp.name;

    const fallback = t.whatIfAppliances?.[key];
    if (fallback) return fallback;

    // Last resort
    return key.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  };

  const formatHours = (h) => {
    if (h === 0) return lang === 'te' ? '0 గం.' : '0 hrs';
    if (h < 1) {
      const mins = Math.round(h * 60);
      return lang === 'te' ? `${mins} ని.` : `${mins} min`;
    }
    if (Number.isInteger(h)) return lang === 'te' ? `${h} గం.` : `${h} hrs`;
    return lang === 'te' ? `${h.toFixed(1)} గం.` : `${h.toFixed(1)} hrs`;
  };

  // Find the appliance breakdown item from result for a given key
  const getAppBreakdown = (key) => {
    if (!result?.appliance_breakdown) return null;
    return result.appliance_breakdown.find(a => a.key === key);
  };

  const totalUnits = result?.total_units ?? 0;
  const estimatedBill = result?.estimated_bill ?? 0;
  const schemeApplied = result?.scheme_applied ?? false;

  return (
    <div className="friendly-card whatif-simulator-card" style={{ padding: '1.5rem' }}>
      {/* Header */}
      <h2 className="card-title-simple">
        <SlidersHorizontal size={22} color="#FF4D30" />
        <span>{t.whatIfSimTitle}</span>
      </h2>
      <p style={{ fontSize: '0.92rem', color: '#6B665C', marginBottom: '1.25rem', lineHeight: 1.5 }}>
        {t.whatIfSimDesc}
      </p>

      {/* Result Summary Pill */}
      <div className="whatif-result-pill">
        <div className="whatif-result-row">
          <div className="whatif-result-item">
            <span className="whatif-result-label">
              <Zap size={16} />
              {t.whatIfTotalUnits}
            </span>
            <span className="whatif-result-value">{totalUnits.toFixed(0)} {t.unitsSuffix}</span>
          </div>
          <div className="whatif-result-divider" />
          <div className="whatif-result-item">
            <span className="whatif-result-label">
              <TrendingDown size={16} />
              {t.whatIfEstBill}
            </span>
            <span className="whatif-result-value whatif-bill-amount">₹{estimatedBill.toFixed(0)}</span>
          </div>
        </div>
        {schemeApplied && (
          <div className="whatif-gruha-badge">
            {t.whatIfGruhaApplied}
          </div>
        )}
        {totalUnits > 200 && (
          <div className="whatif-slab-warning">
            {t.whatIfSlabWarning}
          </div>
        )}
      </div>

      {/* Reset Button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '0.75rem' }}>
        <button
          onClick={handleReset}
          className="whatif-reset-btn"
        >
          <RotateCcw size={14} />
          {t.whatIfReset}
        </button>
      </div>

      {/* Appliance Sliders */}
      <div className="whatif-sliders-list">
        {catalog.map(app => {
          const meta = APPLIANCE_META[app.key] || { icon: '⚡' };
          const currentHrs = hours[app.key] ?? app.default_hours;
          const breakdown = getAppBreakdown(app.key);
          const dailyKwh = breakdown?.daily_kwh ?? 0;
          // step: 0.5 for items with max <= 6, 1 for others
          const step = app.max_hours <= 6 ? 0.5 : 1;

          return (
            <div key={app.key} className="whatif-slider-row">
              <div className="whatif-slider-header">
                <span className="whatif-app-icon">{meta.icon}</span>
                <span className="whatif-app-name">{getApplianceName(app.key)}</span>
                <span className="whatif-app-watt">{app.wattage}W</span>
              </div>
              <div className="whatif-slider-control">
                <input
                  type="range"
                  min="0"
                  max={app.max_hours}
                  step={step}
                  value={currentHrs}
                  onChange={(e) => handleSliderChange(app.key, e.target.value)}
                  className="clean-slider whatif-slider"
                />
                <div className="whatif-slider-labels">
                  <span className="whatif-hours-badge">
                    {formatHours(currentHrs)}
                  </span>
                  <span className="whatif-kwh-badge">
                    {dailyKwh.toFixed(1)} {lang === 'te' ? 'యూనిట్లు/రోజు' : 'units/day'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Breakdown bar chart showing top consumers */}
      {result?.appliance_breakdown && result.appliance_breakdown.length > 0 && (
        <div className="whatif-breakdown-section">
          <h3 className="whatif-breakdown-title">
            {t.whatIfBreakdownTitle}
          </h3>
          <div className="whatif-bars">
            {result.appliance_breakdown
              .filter(a => a.daily_kwh > 0)
              .map(a => {
                const meta = APPLIANCE_META[a.key] || { icon: '⚡' };
                const pct = totalUnits > 0
                  ? Math.round((a.daily_kwh * 30 / totalUnits) * 100)
                  : 0;

                return (
                  <div key={a.key} className="whatif-bar-row">
                    <div className="whatif-bar-label">
                      <span>{meta.icon}</span>
                      <span>{getApplianceName(a.key)}</span>
                    </div>
                    <div className="whatif-bar-track">
                      <div
                        className="whatif-bar-fill"
                        style={{ width: `${Math.max(pct, 2)}%` }}
                      />
                    </div>
                    <span className="whatif-bar-pct">{pct}%</span>
                  </div>
                );
              })}
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="whatif-disclaimer">
        <Info size={15} style={{ flexShrink: 0 }} />
        <span>{t.whatIfDisclaimer}</span>
      </div>
    </div>
  );
}
