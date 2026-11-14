import React from 'react';
import { BarChart3, Sparkles, TrendingUp, TrendingDown, Minus, Info, HelpCircle } from 'lucide-react';

export function MonthlyConsumptionChart({ 
  history = [], 
  forecastData = null, 
  lang = 'te', 
  t 
}) {
  // If fewer than 2 cycles available, cannot forecast reliably
  const canForecast = forecastData?.can_forecast === true && Boolean(forecastData?.range?.units?.central);
  const estimatedUnits = canForecast 
    ? Math.round(forecastData.range.units.central) 
    : (forecastData?.estimated_units || null);

  // Compute max units for bar height scaling (minimum 200 units ceiling for consistency)
  const actualUnitValues = history.map(h => Number(h.units || h.units_consumed || 0));
  const maxUnits = Math.max(200, ...actualUnitValues, estimatedUnits || 0);

  // Compute consumption trend based on actual data
  const numCycles = history.length;
  let trendType = 'stable'; // 'increasing' | 'decreasing' | 'stable'
  let avgDailyUnits = 0;

  if (numCycles >= 2) {
    const latestUnits = actualUnitValues[numCycles - 1];
    const prevUnits = actualUnitValues[numCycles - 2];
    const diffPct = ((latestUnits - prevUnits) / (prevUnits || 1)) * 100;

    if (diffPct > 4) {
      trendType = 'increasing';
    } else if (diffPct < -4) {
      trendType = 'decreasing';
    } else {
      trendType = 'stable';
    }

    // Average daily consumption across recorded cycles
    const totalUnits = actualUnitValues.reduce((acc, v) => acc + v, 0);
    const totalDays = history.reduce((acc, h) => acc + (Number(h.days || h.billing_days || 30)), 0);
    avgDailyUnits = totalDays > 0 ? (totalUnits / totalDays).toFixed(1) : 4.5;
  }

  // Format short month label
  const formatMonth = (mStr, idx) => {
    if (!mStr) return `Cycle ${idx + 1}`;
    // If string like "October 2026", shorten to "Oct"
    const parts = mStr.split(' ');
    if (parts.length >= 2) {
      const shortM = parts[0].substring(0, 3);
      const shortY = parts[1].substring(2);
      return `${shortM} '${shortY}`;
    }
    return mStr;
  };

  return (
    <div className="consumption-history-container">
      {/* Chart Top Header & Legend */}
      <div className="history-header-row">
        <div className="history-title-wrap">
          <div className="history-icon-bubble">
            <BarChart3 size={22} />
          </div>
          <div>
            <h3 className="history-card-title">{t.monthlyHistoryTitle}</h3>
            <p className="history-card-sub">{t.monthlyHistorySub}</p>
          </div>
        </div>

        {/* Legend */}
        <div className="history-legend-pill" role="note" aria-label="Chart Legend">
          <div className="legend-item">
            <span className="legend-swatch actual-swatch" />
            <span className="legend-text">{t.actualLegend}</span>
          </div>
          <div className="legend-item">
            <span className="legend-swatch estimated-swatch" />
            <span className="legend-text">{t.estimatedLegend}</span>
          </div>
        </div>
      </div>

      {/* Main Vertical Bar Chart */}
      <div className="history-chart-area">
        <div className="bars-flex-track">
          {history.map((cycle, idx) => {
            const unitsVal = Number(cycle.units || cycle.units_consumed || 0);
            const isLatest = idx === history.length - 1;
            const heightPct = Math.max(12, Math.round((unitsVal / maxUnits) * 100));

            return (
              <div key={cycle.id || idx} className={`history-bar-col ${isLatest ? 'latest-cycle' : ''}`}>
                <div className="bar-top-value">
                  {unitsVal}
                  <span className="bar-unit-tag">kWh</span>
                </div>

                <div className="bar-track-outer">
                  <div
                    className={`bar-fill-inner ${isLatest ? 'fill-latest' : 'fill-regular'}`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>

                <div className="bar-bottom-label">
                  <span className="month-name-text">
                    {formatMonth(cycle.month, idx)}
                  </span>
                  {isLatest && (
                    <span className="latest-badge-micro">
                      {lang === 'te' ? 'తాజా' : 'Latest'}
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {/* NEXT Billing Cycle (Dashed Outlined Bar) */}
          <div className="history-bar-col next-cycle-col">
            <div className="bar-top-value next-value">
              {canForecast ? (
                <>
                  ~{estimatedUnits}
                  <span className="bar-unit-tag">kWh</span>
                </>
              ) : (
                <span className="no-estimate-tag" title={t.notEnoughHistoryToEstimate}>
                  ~
                </span>
              )}
            </div>

            <div className="bar-track-outer next-track-outer">
              {canForecast ? (
                <div
                  className="bar-fill-inner fill-next-dashed"
                  style={{ height: `${Math.max(12, Math.round((estimatedUnits / maxUnits) * 100))}%` }}
                />
              ) : (
                <div className="bar-fill-inner empty-next-placeholder" />
              )}
            </div>

            <div className="bar-bottom-label">
              <span className="month-name-text next-pill-text">
                <Sparkles size={11} className="inline-icon-micro" />
                {t.nextCycleLabel}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Understand Your Usage (AI Explanation Section) */}
      <div className="understand-usage-box">
        <div className="usage-box-header">
          <div className="trend-icon-wrap">
            {trendType === 'increasing' && <TrendingUp size={18} color="#d97706" />}
            {trendType === 'decreasing' && <TrendingDown size={18} color="#059669" />}
            {trendType === 'stable' && <Minus size={18} color="#0284c7" />}
          </div>
          <h4 className="usage-box-title">{t.understandUsageTitle}</h4>
          {avgDailyUnits > 0 && (
            <span className="daily-avg-pill">
              {t.dailyAverageUsage}: <strong>{avgDailyUnits} kWh/{lang === 'te' ? 'రోజు' : 'day'}</strong>
            </span>
          )}
        </div>

        <p className="usage-explanation-text">
          {trendType === 'increasing' && t.trendIncreasing}
          {trendType === 'decreasing' && t.trendDecreasing}
          {trendType === 'stable' && t.trendStable}
        </p>

        {!canForecast && (
          <div className="insufficient-history-note">
            <Info size={14} className="flex-shrink-0" />
            <span>{t.notEnoughHistoryToEstimate}</span>
          </div>
        )}
      </div>
    </div>
  );
}
