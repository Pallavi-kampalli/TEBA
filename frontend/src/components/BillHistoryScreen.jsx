import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';
import { BillComparisonCard } from './BillComparisonCard';
import { SeasonalBaseline } from './SeasonalBaseline';

export function BillHistoryScreen({ lang, t, onSelectBill, currentBillData, consumptionHistory }) {
  // Simple past bills list with full i18n support
  const historyBills = [
    {
      id: 'tgspdcl_standard_142',
      month: t.months?.october2026 || 'October 2026',
      units: 142,
      days: 30,
      total: 640,
      badgeText: t.currentBillBadge,
      isZero: false
    },
    {
      id: 'tgspdcl_gruha_jyothi_195',
      month: t.months?.september2026 || 'September 2026',
      units: 195,
      days: 30,
      total: 0,
      badgeText: t.zeroBillBadge,
      isZero: true
    },
    {
      id: 'tgspdcl_prior_month_120',
      month: t.months?.august2026 || 'August 2026',
      units: 120,
      days: 28,
      total: 533,
      badgeText: t.paidBadge,
      isZero: false
    }
  ];

  return (
    <div>
      {/* 1. Redesigned Bill Comparison Section (Previous vs Current Month) */}
      <div style={{ marginBottom: '1.25rem' }}>
        <BillComparisonCard
          earlierBill={{
            month: t.months?.august2026 || 'August 2026',
            units: 120,
            days: 28,
            total: 533
          }}
          currentBill={{
            month: t.months?.october2026 || 'October 2026',
            units: 142,
            days: 30,
            total: 640
          }}
          lang={lang}
          t={t}
        />
      </div>

      {/* 2. Seasonal Baseline Comparison (Same Month Last Year) */}
      <div style={{ marginBottom: '1.25rem' }}>
        <SeasonalBaseline
          lang={lang}
          t={t}
          currentBill={currentBillData || {
            month: 'October 2026',
            units: 142,
            days: 30,
            total: 640,
            bill_date: '2026-10-15'
          }}
          history={consumptionHistory || []}
        />
      </div>

      {/* 3. Past Bills Record List */}
      <div className="friendly-card" style={{ padding: '1.4rem' }}>
        <h2 className="card-title-simple">
          <Calendar size={24} color="#0f766e" />
          <span>{t.historyTitle}</span>
        </h2>
        <p style={{ fontSize: '0.92rem', color: '#4b635c', marginBottom: '1.25rem', lineHeight: 1.5 }}>
          {t.historyDesc}
        </p>

        {/* Bill Cards List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {historyBills.map((b) => (
            <div
              key={b.id}
              className="history-card-item"
              onClick={() => onSelectBill(b.id)}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <strong style={{ fontSize: '1.1rem', color: '#132a24' }}>
                    {b.month}
                  </strong>
                  <span style={{
                    fontSize: '0.72rem', fontWeight: 700, padding: '2px 8px', borderRadius: '12px',
                    background: b.isZero ? '#ecfdf5' : '#f1f5f3',
                    color: b.isZero ? '#059669' : '#0f766e'
                  }}>
                    {b.badgeText}
                  </span>
                </div>

                <div style={{ fontSize: '0.88rem', color: '#64748b', marginTop: '4px', display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span>⚡ {b.units} {t.unitsSuffix}</span>
                  <span>•</span>
                  <span>📅 {b.days} {t.daysSuffix}</span>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: b.isZero ? '#059669' : '#0f766e' }}>
                  {b.isZero ? `₹0 (${t.zeroBillBadge})` : `₹${b.total}`}
                </div>
                <span style={{ fontSize: '0.78rem', color: '#0f766e', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '2px' }}>
                  <span>{t.viewDetails}</span>
                  <ArrowRight size={12} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
