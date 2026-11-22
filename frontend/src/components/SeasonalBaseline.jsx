import React, { useState, useEffect } from 'react';
import { Sun, CloudRain, Snowflake, Leaf, Calendar, TrendingUp, TrendingDown, Info, Sparkles } from 'lucide-react';

const SEASON_ICONS = {
  summer: Sun,
  monsoon: CloudRain,
  post_monsoon: Leaf,
  winter: Snowflake,
  general: Calendar,
};

export function SeasonalBaseline({ lang, t, currentBill, history = [] }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [useSample, setUseSample] = useState(false);

  useEffect(() => {
    fetchBaseline();
  }, [currentBill, history, useSample]);

  const fetchBaseline = async () => {
    setLoading(true);
    try {
      const payloadCurrent = currentBill ? {
        units_consumed: Number(currentBill.fields?.units_consumed?.value ?? currentBill.units ?? 142),
        billing_days: Number(currentBill.fields?.billing_days?.value ?? currentBill.days ?? 30),
        total_amount_payable: Number(currentBill.calculation?.grand_computed_total ?? currentBill.total ?? 640),
        bill_date: currentBill.fields?.bill_date?.value ?? currentBill.bill_date ?? '2026-10-15',
        month: currentBill.month ?? 'October 2026',
      } : {
        units_consumed: 142,
        billing_days: 30,
        total_amount_payable: 640,
        bill_date: '2026-10-15',
        month: 'October 2026',
      };

      const res = await fetch('/api/bill/seasonal-compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          current_bill: payloadCurrent,
          history: history,
          use_mock_if_missing: useSample,
        }),
      });
      const result = await res.json();
      setData(result);
    } catch (err) {
      console.error('Seasonal baseline comparison failed:', err);
    } finally {
      setLoading(false);
    }
  };

  if (!data) return null;

  const SeasonIcon = SEASON_ICONS[data.season_info?.season_key] || Calendar;

  return (
    <div className="friendly-card seasonal-baseline-card" style={{ padding: '1.4rem' }}>
      <div className="seasonal-header-row">
        <h2 className="card-title-simple" style={{ marginBottom: 0 }}>
          <SeasonIcon size={22} color="#FF4D30" />
          <span>{t.seasonalTitle}</span>
        </h2>
        {data.has_baseline && (
          <span className="seasonal-badge">
            {lang === 'te' ? data.season_info?.season_name_te : data.season_info?.season_name_en}
          </span>
        )}
      </div>

      <p style={{ fontSize: '0.9rem', color: '#6B665C', marginTop: '0.4rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
        {t.seasonalDesc}
      </p>

      {/* Case 1: Baseline Exists (or Sample Enabled) */}
      {data.has_baseline ? (
        <div>
          {/* Comparison Grid */}
          <div className="seasonal-compare-grid">
            {/* Last Year */}
            <div className="seasonal-month-col baseline-col">
              <span className="seasonal-col-tag">{t.seasonalLastYear}</span>
              <strong className="seasonal-col-title">
                {lang === 'te' ? data.baseline.month_label_te : data.baseline.month_label_en}
              </strong>
              <div className="seasonal-units-val">
                {data.baseline.units.toFixed(0)} <span className="seasonal-unit-sub">{t.unitsSuffix}</span>
              </div>
              <div className="seasonal-amount-sub">
                ₹{data.baseline.total.toFixed(0)}
              </div>
              <div className="seasonal-daily-sub">
                ~{data.baseline.daily_avg.toFixed(1)} {lang === 'te' ? 'యూ/రోజు' : 'u/day'}
              </div>
            </div>

            {/* VS Divider */}
            <div className="seasonal-vs-divider">
              <div className="seasonal-diff-circle">
                {data.comparison.is_higher ? (
                  <TrendingUp size={18} color="#FF4D30" />
                ) : data.comparison.is_lower ? (
                  <TrendingDown size={18} color="#2DD492" />
                ) : (
                  <span>=</span>
                )}
              </div>
              <span className={`seasonal-diff-tag ${data.comparison.is_lower ? 'saving' : 'increase'}`}>
                {data.comparison.units_pct_change > 0 ? `+${data.comparison.units_pct_change}%` : `${data.comparison.units_pct_change}%`}
              </span>
            </div>

            {/* Current Year */}
            <div className="seasonal-month-col current-col">
              <span className="seasonal-col-tag active">{t.seasonalThisYear}</span>
              <strong className="seasonal-col-title">
                {lang === 'te' ? data.current.month_label_te : data.current.month_label_en}
              </strong>
              <div className="seasonal-units-val">
                {data.current.units.toFixed(0)} <span className="seasonal-unit-sub">{t.unitsSuffix}</span>
              </div>
              <div className="seasonal-amount-sub">
                ₹{data.current.total.toFixed(0)}
              </div>
              <div className="seasonal-daily-sub">
                ~{data.current.daily_avg.toFixed(1)} {lang === 'te' ? 'యూ/రోజు' : 'u/day'}
              </div>
            </div>
          </div>

          {/* Explanation Banner */}
          <div className="seasonal-summary-box">
            <p className="seasonal-summary-text">
              {lang === 'te' ? data.summary_te : data.summary_en}
            </p>
            <p className="seasonal-insight-text">
              💡 {lang === 'te' ? data.season_info?.season_insight_te : data.season_info?.season_insight_en}
            </p>
          </div>

          {data.is_simulated && (
            <div className="seasonal-simulated-notice">
              <Sparkles size={14} color="#7D7565" />
              <span>{t.seasonalSimulatedNotice}</span>
            </div>
          )}
        </div>
      ) : (
        /* Case 2: No Baseline in History */
        <div className="seasonal-empty-box">
          <Info size={28} color="#D5C4A1" style={{ margin: '0 auto 0.5rem' }} />
          <h4 style={{ fontSize: '1rem', fontWeight: 700, color: '#181816', marginBottom: '0.35rem' }}>
            {t.seasonalNoHistoryTitle}
          </h4>
          <p style={{ fontSize: '0.85rem', color: '#6B665C', marginBottom: '1rem', lineHeight: 1.4 }}>
            {lang === 'te' ? data.message_te : data.message_en}
          </p>
          <button
            onClick={() => setUseSample(true)}
            className="seasonal-sample-btn"
          >
            <Sparkles size={16} />
            <span>{t.seasonalEnableSampleBtn}</span>
          </button>
        </div>
      )}
    </div>
  );
}
