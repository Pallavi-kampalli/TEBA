import React, { useState, useEffect } from 'react';
import { Target, TrendingDown, Zap, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';

const PRESETS = [400, 500, 600, 800];

export function SavingsGoal({ lang, t, currentDailyUnits = 4.7 }) {
  const [targetBill, setTargetBill] = useState(500);
  const [goalData, setGoalData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [gruhaEnrolled, setGruhaEnrolled] = useState(false);

  useEffect(() => {
    fetchGoal(targetBill, gruhaEnrolled);
  }, [targetBill, gruhaEnrolled, currentDailyUnits]);

  const fetchGoal = async (target, isGruha) => {
    setLoading(true);
    try {
      const res = await fetch('/api/bill/savings-goal', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          target_bill: parseFloat(target) || 0,
          billing_days: 30,
          current_daily_units: currentDailyUnits,
          gruha_jyothi_enrolled: isGruha,
        }),
      });
      const data = await res.json();
      setGoalData(data);
    } catch (err) {
      console.error('Savings goal fetch failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handlePresetClick = (amount) => {
    setTargetBill(amount);
  };

  const handleGruhaZeroClick = () => {
    setGruhaEnrolled(true);
    setTargetBill(0);
  };

  return (
    <div className="friendly-card savings-goal-card" style={{ padding: '1.4rem' }}>
      <div className="savings-goal-header">
        <h2 className="card-title-simple" style={{ marginBottom: 0 }}>
          <Target size={22} color="#FF4D30" />
          <span>{t.savingsGoalTitle}</span>
        </h2>
        <span className="savings-goal-tag">{t.savingsGoalBadge}</span>
      </div>

      <p style={{ fontSize: '0.9rem', color: '#6B665C', marginTop: '0.4rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
        {t.savingsGoalDesc}
      </p>

      {/* Target Amount Input & Presets */}
      <div className="savings-input-section">
        <label className="savings-input-label">
          {t.savingsTargetLabel}
        </label>
        <div className="savings-input-row">
          <div className="savings-input-wrapper">
            <span className="currency-prefix">₹</span>
            <input
              type="number"
              min="0"
              max="10000"
              step="50"
              value={targetBill}
              onChange={(e) => {
                const val = parseFloat(e.target.value) || 0;
                setTargetBill(val);
                if (val > 0 && gruhaEnrolled) setGruhaEnrolled(false);
              }}
              className="savings-number-input"
            />
          </div>
          <div className="savings-presets-row">
            {PRESETS.map((p) => {
              const isSelected = targetBill === p && !gruhaEnrolled;
              return (
                <button
                  key={p}
                  className={`savings-preset-btn ${isSelected ? 'active' : ''}`}
                  style={isSelected ? {
                    background: 'rgba(255, 77, 48, 0.15)',
                    color: '#181816',
                    border: '2px solid #FF4D30',
                    fontWeight: 800,
                    boxShadow: '0 2px 8px rgba(255, 77, 48, 0.25)'
                  } : {
                    color: '#181816'
                  }}
                  onClick={() => {
                    setGruhaEnrolled(false);
                    handlePresetClick(p);
                  }}
                >
                  ₹{p}
                </button>
              );
            })}
            <button
              className={`savings-preset-btn gruha-preset ${gruhaEnrolled && targetBill === 0 ? 'active' : ''}`}
              style={gruhaEnrolled && targetBill === 0 ? {
                background: 'rgba(45, 212, 146, 0.2)',
                color: '#15803d',
                border: '2px solid #2DD492',
                fontWeight: 800
              } : {
                color: '#181816'
              }}
              onClick={handleGruhaZeroClick}
            >
              ₹0 ({t.zeroBillBadge})
            </button>
          </div>
        </div>
      </div>

      {/* Goal Calculation Results */}
      {goalData && goalData.achievable && (
        <div className="savings-result-box">
          <div className="savings-budget-hero">
            <span className="savings-hero-label">
              <Zap size={18} />
              {t.savingsDailyBudgetLabel}
            </span>
            <div className="savings-hero-numbers">
              <span className="savings-hero-val">{goalData.daily_budget}</span>
              <span className="savings-hero-unit">{lang === 'te' ? 'యూనిట్లు / రోజు' : 'units / day'}</span>
            </div>
            <div className="savings-monthly-cap">
              {lang === 'te'
                ? `నెల మొత్తం బడ్జెట్: గరిష్టంగా ${goalData.max_units?.toFixed(0)} యూనిట్లు`
                : `Monthly consumption limit: max ${goalData.max_units?.toFixed(0)} units`}
            </div>
          </div>

          {/* Current vs Target Comparison Bar */}
          <div className="savings-progress-wrap">
            <div className="savings-progress-labels">
              <span style={{ color: '#6B665C', fontSize: '0.82rem' }}>
                {t.savingsCurrentDaily}: <strong>{currentDailyUnits.toFixed(1)} u/day</strong>
              </span>
              <span style={{ color: '#FF4D30', fontSize: '0.82rem', fontWeight: 700 }}>
                {t.savingsTargetDaily}: <strong>{goalData.daily_budget} u/day</strong>
              </span>
            </div>
            <div className="savings-bar-track">
              <div
                className="savings-bar-fill current"
                style={{ width: `${Math.min(100, (currentDailyUnits / Math.max(currentDailyUnits, goalData.daily_budget, 1)) * 100)}%` }}
              />
              <div
                className="savings-bar-fill budget"
                style={{ width: `${Math.min(100, (goalData.daily_budget / Math.max(currentDailyUnits, goalData.daily_budget, 1)) * 100)}%` }}
              />
            </div>
          </div>

          {/* Reduction Needed Advice */}
          {goalData.reduction_needed > 0 ? (
            <div className="savings-reduction-banner">
              <TrendingDown size={20} color="#FF4D30" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                <strong>{t.savingsReductionRequired}: </strong>
                <span>
                  {lang === 'te'
                    ? `రోజూ ${goalData.reduction_needed} యూనిట్లు (${goalData.reduction_pct}%) తగ్గించుకోవాలి.`
                    : `Reduce by ${goalData.reduction_needed} units/day (${goalData.reduction_pct}%).`}
                </span>
                <p style={{ fontSize: '0.82rem', color: '#6B665C', marginTop: '4px' }}>
                  💡 {t.savingsTip}
                </p>
              </div>
            </div>
          ) : (
            <div className="savings-on-track-banner">
              <CheckCircle2 size={20} color="#2DD492" style={{ flexShrink: 0 }} />
              <div>
                <strong>{t.savingsOnTrackTitle}</strong>
                <p style={{ fontSize: '0.84rem', margin: 0 }}>
                  {t.savingsOnTrackDesc}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Case when target is below minimum statutory charge */}
      {goalData && !goalData.achievable && (
        <div className="savings-unachievable-box">
          <AlertCircle size={20} color="#FF4D30" style={{ flexShrink: 0 }} />
          <div>
            <strong style={{ color: '#991b1b' }}>{t.savingsUnachievableTitle}</strong>
            <p style={{ fontSize: '0.85rem', color: '#7f1d1d', marginTop: '2px' }}>
              {lang === 'te' ? goalData.message_te : goalData.message_en}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
