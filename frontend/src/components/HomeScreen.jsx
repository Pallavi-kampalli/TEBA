import React, { useRef, useState } from 'react';
import { Camera, Upload, Sparkles, BookOpen, TrendingUp, HelpCircle } from 'lucide-react';

export function HomeScreen({ lang, t, onUploadFile, onSelectSample, sampleList }) {
  const cameraInputRef = useRef(null);
  const fileInputRef = useRef(null);
  const [showSampleModal, setShowSampleModal] = useState(false);

  const handleCameraChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadFile(file);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadFile(file);
    }
  };

  return (
    <div>
      {/* Welcome Hero Box */}
      <div className="friendly-card" style={{ textAlign: 'center', padding: '2rem 1.5rem', background: 'linear-gradient(180deg, #ffffff 0%, #f0fdfa 100%)' }}>
        <div style={{ display: 'inline-flex', padding: '12px', background: '#ccfbf1', borderRadius: '50%', color: '#0f766e', marginBottom: '1rem' }}>
          <Sparkles size={32} />
        </div>

        <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#132a24', marginBottom: '0.6rem', lineHeight: 1.3 }}>
          {t.welcomeHeading}
        </h2>
        
        <p style={{ fontSize: '1rem', color: '#4b635c', maxWidth: '520px', margin: '0 auto 1.5rem', lineHeight: 1.5 }}>
          {t.welcomeSubheading}
        </p>

        {/* The Two Main Action Buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxWidth: '440px', margin: '0 auto' }}>
          {/* 1. Take a Photo Button (Camera trigger) */}
          <button
            onClick={() => cameraInputRef.current?.click()}
            className="big-button-primary"
            aria-label={t.takePhotoBtn}
          >
            <Camera size={24} />
            <span>{t.takePhotoBtn}</span>
          </button>
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            capture="environment"
            onChange={handleCameraChange}
            style={{ display: 'none' }}
          />

          {/* 2. Upload Bill Button (File / PDF selector) */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="big-button-secondary"
            style={{ margin: 0 }}
            aria-label={t.uploadBillBtn}
          >
            <Upload size={22} />
            <span>{t.uploadBillBtn}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,application/pdf"
            onChange={handleFileChange}
            style={{ display: 'none' }}
          />
        </div>

        <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '10px' }}>
          {t.supportedFormatsHint}
        </div>

        {/* Secondary Try with Sample Bill Link */}
        <div style={{ marginTop: '1rem' }}>
          <button
            onClick={() => setShowSampleModal(true)}
            style={{
              background: 'none', border: 'none', color: '#0f766e', fontWeight: 700,
              fontSize: '0.92rem', cursor: 'pointer', textDecoration: 'underline', padding: '4px 8px'
            }}
          >
            {t.trySampleLink}
          </button>
        </div>
      </div>

      {/* Three Simple Benefits */}
      <div style={{ marginTop: '1.5rem' }}>
        <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0f766e', marginBottom: '1rem', paddingLeft: '4px' }}>
          {t.howAssistantHelps}
        </h3>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {/* Benefit 1 */}
          <div className="friendly-card" style={{ padding: '1.2rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#f0fdf4', color: '#059669', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <BookOpen size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#132a24' }}>
                {t.benefit1Title}
              </h4>
              <p style={{ fontSize: '0.9rem', color: '#4b635c', marginTop: '3px' }}>
                {t.benefit1Desc}
              </p>
            </div>
          </div>

          {/* Benefit 2 */}
          <div className="friendly-card" style={{ padding: '1.2rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#eff6ff', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <TrendingUp size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#132a24' }}>
                {t.benefit2Title}
              </h4>
              <p style={{ fontSize: '0.9rem', color: '#4b635c', marginTop: '3px' }}>
                {t.benefit2Desc}
              </p>
            </div>
          </div>

          {/* Benefit 3 */}
          <div className="friendly-card" style={{ padding: '1.2rem', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
            <div style={{ width: '44px', height: '44px', borderRadius: '12px', background: '#fef3c7', color: '#d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <HelpCircle size={22} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#132a24' }}>
                {t.benefit3Title}
              </h4>
              <p style={{ fontSize: '0.9rem', color: '#4b635c', marginTop: '3px' }}>
                {t.benefit3Desc}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Sample Bill Selection Modal */}
      {showSampleModal && (
        <div className="simple-modal-backdrop" onClick={() => setShowSampleModal(false)}>
          <div className="simple-modal-content" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f766e' }}>
                {t.sampleModalTitle}
              </h3>
              <button
                onClick={() => setShowSampleModal(false)}
                style={{ background: 'none', border: 'none', fontSize: '1.2rem', cursor: 'pointer', color: '#64748b' }}
                aria-label={t.sampleModalClose}
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {sampleList.map((s) => {
                const sampleTr = t.samples?.[s.id] || {};
                const displayTitle = sampleTr.title || s.title;
                const displayDesc = sampleTr.desc || `${s.discom} • ${s.units} ${t.unitsSuffix}`;

                return (
                  <div
                    key={s.id}
                    onClick={() => {
                      onSelectSample(s.id);
                      setShowSampleModal(false);
                    }}
                    style={{
                      padding: '1rem', borderRadius: '12px', border: '1.5px solid #d6e2de',
                      cursor: 'pointer', background: '#ffffff', transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = '#0f766e'}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = '#d6e2de'}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '0.95rem', color: '#132a24' }}>{displayTitle}</strong>
                      <span style={{ fontWeight: 800, fontSize: '1rem', color: s.total === 0 ? '#059669' : '#0f766e' }}>
                        {s.total === 0 ? `₹0 (${t.sampleZeroBillTag})` : `₹${s.total}`}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#64748b', marginTop: '4px' }}>
                      {displayDesc} {s.is_gruha_jyothi ? `• ${t.sampleGruhaBenefit}` : ''}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
