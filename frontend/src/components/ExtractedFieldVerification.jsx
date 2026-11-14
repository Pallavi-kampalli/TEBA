import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, AlertTriangle, Calculator, ArrowRight, ShieldCheck, 
  HelpCircle, RotateCcw, Sparkles, Hash, Calendar, Zap, IndianRupee
} from 'lucide-react';

export function ExtractedFieldVerification({ 
  extractedData, 
  lang = 'te', 
  t, 
  onConfirm, 
  onCancel 
}) {
  const fields = extractedData?.fields || {};

  // Initialize editable field values from extracted OCR
  const [prevReading, setPrevReading] = useState(() => 
    fields.previous_reading?.value ?? 14210
  );
  const [currReading, setCurrReading] = useState(() => 
    fields.current_reading?.value ?? 14352
  );
  const [unitsConsumed, setUnitsConsumed] = useState(() => 
    fields.units_consumed?.value ?? 142
  );
  const [billingDays, setBillingDays] = useState(() => 
    fields.billing_days?.value ?? 30
  );
  const [totalPayable, setTotalPayable] = useState(() => 
    fields.total_amount_payable?.value ?? 640
  );

  // Field statuses (Verified: green, Needs Verification: amber, Calculated: blue)
  const getInitialStatus = (fieldKey, defaultStatus) => {
    const fObj = fields[fieldKey];
    if (!fObj) return defaultStatus;
    if (fObj.is_uncertain || (fObj.confidence && fObj.confidence < 0.75)) {
      return 'needs_verification';
    }
    return defaultStatus;
  };

  const [statusPrev, setStatusPrev] = useState(() => getInitialStatus('previous_reading', 'verified'));
  const [statusCurr, setStatusCurr] = useState(() => getInitialStatus('current_reading', 'verified'));
  const [statusUnits, setStatusUnits] = useState(() => getInitialStatus('units_consumed', 'calculated'));
  const [statusDays, setStatusDays] = useState(() => getInitialStatus('billing_days', 'verified'));
  const [statusTotal, setStatusTotal] = useState(() => getInitialStatus('total_amount_payable', 'verified'));

  // Masked service connection number (Privacy protection)
  const rawServiceNo = fields.service_number?.value || extractedData?.service_number || '100428951';
  const maskServiceNo = (num) => {
    const s = String(num);
    if (s.length <= 4) return s;
    return s.substring(0, Math.min(5, s.length - 4)) + '****';
  };

  // Real-time calculation of reading difference: Current Reading - Previous Reading
  const pNum = Number(prevReading) || 0;
  const cNum = Number(currReading) || 0;
  const multiplier = Number(fields.multiplying_factor?.value || 1.0);
  const calculatedDiff = Math.max(0, Math.round((cNum >= pNum ? (cNum - pNum) : (10000 - pNum + cNum)) * multiplier));

  // Discrepancy flag
  const uNum = Number(unitsConsumed) || 0;
  const hasDiscrepancy = Math.abs(calculatedDiff - uNum) > 1.0 && pNum > 0 && cNum > 0;

  const handleUseDifference = () => {
    setUnitsConsumed(calculatedDiff);
    setStatusUnits('calculated');
  };

  const handleUseStated = () => {
    // Keep stated units, set status to verified
    setStatusUnits('verified');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    // Prepare confirmed fields dictionary
    const confirmedFields = {
      ...fields,
      previous_reading: { ...fields.previous_reading, value: Number(prevReading) || 0 },
      current_reading: { ...fields.current_reading, value: Number(currReading) || 0 },
      units_consumed: { ...fields.units_consumed, value: Number(unitsConsumed) || 0 },
      billing_days: { ...fields.billing_days, value: Number(billingDays) || 30 },
      total_amount_payable: { ...fields.total_amount_payable, value: Number(totalPayable) || 0 },
      multiplying_factor: { value: multiplier },
      discom: { value: extractedData?.discom || fields.discom?.value || 'TGSPDCL' },
      service_number: { value: rawServiceNo }
    };

    onConfirm(confirmedFields);
  };

  // Status Badge Component
  const renderStatusBadge = (statusType) => {
    if (statusType === 'verified') {
      return (
        <span className="status-badge-verified">
          <CheckCircle2 size={13} />
          <span>{t.statusVerified}</span>
        </span>
      );
    }
    if (statusType === 'needs_verification') {
      return (
        <span className="status-badge-needs-verification">
          <AlertTriangle size={13} />
          <span>{t.statusNeedsVerification}</span>
        </span>
      );
    }
    return (
      <span className="status-badge-calculated">
        <Calculator size={13} />
        <span>{t.statusCalculated}</span>
      </span>
    );
  };

  return (
    <div className="verification-screen-wrapper">
      {/* Top Header Card */}
      <div className="verification-header-card">
        <div className="verification-header-left">
          <div className="verification-icon-circle">
            <ShieldCheck size={28} />
          </div>
          <div>
            <h2 className="verification-title">{t.verificationHeading}</h2>
            <p className="verification-subtitle">{t.verificationSub}</p>
          </div>
        </div>

        {/* PII Masked Service Badge */}
        <div className="service-number-masked-badge">
          <Hash size={14} />
          <span>{t.serviceNoMasked}: <strong>{maskServiceNo(rawServiceNo)}</strong></span>
        </div>
      </div>

      {/* Discrepancy Banner (if reading difference != stated units) */}
      {hasDiscrepancy && (
        <div className="verification-discrepancy-card">
          <div className="discrepancy-icon-col">
            <AlertTriangle size={24} color="#d97706" />
          </div>
          <div className="discrepancy-content-col">
            <h4 className="discrepancy-title">{t.discrepancyNoticeTitle}</h4>
            <p className="discrepancy-text">
              {lang === 'te' 
                ? `మీటర్ రీడింగుల వ్యత్యాసం ${calculatedDiff} యూనిట్లు (${cNum} - ${pNum}), కానీ బిల్లులో ${uNum} యూనిట్లుగా ఉంది. ఏ విలువను ఉపయోగించాలో దయచేసి నిర్ధారించండి:`
                : `Calculated difference from meter readings is ${calculatedDiff} units (${cNum} - ${pNum}), but the bill specifies ${uNum} units. Please confirm which value to use:`
              }
            </p>
            <div className="discrepancy-actions-row">
              <button
                type="button"
                onClick={handleUseDifference}
                className="discrepancy-choice-btn btn-use-diff"
              >
                <Calculator size={14} />
                <span>{t.useDifferenceBtn} ({calculatedDiff} kWh)</span>
              </button>

              <button
                type="button"
                onClick={handleUseStated}
                className="discrepancy-choice-btn btn-use-stated"
              >
                <CheckCircle2 size={14} />
                <span>{t.useStatedBtn} ({uNum} kWh)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5 Organized Field Cards Grid */}
      <form onSubmit={handleFormSubmit}>
        <div className="verification-cards-grid">
          {/* Card A: Previous Meter Reading */}
          <div className={`field-verify-card ${statusPrev === 'needs_verification' ? 'card-amber' : ''}`}>
            <div className="card-field-header">
              <div className="field-label-group">
                <span className="field-letter-tag">A</span>
                <label htmlFor="prev-reading-input" className="field-title-label">
                  {t.fieldPreviousReading}
                </label>
              </div>
              {renderStatusBadge(statusPrev)}
            </div>

            <div className="field-input-box">
              <input
                id="prev-reading-input"
                type="number"
                step="any"
                value={prevReading}
                onChange={(e) => {
                  setPrevReading(e.target.value);
                  setStatusPrev('verified');
                }}
                className="verify-number-input"
                placeholder="0"
                required
              />
            </div>
            <span className="field-helper-hint">
              {lang === 'te' ? 'మునుపటి నెల మీటర్ రీడింగ్' : 'Previous cumulative reading'}
            </span>
          </div>

          {/* Card B: Current Meter Reading */}
          <div className={`field-verify-card ${statusCurr === 'needs_verification' ? 'card-amber' : ''}`}>
            <div className="card-field-header">
              <div className="field-label-group">
                <span className="field-letter-tag">B</span>
                <label htmlFor="curr-reading-input" className="field-title-label">
                  {t.fieldCurrentReading}
                </label>
              </div>
              {renderStatusBadge(statusCurr)}
            </div>

            <div className="field-input-box">
              <input
                id="curr-reading-input"
                type="number"
                step="any"
                value={currReading}
                onChange={(e) => {
                  setCurrReading(e.target.value);
                  setStatusCurr('verified');
                }}
                className="verify-number-input"
                placeholder="0"
                required
              />
            </div>
            <span className="field-helper-hint">
              {lang === 'te' ? 'ఈ నెల మీటర్ రీడింగ్' : 'Current cumulative reading'}
            </span>
          </div>

          {/* Card C: Units Consumed (kWh) */}
          <div className="field-verify-card card-accent-teal">
            <div className="card-field-header">
              <div className="field-label-group">
                <span className="field-letter-tag">C</span>
                <label htmlFor="units-consumed-input" className="field-title-label">
                  {t.fieldUnitsConsumed}
                </label>
              </div>
              {renderStatusBadge(statusUnits)}
            </div>

            <div className="field-input-box">
              <input
                id="units-consumed-input"
                type="number"
                step="any"
                value={unitsConsumed}
                onChange={(e) => {
                  setUnitsConsumed(e.target.value);
                  setStatusUnits('verified');
                }}
                className="verify-number-input units-bold"
                placeholder="0"
                required
              />
              <span className="input-unit-adornment">kWh</span>
            </div>

            <div className="calc-validation-hint">
              <Calculator size={13} />
              <span>
                {cNum} - {pNum} = <strong>{calculatedDiff} kWh</strong>
              </span>
            </div>
          </div>

          {/* Card D: Billing Days */}
          <div className="field-verify-card">
            <div className="card-field-header">
              <div className="field-label-group">
                <span className="field-letter-tag">D</span>
                <label htmlFor="billing-days-input" className="field-title-label">
                  {t.fieldBillingDays}
                </label>
              </div>
              {renderStatusBadge(statusDays)}
            </div>

            <div className="field-input-box">
              <input
                id="billing-days-input"
                type="number"
                value={billingDays}
                onChange={(e) => {
                  setBillingDays(e.target.value);
                  setStatusDays('verified');
                }}
                className="verify-number-input"
                placeholder="30"
                min="1"
                max="90"
                required
              />
              <span className="input-unit-adornment">{t.daysSuffix}</span>
            </div>
            <span className="field-helper-hint">
              {lang === 'te' ? 'రెండు రీడింగుల మధ్య కాలం' : 'Billing period duration'}
            </span>
          </div>

          {/* Card E: Total Amount Payable */}
          <div className="field-verify-card card-highlight-payable">
            <div className="card-field-header">
              <div className="field-label-group">
                <span className="field-letter-tag">E</span>
                <label htmlFor="total-payable-input" className="field-title-label">
                  {t.fieldTotalPayable}
                </label>
              </div>
              {renderStatusBadge(statusTotal)}
            </div>

            <div className="field-input-box">
              <span className="currency-prefix-sign">₹</span>
              <input
                id="total-payable-input"
                type="number"
                step="0.01"
                value={totalPayable}
                onChange={(e) => {
                  setTotalPayable(e.target.value);
                  setStatusTotal('verified');
                }}
                className="verify-number-input payable-bold"
                placeholder="0.00"
                required
              />
            </div>
            <span className="field-helper-hint text-teal">
              {lang === 'te' ? 'టారిఫ్ నిబంధనల ప్రకారం లెక్కించబడుతుంది' : 'Validated deterministically by TGERC tariff engine'}
            </span>
          </div>
        </div>

        {/* Action Controls Row */}
        <div className="verification-actions-bar">
          <button
            type="button"
            onClick={onCancel}
            className="verification-cancel-btn"
          >
            <RotateCcw size={16} />
            <span>{t.cancelUpload}</span>
          </button>

          <button
            type="submit"
            className="verification-confirm-btn"
          >
            <span>{t.confirmAndContinue}</span>
            <ArrowRight size={20} />
          </button>
        </div>
      </form>
    </div>
  );
}
