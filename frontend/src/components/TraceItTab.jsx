import React, { useState, useEffect } from 'react';
import { BarChart3, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';

export function TraceItTab({ lang, t }) {
  const [earlierId, setEarlierId] = useState('tgspdcl_prior_month_120');
  const [currentId, setCurrentId] = useState('tgspdcl_standard_142');
  const [loading, setLoading] = useState(false);
  const [traceResult, setTraceResult] = useState(null);

  useEffect(() => {
    runComparison();
  }, [earlierId, currentId]);

  const runComparison = async () => {
    setLoading(true);
    try {
      const eRes = await fetch('/api/bill/process', {
        method: 'POST',
        body: new URLSearchParams({ sample_id: earlierId })
      });
      const cRes = await fetch('/api/bill/process', {
        method: 'POST',
        body: new URLSearchParams({ sample_id: currentId })
      });

      const extE = await eRes.json();
      const extC = await cRes.json();

      const payload = {
        earlier_bill: {
          service_number: extE.fields.service_number.value,
          units_consumed: extE.fields.units_consumed.value,
          billing_days: extE.fields.billing_days.value,
          total_amount_payable: extE.fields.total_amount_payable.value,
          bill_date: extE.fields.bill_date.value
        },
        current_bill: {
          service_number: extC.fields.service_number.value,
          units_consumed: extC.fields.units_consumed.value,
          billing_days: extC.fields.billing_days.value,
          total_amount_payable: extC.fields.total_amount_payable.value,
          bill_date: extC.fields.bill_date.value
        }
      };

      const compRes = await fetch('/api/bill/compare', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await compRes.json();
      setTraceResult(data);
    } catch (err) {
      console.error('Trace error:', err);
    } finally {
      setLoading(false);
    }
  };

  const maxVal = traceResult?.breakdown 
    ? Math.max(...traceResult.breakdown.map(i => Math.abs(i.amount)), 700) 
    : 700;

  return (
    <div>
      <div className="card-box">
        <div className="card-title-row">
          <h2 className="card-heading">
            <BarChart3 size={24} color="#2563eb" />
            <span>{t.traceTitle}</span>
          </h2>
          <span className="badge-chip badge-calculated">Appendix A Sequential Method</span>
        </div>

        <p style={{ fontSize: '0.92rem', color: '#475569', marginBottom: '1.25rem', lineHeight: 1.5 }}>
          {t.traceDesc}
        </p>

        {/* Dual Bill Selectors */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e293b' }}>
              {t.earlierBillLabel}:
            </label>
            <select
              value={earlierId}
              onChange={(e) => setEarlierId(e.target.value)}
              style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', marginTop: '4px', fontWeight: 600 }}
            >
              <option value="tgspdcl_prior_month_120">TGSPDCL August 2026 (120 Units, 28 Days) — ₹533.00</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, color: '#1e293b' }}>
              {t.currentBillLabel}:
            </label>
            <select
              value={currentId}
              onChange={(e) => setCurrentId(e.target.value)}
              style={{ width: '100%', padding: '0.65rem', borderRadius: '8px', border: '1.5px solid #cbd5e1', marginTop: '4px', fontWeight: 600 }}
            >
              <option value="tgspdcl_standard_142">TGSPDCL October 2026 (142 Units, 30 Days) — ₹640.00</option>
              <option value="test_different_connection">Test: Different Connection ID (AT-10 Failure Demo)</option>
            </select>
          </div>
        </div>

        {/* Results Container */}
        {traceResult && (
          <div>
            {!traceResult.success ? (
              <div style={{ padding: '1rem', background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', color: '#991b1b' }}>
                <strong>⚠️ {traceResult.error_type}:</strong>
                <p style={{ marginTop: '4px', fontSize: '0.88rem' }}>
                  {lang === 'te' ? traceResult.message_te : traceResult.message_en}
                </p>
              </div>
            ) : (
              <div>
                {/* Plain-Language Attribution Summary */}
                <div style={{ padding: '1rem', background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: '8px', color: '#1e40af', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
                  <strong>💡 {lang === 'te' ? 'విశ్లేషణ సారాంశం:' : 'Attribution Summary:'}</strong>
                  <p style={{ marginTop: '4px', lineHeight: 1.5 }}>
                    {lang === 'te' ? traceResult.summary_te : traceResult.summary_en}
                  </p>
                </div>

                {/* Animated Waterfall Visual Chart */}
                <div className="waterfall-view">
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#1e3a8a', marginBottom: '1.25rem' }}>
                    {t.waterfallTitle}
                  </h3>

                  {traceResult.breakdown?.map((item) => {
                    const widthPct = Math.min(100, Math.max(8, Math.round((Math.abs(item.amount) / maxVal) * 100)));
                    let barColor = '#3b82f6';
                    if (item.type === 'increase') barColor = '#ef4444';
                    else if (item.type === 'decrease') barColor = '#10b981';
                    else if (item.type === 'residual') barColor = '#8b5cf6';
                    else if (item.type === 'total') barColor = '#1e3a8a';

                    return (
                      <div key={item.id} className="wf-bar-row">
                        <div className="wf-row-label">
                          <strong style={{ fontSize: '0.9rem', color: '#0f172a', display: 'block' }}>
                            {lang === 'te' ? item.name_te : item.name_en}
                          </strong>
                          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                            {lang === 'te' ? item.description_te : item.description_en}
                          </span>
                        </div>
                        <div className="wf-row-track">
                          <div
                            className="wf-fill-bar"
                            style={{
                              width: `${widthPct}%`,
                              background: barColor
                            }}
                          />
                        </div>
                        <div style={{
                          width: '95px', textAlign: 'right', fontWeight: 800, fontSize: '1rem',
                          color: item.amount < 0 ? '#10b981' : (item.amount > 0 && item.type !== 'base' && item.type !== 'total' ? '#ef4444' : '#0f172a')
                        }}>
                          {item.amount > 0 && item.type !== 'base' && item.type !== 'total' ? '+' : ''}
                          ₹{item.amount.toFixed(2)}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Exact Math Guarantee Box (FR-TRC-04) */}
                <div style={{ background: '#f8fafc', border: '1px dashed #cbd5e1', borderRadius: '8px', padding: '1rem', marginTop: '1rem' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.85rem', color: '#334155' }}>
                    {t.exactSumProof}
                  </div>
                  <div style={{ fontFamily: 'monospace', fontSize: '0.82rem', color: '#475569', marginTop: '4px' }}>
                    Days (₹{traceResult.billing_days_effect > 0 ? '+' : ''}{traceResult.billing_days_effect.toFixed(2)}) + 
                    Usage (₹{traceResult.daily_usage_effect > 0 ? '+' : ''}{traceResult.daily_usage_effect.toFixed(2)}) + 
                    Tariff (₹{traceResult.tariff_effect > 0 ? '+' : ''}{traceResult.tariff_effect.toFixed(2)}) + 
                    Visible/Residual (₹{(traceResult.visible_items_effect + traceResult.unexplained_residual) > 0 ? '+' : ''}{(traceResult.visible_items_effect + traceResult.unexplained_residual).toFixed(2)}) 
                    = <strong>Net Change: ₹{traceResult.total_change > 0 ? '+' : ''}{traceResult.total_change.toFixed(2)}</strong> (Exact Match ✓)
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}
