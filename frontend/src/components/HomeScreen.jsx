import React, { useRef, useState } from 'react';
import { 
  Camera, Upload, Sparkles, BookOpen, TrendingUp, HelpCircle, 
  ArrowRight, CheckCircle2, AlertCircle, Zap, Settings, ShieldCheck, ChevronRight, Edit3
} from 'lucide-react';
import { MonthlyConsumptionChart } from './MonthlyConsumptionChart';
import { ApplianceEstimator } from './ApplianceEstimator';

export function HomeScreen({ 
  lang, 
  t, 
  currentBillData,
  consumptionHistory = [],
  forecastData = null,
  savedAppliances = [],
  onSaveAppliances,
  onNavigateToSettings,
  onNavigateToMyBill,
  onNavigateToVerification,
  onUploadFile, 
  onSelectSample, 
  sampleList = []
}) {
  const cameraInputRef = useRef(null);
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [showSampleModal, setShowSampleModal] = useState(false);
  const [isLiveCameraOpen, setIsLiveCameraOpen] = useState(false);
  const [cameraFacing, setCameraFacing] = useState('environment');

  const startCamera = async (facing = cameraFacing) => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      cameraInputRef.current?.click();
      return;
    }
    try {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
      }
      setIsLiveCameraOpen(true);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: facing }, width: { ideal: 1920 }, height: { ideal: 1080 } },
        audio: false
      });
      streamRef.current = stream;
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(console.error);
        }
      }, 50);
    } catch (err) {
      console.warn("Direct camera streaming unavailable, falling back to system camera/file:", err);
      setIsLiveCameraOpen(false);
      cameraInputRef.current?.click();
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setIsLiveCameraOpen(false);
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

  // Bill snapshot values
  const fields = currentBillData?.fields || {};
  const currentUnits = fields.units?.value ?? fields.units_consumed?.value ?? 142;
  const currentNet = fields.net_amount?.value ?? fields.total_amount?.value ?? fields.total_amount_payable?.value ?? 640;
  const dueDate = fields.due_date?.value || '25/10/2026';

  // Baseline comparison values (120 units vs current)
  const prevUnits = 120;
  const prevAmount = 510;
  const unitDiff = currentUnits - prevUnits;
  const amountDiff = currentNet - prevAmount;
  const isConsumptionIncreased = unitDiff > 0;

  // Selected appliances list
  const hasAppliances = savedAppliances && savedAppliances.length > 0;

  return (
    <div className="home-dashboard-wrapper">
      {/* ============================================================ */}
      {/* ROW 1: Welcome Header & Quick Actions + Current Bill Snapshot */}
      {/* ============================================================ */}
      <div className="dashboard-grid-row-1">
        {/* Left: Welcome & Primary Upload Card */}
        <div className="home-hero-card">
          <div className="hero-badge-wrap">
            <div className="hero-icon-bubble">
              <Sparkles size={28} />
            </div>
            <div>
              <h2 className="hero-title">{t.welcomeHeading}</h2>
              <p className="hero-subtitle">{t.welcomeSubheading}</p>
            </div>
          </div>

          {/* Primary Action Buttons (Take Photo & Upload Bill) */}
          <div className="hero-actions-container">
            <button
              onClick={() => startCamera()}
              className="action-btn-camera"
              aria-label={t.takePhotoBtn}
            >
              <Camera size={22} />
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

            <button
              onClick={() => fileInputRef.current?.click()}
              className="action-btn-upload"
              aria-label={t.uploadBillBtn}
            >
              <Upload size={20} />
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

          <div className="hero-footer-hints">
            <span className="file-format-text">{t.supportedFormatsHint}</span>
            <span className="format-dot">•</span>
            <button
              onClick={() => setShowSampleModal(true)}
              className="sample-bill-link"
            >
              {t.trySampleLink}
            </button>
          </div>
        </div>

        {/* Right: Current Bill Snapshot Card */}
        <div className="current-bill-snapshot-card">
          <div className="snapshot-header">
            <span className="snapshot-label">
              {t.billTitle || t.yourElectricityBill || (lang === 'te' ? 'మీ విద్యుత్ బిల్లు' : 'Your Electricity Bill')}
            </span>
            <span className="snapshot-tag">{t.currentBillBadge}</span>
          </div>

          <div className="snapshot-amount-row">
            <span className="snapshot-currency">₹</span>
            <span className="snapshot-amount">{currentNet}</span>
          </div>

          <div className="snapshot-meta-grid">
            <div className="snapshot-meta-item">
              <span className="meta-label">
                {t.payByLabel || t.youNeedToPayBy || (lang === 'te' ? 'చెల్లించాల్సిన తేదీ' : 'Pay By')}:
              </span>
              <strong className="meta-value">{dueDate}</strong>
            </div>
            <div className="snapshot-meta-item">
              <span className="meta-label">
                {t.consumedUnitsLabel || (lang === 'te' ? 'వాడిన యూనిట్లు' : 'Consumed Units')}:
              </span>
              <strong className="meta-value">{currentUnits} {t.unitsSuffix}</strong>
            </div>
          </div>

          <div className="snapshot-actions-pair">
            <button
              onClick={onNavigateToMyBill}
              className="snapshot-details-btn"
            >
              <span>{t.whyThisAmount || (lang === 'te' ? 'పూర్తి వివరాలు చూడండి' : 'View Bill Details')}</span>
              <ArrowRight size={18} />
            </button>

            <button
              onClick={onNavigateToVerification}
              className="snapshot-edit-btn"
              title={t.editBillDetailsBtn}
            >
              <Edit3 size={15} />
              <span>{lang === 'te' ? 'వివరాలు పరిశీలించండి' : 'Verify Details'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* ROW 2: Monthly Consumption History Chart + Bill Comparison   */}
      {/* ============================================================ */}
      <div className="dashboard-grid-row-2">
        {/* Left: Monthly Consumption History (kWh) Dashboard */}
        <MonthlyConsumptionChart
          history={consumptionHistory}
          forecastData={forecastData}
          lang={lang}
          t={t}
        />

        {/* Right: Contextual Bill Comparison */}
        <div className="dashboard-card">
          <div className="card-top-header">
            <div className="card-header-icon blue-bg">
              <TrendingUp size={20} />
            </div>
            <h3 className="card-header-title">
              {t.comparisonTitle || t.whyBillChangedTitle || (lang === 'te' ? 'గత నెలతో బిల్లు పోలిక' : 'Bill Comparison')}
            </h3>
          </div>

          {/* Contextual neutral note without blaming any appliance */}
          {isConsumptionIncreased ? (
            <div className="contextual-alert-box alert-amber">
              <AlertCircle size={20} className="flex-shrink-0" />
              <p className="alert-text">{t.consumptionIncreasedNotice}</p>
            </div>
          ) : (
            <div className="contextual-alert-box alert-green">
              <CheckCircle2 size={20} className="flex-shrink-0" />
              <p className="alert-text">{t.consumptionDecreasedNotice}</p>
            </div>
          )}

          {/* Simple previous vs current bar chart comparison */}
          <div className="comparison-bars-container">
            <div className="comparison-bar-col">
              <span className="bar-val-label">₹{prevAmount}</span>
              <div className="bar-track">
                <div 
                  className="bar-fill prev-fill" 
                  style={{ height: `${Math.min(100, Math.round((prevAmount / Math.max(prevAmount, currentNet)) * 100))}%` }}
                />
              </div>
              <span className="bar-month-label">{t.previousMonthLabel}</span>
              <span className="bar-units-label">{prevUnits} {t.unitsSuffix}</span>
            </div>

            <div className="comparison-bar-col">
              <span className="bar-val-label current-text">₹{currentNet}</span>
              <div className="bar-track">
                <div 
                  className="bar-fill curr-fill" 
                  style={{ height: '100%' }}
                />
              </div>
              <span className="bar-month-label font-bold">{t.currentMonthLabel}</span>
              <span className="bar-units-label">{currentUnits} {t.unitsSuffix}</span>
            </div>
          </div>

          <div className="comparison-summary-badge">
            {isConsumptionIncreased 
              ? `${lang === 'te' ? 'గత నెల కంటే ' : ''}₹${Math.abs(amountDiff)} ${lang === 'te' ? 'అధికం' : 'more than last month'} (+${unitDiff} ${t.unitsSuffix})`
              : `${lang === 'te' ? 'గత నెల కంటే ' : ''}₹${Math.abs(amountDiff)} ${lang === 'te' ? 'తక్కువ' : 'less than last month'}`
            }
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* ROW 3: Save on Electricity Bill Promo & Smart Energy Tips    */}
      {/* ============================================================ */}
      <div className="dashboard-grid-row-3">
        {/* Left: Prominent Promo Card */}
        <div className="energy-promo-card">
          <div className="promo-badge-tag">
            <Zap size={16} />
            <span>{lang === 'te' ? 'కరెంట్ పొదుపు సలహాలు' : 'Energy Saver'}</span>
          </div>

          <h3 className="promo-title">
            {t.homeSavePromoTitle}
          </h3>

          <p className="promo-desc">
            {t.homeSavePromoDesc}
          </p>

          <div className="promo-cta-row">
            <button
              onClick={onNavigateToSettings}
              className="promo-cta-btn"
            >
              <Settings size={18} />
              <span>
                {hasAppliances ? t.btnManageAppliances : t.btnSetUpAppliances}
              </span>
            </button>
          </div>

          {hasAppliances && (
            <div className="saved-appliances-strip">
              <span className="strip-label">
                {lang === 'te' ? 'మీరు ఎంచుకున్నవి:' : 'Selected:'}
              </span>
              <div className="strip-icons">
                {savedAppliances.map(appKey => (
                  <span key={appKey} className="mini-app-badge" title={t.appliances?.[appKey]?.name}>
                    {t.appliances?.[appKey]?.icon || '⚡'}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right: Smart Energy-Saving Tips Card */}
        <div className="dashboard-card">
          <div className="card-top-header">
            <div className="card-header-icon purple-bg">
              <Sparkles size={20} />
            </div>
            <div>
              <h3 className="card-header-title">{t.smartEnergyTipsTitle}</h3>
              <p className="card-header-sub">{t.smartEnergyTipsDesc}</p>
            </div>
          </div>

          {hasAppliances ? (
            <div className="tips-card-content">
              {/* Hints for user's selected appliances */}
              <div className="tips-accordion-list">
                {savedAppliances.map(appKey => {
                  const appInfo = t.appliances?.[appKey];
                  const hints = t.applianceHints?.[appKey] || [];
                  if (!appInfo || hints.length === 0) return null;

                  return (
                    <div key={appKey} className="appliance-tip-row">
                      <div className="tip-app-icon">{appInfo.icon}</div>
                      <div className="tip-app-content">
                        <strong className="tip-app-title">{appInfo.name}</strong>
                        <p className="tip-app-text">{hints[0]}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* General household balancing advice if multiple appliances selected */}
              {savedAppliances.length > 1 && (
                <div className="general-balancing-callout">
                  <div className="callout-head">
                    <Zap size={16} color="#059669" />
                    <strong>{lang === 'te' ? 'గృహ విద్యుత్ సమతుల్యత' : 'Household Balancing'}</strong>
                  </div>
                  <p className="callout-text">{t.generalBalancingTip}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="empty-appliances-box">
              <div className="empty-bubble">💡</div>
              <p className="empty-text">{t.noAppliancesHomeHint}</p>
              <button
                onClick={onNavigateToSettings}
                className="empty-cta-btn"
              >
                <span>{t.btnSetUpAppliances}</span>
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ============================================================ */}
      {/* APPLIANCE ESTIMATOR: Quick checklist of unit drivers         */}
      {/* ============================================================ */}
      <ApplianceEstimator
        lang={lang}
        t={t}
        savedAppliances={savedAppliances}
        onSaveAppliances={onSaveAppliances}
        actualBillUnits={currentUnits}
      />

      {/* ============================================================ */}
      {/* ROW 4: Gruha Jyothi Status + 3 Simple Household Benefits     */}
      {/* ============================================================ */}
      <div className="dashboard-grid-row-4">
        {/* Left: Gruha Jyothi 200-Unit Consumption Overview */}
        <div className="dashboard-card">
          <div className="card-top-header">
            <div className="card-header-icon green-bg">
              <Zap size={20} />
            </div>
            <div>
              <h3 className="card-header-title">
                {t.gruhaTitle || t.gjCardTitle || (lang === 'te' ? 'గృహజ్యోతి పథకం (Gruha Jyothi)' : 'Gruha Jyothi Scheme')}
              </h3>
              <p className="card-header-sub">
                {t.gruhaSub || t.gjCardSubtitle || (lang === 'te' ? 'పథకం మీ విద్యుత్ బిల్లును ఎలా ప్రభావితం చేస్తుందో తెలుసుకోండి' : 'Want to understand how the scheme may affect your electricity bill?')}
              </p>
            </div>
          </div>

          <div className="gruha-visual-box">
            <div className="gruha-units-callout">
              <span className="units-big">{currentUnits}</span>
              <span className="units-denom">/ 200 {t.unitsSuffix}</span>
            </div>

            <div className="progress-track-wrap">
              <div 
                className={`progress-fill-bar ${currentUnits <= 200 ? 'within' : 'exceeded'}`}
                style={{ width: `${Math.min(100, (currentUnits / 200) * 100)}%` }}
              />
            </div>

            <div className="gruha-status-pill-row">
              {currentUnits <= 200 ? (
                <div className="status-badge-green">
                  <CheckCircle2 size={16} />
                  <span>
                    {t.gruhaBelowThreshold || t.gjUsageBelow || (lang === 'te' ? 'మీ వాడకం 200 యూనిట్ల లోపే ఉంది' : 'Your usage is below 200 units')}
                  </span>
                </div>
              ) : (
                <div className="status-badge-amber">
                  <AlertCircle size={16} />
                  <span>
                    {t.gruhaAboveThreshold || t.gjUsageAbove || (lang === 'te' ? 'మీ వాడకం 200 యూనిట్లు దాటింది' : 'Your usage is above 200 units')}
                  </span>
                </div>
              )}
            </div>

            <p className="gruha-official-disclaimer">
              <ShieldCheck size={16} className="inline-icon" />
              <span>
                {t.gruhaDisclaimer || t.gjDisclaimerNotice || (lang === 'te' ? 'గమనిక: పథకం తుది అర్హత అధికారిక ప్రభుత్వ నిబంధనలపై ఆధారపడి ఉంటుంది. కేవలం వాడకం ఆధారంగా మాత్రమే నిర్ధారించబడదు.' : 'Important: Scheme eligibility depends on official government conditions and cannot be confirmed using consumption alone.')}
              </span>
            </p>
          </div>
        </div>

        {/* Right: 3 Simple Household Benefits Grid */}
        <div className="benefits-3-column-grid">
          <div className="benefit-col-card">
            <div className="benefit-icon-badge green-badge">
              <BookOpen size={24} />
            </div>
            <h4 className="benefit-title">{t.benefit1Title}</h4>
            <p className="benefit-desc">{t.benefit1Desc}</p>
          </div>

          <div className="benefit-col-card">
            <div className="benefit-icon-badge blue-badge">
              <TrendingUp size={24} />
            </div>
            <h4 className="benefit-title">{t.benefit2Title}</h4>
            <p className="benefit-desc">{t.benefit2Desc}</p>
          </div>

          <div className="benefit-col-card">
            <div className="benefit-icon-badge amber-badge">
              <HelpCircle size={24} />
            </div>
            <h4 className="benefit-title">{t.benefit3Title}</h4>
            <p className="benefit-desc">{t.benefit3Desc}</p>
          </div>
        </div>
      </div>

      {/* Live Camera Viewfinder Modal (Any Device with Camera Support) */}
      {isLiveCameraOpen && (
        <div className="simple-modal-backdrop" onClick={stopCamera}>
          <div className="simple-modal-content" style={{ maxWidth: '440px', background: '#F5EFEB', borderRadius: '28px', padding: '1.25rem' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#7D7565', letterSpacing: '0.08em' }}>01 LIVE CAMERA SCAN</span>
              <button
                onClick={() => {
                  const nextMode = cameraFacing === 'environment' ? 'user' : 'environment';
                  setCameraFacing(nextMode);
                  startCamera(nextMode);
                }}
                style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.1rem' }}
                title="Flip Camera"
              >
                🔄
              </button>
            </div>

            {/* Viewfinder with Coral Corner Brackets */}
            <div style={{
              width: '100%', height: '280px', background: '#ECE4D8', borderRadius: '20px',
              position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center',
              border: '1px solid rgba(125, 117, 101, 0.2)'
            }}>
              {/* 4 Coral Corner Brackets */}
              <div style={{ position: 'absolute', top: '14px', left: '14px', width: '26px', height: '26px', borderTop: '3.5px solid #FF4D30', borderLeft: '3.5px solid #FF4D30', borderTopLeftRadius: '6px', pointerEvents: 'none', zIndex: 10 }}></div>
              <div style={{ position: 'absolute', top: '14px', right: '14px', width: '26px', height: '26px', borderTop: '3.5px solid #FF4D30', borderRight: '3.5px solid #FF4D30', borderTopRightRadius: '6px', pointerEvents: 'none', zIndex: 10 }}></div>
              <div style={{ position: 'absolute', bottom: '14px', left: '14px', width: '26px', height: '26px', borderBottom: '3.5px solid #FF4D30', borderLeft: '3.5px solid #FF4D30', borderBottomLeftRadius: '6px', pointerEvents: 'none', zIndex: 10 }}></div>
              <div style={{ position: 'absolute', bottom: '14px', right: '14px', width: '26px', height: '26px', borderBottom: '3.5px solid #FF4D30', borderRight: '3.5px solid #FF4D30', borderBottomRightRadius: '6px', pointerEvents: 'none', zIndex: 10 }}></div>

              <video ref={videoRef} playsInline autoPlay muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            {/* Status Pill: Mint Green "✓ Image clear" */}
            <div style={{ margin: '0.85rem 0', display: 'flex', justifyContent: 'center' }}>
              <div style={{
                background: '#2DD492', color: '#181816', padding: '0.45rem 1.25rem', borderRadius: '999px',
                fontWeight: 800, fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: '0.4rem', width: '100%', justifyContent: 'center'
              }}>
                <span>✓</span>
                <span>Align electricity bill inside corner brackets</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button
                onClick={captureLivePhoto}
                style={{
                  flex: 1, background: '#FF4D30', color: '#FFFFFF', border: 'none', padding: '0.85rem',
                  borderRadius: '16px', fontWeight: 800, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 4px 14px rgba(255, 77, 48, 0.4)'
                }}
              >
                📸 Capture Photo
              </button>
              <button
                onClick={stopCamera}
                style={{
                  background: '#181816', color: '#FFFFFF', border: 'none', padding: '0.85rem 1.2rem',
                  borderRadius: '16px', fontWeight: 700, fontSize: '0.9rem', cursor: 'pointer'
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Sample Bill Selection Modal */}
      {showSampleModal && (
        <div className="simple-modal-backdrop" onClick={() => setShowSampleModal(false)}>
          <div className="simple-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="sample-modal-head">
              <h3 className="sample-modal-title">{t.sampleModalTitle}</h3>
              <button
                onClick={() => setShowSampleModal(false)}
                className="close-modal-btn"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <p className="sample-modal-sub">{t.sampleModalSub}</p>

            <div className="sample-bills-list">
              {sampleList.map((sample) => {
                const sampleName = t.samples?.[sample.id]?.title || sample.name || sample.id;
                const sampleDesc = t.samples?.[sample.id]?.desc || '';
                return (
                  <button
                    key={sample.id}
                    onClick={() => {
                      onSelectSample(sample.id);
                      setShowSampleModal(false);
                    }}
                    className="sample-item-btn"
                  >
                    <div className="sample-item-main">
                      <strong className="sample-item-name">{sampleName}</strong>
                      {sampleDesc && <p className="sample-item-desc">{sampleDesc}</p>}
                    </div>
                    <span className="sample-arrow">→</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
