import React, { useState, useEffect } from 'react';
import { CheckCircle2, Play, RefreshCw, ShieldCheck, AlertCircle } from 'lucide-react';

export function AcceptanceTestsTab({ lang, t }) {
  const [running, setRunning] = useState(false);
  const [report, setReport] = useState(null);

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    setRunning(true);
    try {
      const res = await fetch('/api/acceptance-tests');
      const data = await res.json();
      setReport(data);
    } catch (err) {
      console.error('Acceptance tests error:', err);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div>
      <div className="card-box">
        <div className="card-title-row">
          <h2 className="card-heading">
            <ShieldCheck size={24} color="#15803d" />
            <span>{t.atTitle}</span>
          </h2>
          <button
            onClick={fetchTests}
            disabled={running}
            className="btn-act btn-primary"
            style={{ padding: '0.45rem 1rem', fontSize: '0.85rem' }}
          >
            {running ? <RefreshCw size={16} className="animating" /> : <Play size={16} />}
            <span>{running ? (lang === 'te' ? 'పరీక్షిస్తోంది...' : 'Testing...') : t.runAllBtn}</span>
          </button>
        </div>

        <p style={{ fontSize: '0.92rem', color: '#475569', marginBottom: '1.25rem', lineHeight: 1.5 }}>
          {t.atDesc}
        </p>

        {/* Pass Rate & Metric Cards */}
        {report && (
          <div>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '180px', padding: '1rem', background: '#f0fdf4', border: '1px solid #86efac', borderRadius: '10px' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#166534' }}>
                  {t.passRateLabel}
                </span>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#15803d', marginTop: '2px' }}>
                  {report.pass_rate_percent}%
                </div>
              </div>

              <div style={{ flex: 1, minWidth: '180px', padding: '1rem', background: '#eff6ff', border: '1px solid #93c5fd', borderRadius: '10px' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#1e40af' }}>
                  {t.testsRunLabel}
                </span>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#1d4ed8', marginTop: '2px' }}>
                  {report.passed_tests} / {report.total_tests}
                </div>
              </div>
            </div>

            {/* Test Results Table */}
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
              <thead>
                <tr style={{ background: '#f8fafc', borderBottom: '2px solid #cbd5e1' }}>
                  <th style={{ padding: '0.75rem', textAlign: 'left', width: '80px' }}>ID</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left', width: '250px' }}>{lang === 'te' ? 'పరీక్ష పేరు' : 'Test Name'}</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left', width: '90px' }}>{lang === 'te' ? 'ఫలితం' : 'Status'}</th>
                  <th style={{ padding: '0.75rem', textAlign: 'left' }}>{lang === 'te' ? 'ధ్రువీకరణ వివరాలు' : 'Verification Details'}</th>
                </tr>
              </thead>
              <tbody>
                {report.results?.map((r) => (
                  <tr key={r.id} style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: '0.75rem', fontWeight: 800, color: '#1e3a8a' }}>{r.id}</td>
                    <td style={{ padding: '0.75rem', fontWeight: 700, color: '#0f172a' }}>{r.name}</td>
                    <td style={{ padding: '0.75rem' }}>
                      <span className={`badge-chip ${r.passed ? 'badge-verified' : 'badge-error'}`}>
                        {r.passed ? '✓ PASS' : '✗ FAIL'}
                      </span>
                    </td>
                    <td style={{ padding: '0.75rem', color: '#475569', fontSize: '0.82rem', lineHeight: 1.4 }}>
                      {r.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        )}

      </div>
    </div>
  );
}
