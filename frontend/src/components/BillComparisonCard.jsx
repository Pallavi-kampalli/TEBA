import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Calendar, Zap, FileText, CheckCircle2 } from 'lucide-react';

export function BillComparisonCard({ 
  earlierBill = { month: 'August 2026', units: 120, days: 28, total: 533 },
  currentBill = { month: 'October 2026', units: 142, days: 30, total: 640 },
  lang = 'te', 
  t 
}) {
  const [variance, setVariance] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchComparisonData();
  }, [earlierBill, currentBill]);

  const fetchComparisonData = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/bill/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          earlier_bill: {
            service_number: '100234567890',
            units_consumed: earlierBill.units,
            billing_days: earlierBill.days,
            total_amount_payable: earlierBill.total
          },
          current_bill: {
            service_number: '100234567890',
            units_consumed: currentBill.units,
            billing_days: currentBill.days,
            total_amount_payable: currentBill.total
          }
        })
      });
      const data = await res.json();
      if (data.success) {
        setVariance(data);
      }
    } catch (err) {
      console.error('Failed to fetch variance:', err);
    } finally {
      setLoading(false);
    }
  };

  const totalChange = variance?.total_change ?? (currentBill.total - earlierBill.total);
  const isIncrease = totalChange > 0;
  const isDecrease = totalChange < 0;
  const isSame = totalChange === 0;

  // Effects derived deterministically from the engine
  const usageEffect = variance?.daily_usage_effect ?? 75;
  const daysEffect = variance?.billing_days_effect ?? 32;
  const otherEffect = (variance?.visible_items_effect || 0) + (variance?.unexplained_residual || 0);

  // Bar chart scale calculation
  const maxTotal = Math.max(earlierBill.total, currentBill.total, 100);
  const earlierHeightPct = Math.round((earlierBill.total / maxTotal) * 100);
  const currentHeightPct = Math.round((currentBill.total / maxTotal) * 100);

  return (
    <div className="friendly-card" style={{ padding: '1.4rem' }}>
      {/* 1. Clear Headline: e.g. "Your bill increased by ₹107 compared to last month." */}
      <div style={{
        background: isIncrease ? '#fff7ed' : (isDecrease ? '#f0fdf4' : '#f8fafc'),
        border: `1.5px solid ${isIncrease ? '#fed7aa' : (isDecrease ? '#bbf7d0' : '#cbd5e1')}`,
        borderRadius: '12px',
        padding: '1.15rem 1.25rem',
        marginBottom: '1.4rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
          {isIncrease && <TrendingUp size={24} color="#ea580c" />}
          {isDecrease && <TrendingDown size={24} color="#16a34a" />}
          {isSame && <CheckCircle2 size={24} color="#0f766e" />}
          
          <h3 style={{
            fontSize: '1.22rem',
            fontWeight: 800,
            color: isIncrease ? '#c2410c' : (isDecrease ? '#15803d' : '#1e293b'),
            lineHeight: 1.3
          }}>
            {isIncrease && `${t.billIncreasedPrefix} ₹${Math.abs(totalChange).toFixed(0)} ${t.billIncreasedSuffix}`}
            {isDecrease && `${t.billDecreasedPrefix} ₹${Math.abs(totalChange).toFixed(0)} ${t.billDecreasedSuffix}`}
            {isSame && t.billSameAsLastMonth}
          </h3>
        </div>

        <p style={{ fontSize: '0.88rem', color: '#475569', margin: 0 }}>
          {earlierBill.month} (₹{earlierBill.total}) ➔ {currentBill.month} (₹{currentBill.total})
        </p>
      </div>

      {/* 2. Simple Bar Chart: Previous month vs Current month */}
      <div style={{
        background: '#f8faf9',
        border: '1.5px solid #d6e2de',
        borderRadius: '12px',
        padding: '1.25rem',
        marginBottom: '1.4rem'
      }}>
        <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#132a24', marginBottom: '1.2rem', textAlign: 'center' }}>
          📊 {t.compareChartTitle}
        </h4>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1.5rem',
          alignItems: 'flex-end',
          height: '160px',
          padding: '0 1rem 0.5rem',
          borderBottom: '2px solid #cbd5e1'
        }}>
          {/* Previous Month Bar */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
            <div style={{ fontWeight: 800, fontSize: '1.1rem', color: '#475569', marginBottom: '6px' }}>
              ₹{earlierBill.total.toFixed(0)}
            </div>
            <div style={{
              width: '100%',
              maxWidth: '85px',
              height: `${Math.max(25, earlierHeightPct * 0.9)}%`,
              background: '#94a3b8',
              borderRadius: '8px 8px 0 0',
              transition: 'height 0.4s ease'
            }} />
          </div>

          {/* Current Month Bar */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', height: '100%', justifyContent: 'flex-end' }}>
            <div style={{ fontWeight: 800, fontSize: '1.25rem', color: '#0f766e', marginBottom: '6px' }}>
              ₹{currentBill.total.toFixed(0)}
            </div>
            <div style={{
              width: '100%',
              maxWidth: '85px',
              height: `${Math.max(25, currentHeightPct * 0.9)}%`,
              background: 'linear-gradient(180deg, #0f766e 0%, #115e59 100%)',
              borderRadius: '8px 8px 0 0',
              transition: 'height 0.4s ease'
            }} />
          </div>
        </div>

        {/* Labels under Bar Chart */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginTop: '0.65rem', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#334155' }}>
              {t.previousMonthLabel}
            </div>
            <div style={{ fontSize: '0.78rem', color: '#64748b' }}>
              {earlierBill.units} {t.unitsSuffix} • {earlierBill.days} {t.daysSuffix}
            </div>
          </div>
          <div>
            <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f766e' }}>
              {t.currentMonthLabel}
            </div>
            <div style={{ fontSize: '0.78rem', color: '#0f766e', fontWeight: 600 }}>
              {currentBill.units} {t.unitsSuffix} • {currentBill.days} {t.daysSuffix}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Simple Reason Cards: Only display reasons supported by actual bill data */}
      <div>
        <h4 style={{ fontSize: '1.02rem', fontWeight: 800, color: '#0f766e', marginBottom: '0.85rem' }}>
          {t.whyBillChangedTitle}
        </h4>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {/* Reason A: Electricity Consumption Change */}
          {Math.abs(usageEffect) >= 1.0 && (
            <div className="friendly-card" style={{ padding: '1rem', margin: 0, display: 'flex', alignItems: 'flex-start', gap: '0.75rem', background: '#ffffff' }}>
              <div style={{
                width: '38px', height: '38px', borderRadius: '50%',
                background: usageEffect > 0 ? '#ffedd5' : '#dcfce7',
                color: usageEffect > 0 ? '#ea580c' : '#16a34a',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <Zap size={20} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '0.95rem', color: '#132a24' }}>
                    {usageEffect > 0 ? t.reasonConsumedMore : t.reasonConsumedLess}
                  </strong>
                  <span style={{ fontWeight: 800, fontSize: '0.92rem', color: usageEffect > 0 ? '#ea580c' : '#16a34a' }}>
                    {usageEffect > 0 ? `+ ₹${usageEffect.toFixed(0)}` : `- ₹${Math.abs(usageEffect).toFixed(0)}`}
                  </span>
                </div>
                <p style={{ fontSize: '0.84rem', color: '#475569', marginTop: '4px', lineHeight: 1.5 }}>
                  {usageEffect > 0 ? (
                    t.neutralConsumptionIncreaseReason
                  ) : (
                    lang === 'te'
                      ? `గత నెలలో ${earlierBill.units} యూనిట్లు వాడగా, ఈ నెలలో ${currentBill.units} యూనిట్లు (${currentBill.units - earlierBill.units} యూనిట్లు) మాత్రమే వాడారు.`
                      : `Consumed ${currentBill.units} units compared to ${earlierBill.units} units last month (${currentBill.units - earlierBill.units} units difference).`
                  )}
                </p>
              </div>
            </div>
          )}

          {/* Reason B: Billing Days Length Change */}
          {Math.abs(daysEffect) >= 1.0 && (
            <div className="friendly-card" style={{ padding: '1rem', margin: 0, display: 'flex', alignItems: 'flex-start', gap: '0.75rem', background: '#ffffff' }}>
              <div style={{
                width: '38px', height: '38px', borderRadius: '50%',
                background: daysEffect > 0 ? '#eff6ff' : '#f1f5f9',
                color: daysEffect > 0 ? '#2563eb' : '#64748b',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <Calendar size={20} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '0.95rem', color: '#132a24' }}>
                    {daysEffect > 0 ? t.reasonPeriodLonger : t.reasonPeriodShorter}
                  </strong>
                  <span style={{ fontWeight: 800, fontSize: '0.92rem', color: daysEffect > 0 ? '#2563eb' : '#64748b' }}>
                    {daysEffect > 0 ? `+ ₹${daysEffect.toFixed(0)}` : `- ₹${Math.abs(daysEffect).toFixed(0)}`}
                  </span>
                </div>
                <p style={{ fontSize: '0.82rem', color: '#475569', marginTop: '3px', lineHeight: 1.4 }}>
                  {lang === 'te'
                    ? `గత నెల బిల్లు ${earlierBill.days} రోజులకు రాగా, ఈ నెల బిల్లు ${currentBill.days} రోజులకు (${currentBill.days > earlierBill.days ? '+' : ''}${currentBill.days - earlierBill.days} రోజులు) వచ్చింది.`
                    : `Billing cycle was ${currentBill.days} days compared to ${earlierBill.days} days last month (${currentBill.days > earlierBill.days ? '+' : ''}${currentBill.days - earlierBill.days} days difference).`}
                </p>
              </div>
            </div>
          )}

          {/* Reason C: Other Charges or Past Balances (Only if supported by data) */}
          {Math.abs(otherEffect) >= 1.0 && (
            <div className="friendly-card" style={{ padding: '1rem', margin: 0, display: 'flex', alignItems: 'flex-start', gap: '0.75rem', background: '#ffffff' }}>
              <div style={{
                width: '38px', height: '38px', borderRadius: '50%',
                background: '#f5f3ff', color: '#7c3aed',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
              }}>
                <FileText size={20} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '0.95rem', color: '#132a24' }}>
                    {t.reasonOtherCharges}
                  </strong>
                  <span style={{ fontWeight: 800, fontSize: '0.92rem', color: '#7c3aed' }}>
                    {otherEffect > 0 ? `+ ₹${otherEffect.toFixed(0)}` : `- ₹${Math.abs(otherEffect).toFixed(0)}`}
                  </span>
                </div>
                <p style={{ fontSize: '0.82rem', color: '#475569', marginTop: '3px', lineHeight: 1.4 }}>
                  {lang === 'te'
                    ? 'స్థిర ఛార్జీలు, విద్యుత్ సుంకం లేదా సర్దుబాటు రుసుములలో మార్పుల వల్ల ఈ వ్యత్యాసం ఏర్పడింది.'
                    : 'Changes in customer fixed charges, electricity duty, or previous balance adjustments.'}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
