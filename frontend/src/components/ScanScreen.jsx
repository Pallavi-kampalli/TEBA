import React, { useRef, useState } from 'react';
import { Camera, FileText, Upload, Sparkles, Check } from 'lucide-react';
import { ApplianceEstimator } from './ApplianceEstimator';

export function ScanScreen({
  lang,
  t,
  selectedSampleId,
  onSelectSample,
  currentUnits,
  onUpdateUnits,
  customImageSrc,
  onUploadFile,
  onExplainBill,
  isProcessing
}) {
  const isTe = lang === 'te';
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const [intakeMode, setIntakeMode] = useState('own'); // 'test' | 'own'
  const [isLiveCameraOpen, setIsLiveCameraOpen] = useState(false);
  const [facingMode, setFacingMode] = useState('environment');
  const [showEstimator, setShowEstimator] = useState(false);
  const [unitInputValue, setUnitInputValue] = useState(currentUnits || 142);

  const sampleBills = [
    { id: 'tgspdcl_standard_142', title: 'TGSPDCL 142 U', meta: isTe ? 'హైదరాబాద్ • ₹640' : 'Hyderabad • ₹640' },
    { id: 'tgspdcl_gruha_jyothi_195', title: 'TGSPDCL 195 U', meta: isTe ? 'గృహజ్యోతి • ₹0 ఉచితం' : 'Gruha Jyothi • ₹0 Free' },
    { id: 'tgnpdcl_standard_180', title: 'TSNPDCL 180 U', meta: isTe ? 'వరంగల్ బిల్లు' : 'Warangal Bill' },
    { id: 'tgspdcl_prior_month_120', title: 'TGSPDCL 120 U', meta: isTe ? 'గత నెల • ₹510' : 'Prior Month • ₹510' },
  ];

  const startCamera = async (facing = facingMode) => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      fileInputRef.current?.click();
      return;
    }
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
      setIsLiveCameraOpen(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: facing }, width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch(console.error);
      }
    } catch (err) {
      console.warn("Direct camera streaming unavailable:", err);
      setIsLiveCameraOpen(false);
      fileInputRef.current?.click();
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsLiveCameraOpen(false);
  };

  const flipCamera = () => {
    const nextFacing = facingMode === 'environment' ? 'user' : 'environment';
    setFacingMode(nextFacing);
    startCamera(nextFacing);
  };

  const captureLivePhoto = () => {
    if (!videoRef.current || videoRef.current.videoWidth === 0) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    stopCamera();
    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], 'camera_captured_bill.jpg', { type: 'image/jpeg' });
        onUploadFile(file);
      }
    }, 'image/jpeg', 0.92);
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadFile(file);
    }
  };

  const handleApplyUnits = () => {
    const parsed = parseInt(unitInputValue, 10);
    if (!isNaN(parsed) && parsed > 0) {
      onUpdateUnits(parsed);
    }
  };

  // Determine which preview image to render in the viewfinder
  const previewImageSrc = customImageSrc || (selectedSampleId ? `/api/samples/${selectedSampleId}/image` : null);
  const hasSelectedBill = Boolean(customImageSrc || selectedSampleId);

  return (
    <section className="phone-screen-card active-card" id="screen1">
      <div className="screen-card-inner">
        {/* CARD HEADER */}
        <div className="phone-card-header">
          <div className="header-tag-left">
            <span className="step-number-tag">{isTe ? '01 స్కాన్' : '01 SCAN'}</span>
            <span className="live-dot" id="cameraStatusDot"></span>
          </div>
          <div className="header-tag-right">
            <span className="source-pill" id="currentSourceTag">
              {isProcessing 
                ? (isTe ? 'విశ్లేషిస్తోంది...' : 'Processing...') 
                : (hasSelectedBill ? (isTe ? 'సిద్ధంగా ఉంది' : 'Ready') : (isTe ? 'వేచి ఉంది' : 'Waiting'))}
            </span>
          </div>
        </div>

        {/* 2-COLUMN DESKTOP RESPONSIVE GRID */}
        <div className="screen1-desktop-grid">
          {/* LEFT COLUMN: VIEWFINDER WITH CORAL RETICLES */}
          <div className="screen1-left-col">
            <div className="viewfinder-frame" id="viewfinderBox">
              <div className="reticle-corner corner-tl"></div>
              <div className="reticle-corner corner-tr"></div>
              <div className="reticle-corner corner-bl"></div>
              <div className="reticle-corner corner-br"></div>

              {/* Live Video Stream */}
              <video
                ref={videoRef}
                playsInline
                autoPlay
                muted
                style={{
                  display: isLiveCameraOpen ? 'block' : 'none',
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />

              {/* Placeholder document bars if no bill is selected/uploaded yet */}
              {!isLiveCameraOpen && !previewImageSrc && (
                <div className="viewfinder-doc-lines" style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '75%', zIndex: 1 }}>
                  <div className="doc-bar doc-bar-lg" style={{ height: '12px', background: 'var(--sand-tan)', borderRadius: '6px', opacity: 0.85, width: '95%' }}></div>
                  <div className="doc-bar doc-bar-md" style={{ height: '12px', background: 'var(--sand-tan)', borderRadius: '6px', opacity: 0.85, width: '75%' }}></div>
                  <div className="doc-bar doc-bar-lg" style={{ height: '12px', background: 'var(--sand-tan)', borderRadius: '6px', opacity: 0.85, width: '90%' }}></div>
                  <div className="doc-bar doc-bar-sm" style={{ height: '12px', background: 'var(--sand-tan)', borderRadius: '6px', opacity: 0.85, width: '50%' }}></div>
                </div>
              )}

              {/* Preview of captured/selected bill */}
              {!isLiveCameraOpen && previewImageSrc && (
                <img
                  src={previewImageSrc}
                  alt="Bill Preview"
                  className="viewfinder-img"
                  style={{ display: 'block' }}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              )}

              {/* In-viewfinder camera controls */}
              {isLiveCameraOpen && (
                <div className="viewfinder-camera-controls" style={{ display: 'flex' }}>
                  <button className="pill-btn pill-btn-coral-glow" onClick={captureLivePhoto}>
                    <Camera size={16} />
                    <span>{isTe ? 'ఫోటో తీయండి' : 'Capture Photo'}</span>
                  </button>
                  <button className="pill-btn pill-btn-sand-sm" onClick={flipCamera} title="Flip Camera">
                    <span>{isTe ? 'తిప్పండి' : 'Flip'}</span>
                  </button>
                  <button className="pill-btn pill-btn-dark" onClick={stopCamera}>
                    <span>{isTe ? 'రద్దు' : 'Cancel'}</span>
                  </button>
                </div>
              )}
            </div>

            {/* MINT GREEN STATUS PILL */}
            <div className="status-pill-wrap">
              <div
                className="mint-status-pill"
                style={{
                  background: hasSelectedBill ? 'var(--mint-green)' : 'rgba(213, 196, 161, 0.45)',
                  color: '#181816',
                  transition: 'all 0.2s ease'
                }}
              >
                <span className="pill-check-icon" style={{ fontWeight: 800 }}>{hasSelectedBill ? '✓' : '⏳'}</span>
                <span>
                  {hasSelectedBill
                    ? (isTe ? 'చిత్రం స్పష్టంగా ఉంది' : 'Image clear')
                    : (isTe ? 'నమూనా ఎంచుకోండి లేదా స్కాన్ చేయండి' : 'Select a sample or scan your bill')}
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: INTAKE MODE CHOOSER & ACTIONS */}
          <div className="screen1-right-col">
            {/* INTAKE CHOICE CONTAINER */}
            <div className="intake-choice-container">
              <div className="intake-choice-prompt">
                {isTe ? 'బిల్లును ఎలా అందించాలనుకుంటున్నారు?' : 'How would you like to provide your bill?'}
              </div>
              <div className="intake-choice-buttons">
                <button
                  className={`intake-mode-btn ${intakeMode === 'test' ? 'active' : ''}`}
                  onClick={() => setIntakeMode('test')}
                >
                  <span className="mode-icon">
                    <FileText size={18} />
                  </span>
                  <span className="mode-text-wrap">
                    <strong>{isTe ? 'నమూనా బిల్లులతో పరీక్షించండి' : 'Test with sample bills'}</strong>
                    <small>{isTe ? 'మా వద్ద ఉన్న 4 అధికారిక బిల్లులు' : '4 official Telangana bills'}</small>
                  </span>
                </button>

                <button
                  className={`intake-mode-btn ${intakeMode === 'own' ? 'active' : ''}`}
                  onClick={() => setIntakeMode('own')}
                >
                  <span className="mode-icon">
                    <Camera size={18} />
                  </span>
                  <span className="mode-text-wrap">
                    <strong>{isTe ? 'స్వంత బిల్లు ఫోటో తీయండి' : 'Scan your own bill'}</strong>
                    <small>{isTe ? 'కెమెరా ద్వారా స్కాన్ చేయండి' : 'Use camera or upload a file'}</small>
                  </span>
                </button>
              </div>
            </div>

            {/* CONDITIONAL SECTION: IF OWN (CAMERA / UPLOAD) */}
            {intakeMode === 'own' && (
              <div className="own-bills-section" style={{ display: 'block' }}>
                <p className="section-sub-label">
                  {isTe
                    ? 'మీ మొబైల్ లేదా వెబ్‌క్యామ్ ద్వారా బిల్లును నేరుగా ఫోటో తీయండి లేదా ఫైల్ అప్‌లోడ్ చేయండి.'
                    : 'Capture your bill directly using your phone camera or webcam.'}
                </p>
                <div className="own-action-buttons-row" style={{ display: 'flex', gap: '0.65rem', marginBottom: '0.85rem' }}>
                  <button
                    className="dark-pill-action-btn"
                    style={{
                      flex: 1,
                      background: '#181816',
                      color: '#FFFFFF',
                      padding: '0.65rem 1rem',
                      borderRadius: '999px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.5rem',
                      cursor: 'pointer',
                      border: 'none',
                      fontWeight: 700,
                      fontSize: '0.86rem'
                    }}
                    onClick={() => startCamera()}
                  >
                    <Camera size={18} />
                    <span>{isTe ? 'కెమెరా ఆన్ చేయండి' : 'Open Camera'}</span>
                  </button>

                  <button
                    className="pill-btn pill-btn-sand-sm"
                    style={{ padding: '0.65rem 1.15rem', borderRadius: '999px', cursor: 'pointer' }}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <Upload size={16} />
                    <span>{isTe ? 'ఫైల్ ఎంచుకోండి' : 'Choose File'}</span>
                  </button>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,application/pdf"
                  style={{ display: 'none' }}
                  onChange={handleFileChange}
                />
              </div>
            )}

            {/* CONDITIONAL SECTION: IF TEST (SAMPLE BILLS) */}
            {intakeMode === 'test' && (
              <div className="test-bills-section" style={{ display: 'block' }}>
                <p className="section-sub-label">
                  {isTe
                    ? 'వెబ్‌సైట్‌ను తక్షణమే పరీక్షించడానికి అధికారిక తెలంగాణ నమూనా బిల్లులలో ఒకదాన్ని ఎంచుకోండి:'
                    : 'Select an official Telangana bill sample to test immediately:'}
                </p>
                <div className="samples-grid-list">
                  {sampleBills.map((s) => (
                    <button
                      key={s.id}
                      className={`sample-item-btn ${selectedSampleId === s.id ? 'active' : ''}`}
                      onClick={() => onSelectSample(s.id)}
                    >
                      <span className="sample-name">{s.title}</span>
                      <span className="sample-sub">{s.meta}</span>
                    </button>
                  ))}
                </div>

                {/* Custom Unit Adjuster */}
                <div className="custom-unit-adjuster">
                  <span className="adjuster-label">{isTe ? 'యూనిట్లు:' : 'Units:'}</span>
                  <input
                    type="number"
                    className="unit-number-input"
                    value={unitInputValue}
                    min="1"
                    max="1500"
                    onChange={(e) => setUnitInputValue(e.target.value)}
                  />
                  <button className="pill-btn pill-btn-sand-sm" onClick={handleApplyUnits}>
                    {isTe ? 'మార్చు' : 'Apply'}
                  </button>
                </div>
              </div>
            )}

            {/* CORAL PRIMARY ACTION BUTTON: "Explain my bill" */}
            <div className="primary-action-wrap">
              <button
                className="coral-big-button"
                onClick={onExplainBill}
                disabled={isProcessing}
                style={{ opacity: isProcessing ? 0.7 : 1 }}
              >
                <span>{isTe ? 'బిల్లును విశ్లేషించండి' : 'Explain my bill'}</span>
              </button>
            </div>

            <p className="doc-security-notice">
              {isTe
                ? 'అధికారిక తెలంగాణ విద్యుత్ బిల్లులు (TGSPDCL / TSNPDCL) మాత్రమే ఆమోదించబడతాయి.'
                : 'Only official Telangana electricity bills (TGSPDCL / TSNPDCL) are supported.'}
            </p>

            {/* APPLIANCE ESTIMATOR (FEATURE 4): Clean Interactive Accordion */}
            <div style={{ marginTop: '0.85rem' }}>
              <button
                onClick={() => setShowEstimator(!showEstimator)}
                style={{
                  width: '100%',
                  background: 'rgba(213, 196, 161, 0.25)',
                  border: '1.5px dashed var(--sand-tan)',
                  borderRadius: '16px',
                  padding: '0.65rem 0.95rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                  color: 'var(--text-dark)',
                  fontWeight: 700,
                  fontSize: '0.86rem'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  ⚡ {isTe ? 'ఉపకరణాల అంచనా: ఏ వస్తువు ఎంత కరెంట్ తాగుతుందో చూడండి' : 'Appliance Estimator: See which appliances drive units'}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--coral-red)' }}>
                  {showEstimator ? '▲ ' + (isTe ? 'దాచండి' : 'Hide') : '▼ ' + (isTe ? 'చూడండి' : 'Explore')}
                </span>
              </button>

              {showEstimator && (
                <div style={{ marginTop: '0.75rem' }}>
                  <ApplianceEstimator lang={lang} t={t} currentUnits={currentUnits} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
