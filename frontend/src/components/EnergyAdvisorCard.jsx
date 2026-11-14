import React, { useState, useEffect } from 'react';
import { Sparkles, Sliders, Check, Info, ShieldCheck, HelpCircle } from 'lucide-react';

export function EnergyAdvisorCard({ 
  lang = 'te', 
  t, 
  currentUnits = 142 
}) {
  // 1. Household Appliance Profile State (Stored in localStorage)
  const [selectedAppliances, setSelectedAppliances] = useState(() => {
    try {
      const saved = localStorage.getItem('teba_appliance_profile');
      return saved ? JSON.parse(saved) : ['fridge', 'pump', 'continuous'];
    } catch {
      return ['fridge', 'pump', 'continuous'];
    }
  });

  const [usageLevels, setUsageLevels] = useState(() => {
    try {
      const saved = localStorage.getItem('teba_appliance_usage');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // 2. Hypothetical Energy-Saving Scenario State
  const [reductionPct, setReductionPct] = useState(15);
  const [scenarioResult, setScenarioResult] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // Available Major Household Appliances
  const applianceList = [
    { id: 'ac', icon: '❄️', name: t.applianceAc },
    { id: 'fridge', icon: '🧊', name: t.applianceFridge },
    { id: 'geyser', icon: '♨️', name: t.applianceGeyser },
    { id: 'pump', icon: '💧', name: t.appliancePump },
    { id: 'washing_machine', icon: '🧺', name: t.applianceWashingMachine },
    { id: 'inverter', icon: '🔋', name: t.applianceInverter },
    { id: 'continuous', icon: '📺', name: t.applianceContinuous },
  ];

  // Persist appliance profile
  useEffect(() => {
    try {
      localStorage.setItem('teba_appliance_profile', JSON.stringify(selectedAppliances));
      localStorage.setItem('teba_appliance_usage', JSON.stringify(usageLevels));
    } catch (e) {
      console.warn('Storage error:', e);
    }
  }, [selectedAppliances, usageLevels]);

  // Recalculate hypothetical scenario with deterministic tariff engine
  useEffect(() => {
    recomputeHypotheticalScenario(reductionPct);
  }, [reductionPct, currentUnits]);

  const toggleAppliance = (id) => {
    if (selectedAppliances.includes(id)) {
      setSelectedAppliances(selectedAppliances.filter(a => a !== id));
    } else {
      setSelectedAppliances([...selectedAppliances, id]);
    }
  };

  const setApplianceUsage = (id, level) => {
    setUsageLevels(prev => ({
      ...prev,
      [id]: level
    }));
  };

  const recomputeHypotheticalScenario = async (pct) => {
    setIsCalculating(true);
    try {
      const baseDaily = (currentUnits || 142) / 30.0;
      const res = await fetch('/api/bill/scenario', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          base_daily_units: baseDaily,
          percentage_change: -Math.abs(pct),
          billing_days: 30,
          gruha_jyothi_enrolled: false
        })
      });
      const data = await res.json();
      setScenarioResult(data);
    } catch (err) {
      console.error('Scenario calculation error:', err);
    } finally {
      setIsCalculating(false);
    }
  };

  const actualUnits = currentUnits || 142;
  const hypotheticalUnits = scenarioResult?.simulated_units ? Math.round(scenarioResult.simulated_units) : Math.round(actualUnits * (1 - reductionPct / 100));
  const unitsSaved = Math.max(0, actualUnits - hypotheticalUnits);
  const recalculatedBill = scenarioResult?.simulated_bill ? Math.round(scenarioResult.simulated_bill) : 533;
  const estimatedRupeeSavings = scenarioResult?.estimated_savings_or_cost ? Math.round(scenarioResult.estimated_savings_or_cost) : 107;

  return (
    <div className="friendly-card" style={{ padding: '1.4rem', border: '1.5px solid #d6e2de' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
        <div style={{
          width: '38px', height: '38px', borderRadius: '50%', background: '#fef3c7',
          color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
        }}>
          <Sparkles size={22} />
        </div>
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#0f766e', lineHeight: 1.2 }}>
            {t.advisorTitle}
          </h3>
        </div>
      </div>

      <p style={{ fontSize: '0.92rem', color: '#475569', marginBottom: '1.25rem', lineHeight: 1.5 }}>
        {t.advisorSubtitle}
      </p>

      {/* 1. Household Appliance Selection Grid */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: '#132a24', marginBottom: '0.5rem' }}>
          {t.selectAppliancesTitle}
        </h4>
        <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '0.85rem' }}>
          {t.applianceOptionalHint}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.65rem' }}>
          {applianceList.map(app => {
            const isSelected = selectedAppliances.includes(app.id);
            const currentLevel = usageLevels[app.id] || 'medium';

            return (
              <div
                key={app.id}
                style={{
                  border: `1.5px solid ${isSelected ? '#0f766e' : '#cbd5e1'}`,
                  borderRadius: '10px',
                  background: isSelected ? '#f0fdfa' : '#ffffff',
                  padding: '0.75rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s ease'
                }}
                onClick={() => toggleAppliance(app.id)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '1.2rem' }}>{app.icon}</span>
                    <strong style={{ fontSize: '0.86rem', color: '#1e293b' }}>
                      {app.name}
                    </strong>
                  </div>
                  <div style={{
                    width: '18px', height: '18px', borderRadius: '4px',
                    border: `1.5px solid ${isSelected ? '#0f766e' : '#cbd5e1'}`,
                    background: isSelected ? '#0f766e' : '#ffffff',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffffff'
                  }}>
                    {isSelected && <Check size={14} />}
                  </div>
                </div>

                {/* Optional Usage Pills (Only when appliance is selected, no technical specs required) */}
                {isSelected && (
                  <div 
                    style={{ display: 'flex', gap: '4px', marginTop: '0.5rem', paddingTop: '0.4rem', borderTop: '1px dashed #cbd5e1' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => setApplianceUsage(app.id, 'low')}
                      style={{
                        flex: 1, padding: '2px 4px', fontSize: '0.68rem', borderRadius: '4px', border: 'none',
                        background: currentLevel === 'low' ? '#0f766e' : '#e2e8f0',
                        color: currentLevel === 'low' ? '#ffffff' : '#475569',
                        fontWeight: 600, cursor: 'pointer'
                      }}
                    >
                      {t.usageLow}
                    </button>
                    <button
                      onClick={() => setApplianceUsage(app.id, 'medium')}
                      style={{
                        flex: 1, padding: '2px 4px', fontSize: '0.68rem', borderRadius: '4px', border: 'none',
                        background: currentLevel === 'medium' ? '#0f766e' : '#e2e8f0',
                        color: currentLevel === 'medium' ? '#ffffff' : '#475569',
                        fontWeight: 600, cursor: 'pointer'
                      }}
                    >
                      {t.usageMedium}
                    </button>
                    <button
                      onClick={() => setApplianceUsage(app.id, 'high')}
                      style={{
                        flex: 1, padding: '2px 4px', fontSize: '0.68rem', borderRadius: '4px', border: 'none',
                        background: currentLevel === 'high' ? '#0f766e' : '#e2e8f0',
                        color: currentLevel === 'high' ? '#ffffff' : '#475569',
                        fontWeight: 600, cursor: 'pointer'
                      }}
                    >
                      {t.usageHigh}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Personalized Energy-Saving Tips (strictly non-accusatory advice) */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0f766e', marginBottom: '0.75rem' }}>
          💡 {lang === 'te' ? 'మీ పరికరాల కోసం వ్యక్తిగత పొదుపు సూచనలు:' : 'Practical Tips for Your Selected Appliances:'}
        </h4>

        {selectedAppliances.length === 0 ? (
          <p style={{ fontSize: '0.88rem', color: '#64748b', fontStyle: 'italic' }}>
            {lang === 'te' ? 'దయచేసి మీ ఇంటి పరికరాలను ఎంచుకోండి.' : 'Select one or more appliances above to view tailored energy-saving suggestions.'}
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
            {selectedAppliances.includes('ac') && (
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.85rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>❄️</span> <span>{t.tipAcTitle}</span>
                </strong>
                <p style={{ fontSize: '0.84rem', color: '#475569', marginTop: '3px', lineHeight: 1.5 }}>
                  {t.tipAcText}
                </p>
              </div>
            )}

            {selectedAppliances.includes('geyser') && (
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.85rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>♨️</span> <span>{t.tipGeyserTitle}</span>
                </strong>
                <p style={{ fontSize: '0.84rem', color: '#475569', marginTop: '3px', lineHeight: 1.5 }}>
                  {t.tipGeyserText}
                </p>
              </div>
            )}

            {selectedAppliances.includes('fridge') && (
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.85rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>🧊</span> <span>{t.tipFridgeTitle}</span>
                </strong>
                <p style={{ fontSize: '0.84rem', color: '#475569', marginTop: '3px', lineHeight: 1.5 }}>
                  {t.tipFridgeText}
                </p>
              </div>
            )}

            {selectedAppliances.includes('pump') && (
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.85rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>💧</span> <span>{t.tipPumpTitle}</span>
                </strong>
                <p style={{ fontSize: '0.84rem', color: '#475569', marginTop: '3px', lineHeight: 1.5 }}>
                  {t.tipPumpText}
                </p>
              </div>
            )}

            {selectedAppliances.includes('inverter') && (
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.85rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>🔋</span> <span>{t.tipInverterTitle}</span>
                </strong>
                <p style={{ fontSize: '0.84rem', color: '#475569', marginTop: '3px', lineHeight: 1.5 }}>
                  {t.tipInverterText}
                </p>
              </div>
            )}

            {selectedAppliances.includes('washing_machine') && (
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.85rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>🧺</span> <span>{t.tipWashingMachineTitle}</span>
                </strong>
                <p style={{ fontSize: '0.84rem', color: '#475569', marginTop: '3px', lineHeight: 1.5 }}>
                  {t.tipWashingMachineText}
                </p>
              </div>
            )}

            {selectedAppliances.includes('continuous') && (
              <div style={{ background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '8px', padding: '0.85rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#1e293b', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>📺</span> <span>{t.tipContinuousTitle}</span>
                </strong>
                <p style={{ fontSize: '0.84rem', color: '#475569', marginTop: '3px', lineHeight: 1.5 }}>
                  {t.tipContinuousText}
                </p>
              </div>
            )}

            {/* General Household Energy-Balancing Advice if 2 or more selected */}
            {selectedAppliances.length >= 2 && (
              <div style={{ background: '#ecfdf5', border: '1.5px solid #a7f3d0', borderRadius: '10px', padding: '0.9rem', marginTop: '0.35rem' }}>
                <strong style={{ fontSize: '0.9rem', color: '#065f46', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span>⚡</span> <span>{t.energyBalancingTitle}</span>
                </strong>
                <p style={{ fontSize: '0.84rem', color: '#047857', marginTop: '3px', lineHeight: 1.5 }}>
                  {t.energyBalancingText}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 3. Hypothetical Energy-Saving Scenario (Deterministic Tariff Engine Calculations) */}
      <div style={{
        background: '#f8faf9',
        border: '1.5px solid #d6e2de',
        borderRadius: '12px',
        padding: '1.25rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong style={{ fontSize: '1rem', color: '#132a24' }}>
            {t.savingScenarioTitle}
          </strong>
          <span style={{ fontSize: '1.05rem', fontWeight: 800, color: '#059669' }}>
            -{reductionPct}% {lang === 'te' ? 'తగ్గింపు అంచనా' : 'Hypothetical'}
          </span>
        </div>

        <p style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '2px', marginBottom: '0.75rem' }}>
          {t.savingScenarioSubtitle}
        </p>

        <input
          type="range"
          min="5"
          max="35"
          step="5"
          value={reductionPct}
          onChange={(e) => setReductionPct(parseInt(e.target.value))}
          className="clean-slider"
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#64748b', marginBottom: '1rem' }}>
          <span>-5%</span>
          <span>-15% (Typical target)</span>
          <span>-35%</span>
        </div>

        {/* Breakdown Card */}
        <div style={{ background: '#ffffff', border: '1.5px solid #99f6e4', borderRadius: '10px', padding: '1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '0.75rem', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.75rem' }}>
            <div>
              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{t.currentActualUnitsLabel}</span>
              <div style={{ fontWeight: 800, fontSize: '1rem', color: '#1e293b' }}>
                {actualUnits} {t.unitsSuffix}
              </div>
            </div>
            <div>
              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{t.hypotheticalUnitsLabel}</span>
              <div style={{ fontWeight: 800, fontSize: '1rem', color: '#0f766e' }}>
                {hypotheticalUnits} {t.unitsSuffix} <span style={{ fontSize: '0.78rem', color: '#059669' }}>(-{unitsSaved} {t.unitsSuffix})</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{t.recalculatedBillLabel}</span>
              <div style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0f766e' }}>
                ₹{recalculatedBill}
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{t.potentialRupeeSavingsLabel}</span>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#059669' }}>
                ~ ₹{estimatedRupeeSavings} {t.savedText}
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer: Never promise guaranteed savings */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '6px', marginTop: '0.85rem' }}>
          <HelpCircle size={16} color="#64748b" style={{ flexShrink: 0, marginTop: '2px' }} />
          <p style={{ fontSize: '0.75rem', color: '#64748b', lineHeight: 1.4, margin: 0 }}>
            {t.hypotheticalDisclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
