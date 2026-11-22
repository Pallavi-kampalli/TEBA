import React, { useState } from 'react';
import { Eye, Calculator, MapPin, Sparkles, CheckCircle2, ChevronRight, Info } from 'lucide-react';

export function ShowYourWorking({
  lang,
  t,
  sampleId = 'tgspdcl_standard_142',
  items = [],
  activeFieldKey = 'energy_charges',
  onSelectFieldKey,
}) {
  const [currentKey, setCurrentKey] = useState(activeFieldKey || 'energy_charges');

  // Sync internal state when parent changes active key
  React.useEffect(() => {
    if (activeFieldKey) {
      setCurrentKey(activeFieldKey);
    }
  }, [activeFieldKey]);

  const handleSelect = (key) => {
    setCurrentKey(key);
    if (onSelectFieldKey) onSelectFieldKey(key);
  };

  // Find the active item in items list
  const activeItem = items.find((it) => (it.field_key || it.id) === currentKey) || items[0] || {
    label_en: 'Energy Charges',
    label_te: 'విద్యుత్ వినియోగ ఛార్జీలు',
    value_display: '₹541.60',
    formula_en: '(100 u × ₹3.40) + (42 u × ₹4.80) = ₹541.60',
    formula_te: '(100 u × ₹3.40) + (42 u × ₹4.80) = ₹541.60',
    region: { x: 50, y: 46, w: 42, h: 6 },
    explanation_en: 'Base consumption charges computed under TGERC slabs.',
    explanation_te: 'TGERC స్లాబ్ రేట్ల ప్రకారం లెక్కించబడిన ప్రాథమిక ఛార్జీ.',
  };

  const region = activeItem.region || { x: 50, y: 46, w: 42, h: 6 };
  const imageUrl = `/api/samples/${sampleId}/image`;

  return (
    <div className="friendly-card show-working-card" style={{ padding: '1.4rem' }}>
      <div className="show-working-header">
        <h2 className="card-title-simple" style={{ marginBottom: 0 }}>
          <Calculator size={22} color="#FF4D30" />
          <span>{t.showWorkingTitle}</span>
        </h2>
        <span className="show-working-badge">{t.showWorkingBadge}</span>
      </div>

      <p style={{ fontSize: '0.9rem', color: '#6B665C', marginTop: '0.4rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
        {t.showWorkingDesc}
      </p>

      {/* Number Selection Pills (Tap any number) */}
      <div className="working-pills-row">
        {items.map((it) => {
          const key = it.field_key || it.id;
          const isActive = key === currentKey;

          return (
            <button
              key={key}
              type="button"
              className={`working-pill-btn ${isActive ? 'active' : ''}`}
              onClick={() => handleSelect(key)}
            >
              <span className="pill-name">{lang === 'te' ? it.label_te : it.label_en}</span>
              <strong className="pill-val">{it.value_display}</strong>
            </button>
          );
        })}
      </div>

      {/* Dual Column View: Interactive Bill Image + Formula Breakdown */}
      <div className="working-dual-layout">
        {/* Left: Annotated Bill Image with Reticle */}
        <div className="working-image-pane">
          <div className="bill-image-reticle-wrap">
            <img
              src={imageUrl}
              alt="Printed Electricity Bill"
              className="reticle-bill-image"
            />

            {/* Glowing Bounding Box Reticle */}
            {region && region.w > 0 && (
              <div
                className="reticle-box"
                style={{
                  left: `${region.x}%`,
                  top: `${region.y}%`,
                  width: `${region.w}%`,
                  height: `${region.h}%`,
                }}
              >
                <div className="reticle-corner top-left" />
                <div className="reticle-corner top-right" />
                <div className="reticle-corner bottom-left" />
                <div className="reticle-corner bottom-right" />
                <span className="reticle-label">
                  <MapPin size={11} />
                  <span>{lang === 'te' ? activeItem.label_te : activeItem.label_en}</span>
                </span>
              </div>
            )}
          </div>
          <div className="reticle-caption">
            <Eye size={14} color="#7D7565" />
            <span>{t.showWorkingImageHint}</span>
          </div>
        </div>

        {/* Right: Exact Formula & Math Working */}
        <div className="working-formula-pane">
          <div className="formula-card-top">
            <div className="formula-field-label">
              {lang === 'te' ? activeItem.label_te : activeItem.label_en}
            </div>
            <div className="formula-field-value">
              {activeItem.value_display}
            </div>
          </div>

          {/* Mathematical Formula Box */}
          <div className="formula-expression-box">
            <span className="formula-tag">{t.formulaLabel}:</span>
            <div className="formula-math-code">
              {lang === 'te' ? activeItem.formula_te : activeItem.formula_en}
            </div>
          </div>

          {/* Slab Breakdown Details if available */}
          {activeItem.slab_breakdown && activeItem.slab_breakdown.length > 0 && (
            <div className="formula-slabs-table">
              <span className="slabs-table-title">{t.slabsBreakdownTitle}:</span>
              <div className="slabs-rows-list">
                {activeItem.slab_breakdown.map((s, idx) => (
                  <div key={idx} className="slab-step-row">
                    <span className="slab-step-name">{s.slab_name}</span>
                    <span className="slab-step-calc">
                      {s.units} units × ₹{s.rate?.toFixed(2)}
                    </span>
                    <strong className="slab-step-amount">₹{s.amount?.toFixed(2)}</strong>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Plain Language Explanation */}
          <div className="formula-explanation-text">
            <p style={{ margin: 0 }}>
              {lang === 'te' ? activeItem.explanation_te : activeItem.explanation_en}
            </p>
          </div>

          {/* Official Rule Reference */}
          <div className="formula-regulatory-badge">
            <CheckCircle2 size={14} color="#059669" />
            <span>{t.tgercOfficialTariffRule}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
