import React, { useState, useEffect, useRef } from 'react';
import { 
  FileText, Upload, Volume2, Play, Pause, RotateCcw, 
  CheckCircle, AlertTriangle, ShieldCheck, Zap, Sliders, Eye
} from 'lucide-react';

export function ExplainItTab({ lang, t }) {
  const [samples, setSamples] = useState([]);
  const [selectedSampleId, setSelectedSampleId] = useState('tgspdcl_standard_142');
  const [loading, setLoading] = useState(false);
  const [extraction, setExtraction] = useState(null);
  const [calculation, setCalculation] = useState(null);
  const [explanation, setExplanation] = useState(null);
  const [activeHighlightKey, setActiveHighlightKey] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editableFields, setEditableFields] = useState({});
  const [isGruhaJyothi, setIsGruhaJyothi] = useState(true);
  
  // Audio state
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioSpeed, setAudioSpeed] = useState(1.0);
  const utteranceRef = useRef(null);

  // Load sample list on mount
  useEffect(() => {
    fetch('/api/samples')
      .then(r => r.json())
      .then(d => {
        if (d.samples) setSamples(d.samples);
      })
      .catch(console.error);
    
    // Process initial bill
    loadBill('tgspdcl_standard_142');
  }, []);

  const loadBill = async (sampleId) => {
    setLoading(true);
    setSelectedSampleId(sampleId);
    setActiveHighlightKey(null);

    try {
      const formData = new FormData();
      formData.append('sample_id', sampleId);

      const procRes = await fetch('/api/bill/process', {
        method: 'POST',
        body: formData
      });
      const ext = await procRes.json();
      setExtraction(ext);

      // Initialize editable fields
      const initFields = {};
      Object.entries(ext.fields || {}).forEach(([k, v]) => {
        initFields[k] = v.value;
      });
      setEditableFields(initFields);

      // Calculate bill deterministically
      await recompute(initFields, sampleId, isGruhaJyothi);
    } catch (err) {
      console.error('Load bill error:', err);
    } finally {
      setLoading(false);
    }
  };

  const recompute = async (fieldsToCalc, sampleId, gjEnrolled) => {
    try {
      const calcRes = await fetch('/api/bill/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sample_id: sampleId || selectedSampleId,
          fields: fieldsToCalc,
          user_enrolled_gj: gjEnrolled
        })
      });
      const data = await calcRes.json();
      if (data.success) {
        setCalculation(data.calculation);
        setExplanation(data.explanation);
      }
    } catch (err) {
      console.error('Recompute error:', err);
    }
  };

  // Custom File Upload
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const procRes = await fetch('/api/bill/process', {
        method: 'POST',
        body: formData
      });
      const ext = await procRes.json();
      if (ext.success) {
        setExtraction(ext);
        const initFields = {};
        Object.entries(ext.fields || {}).forEach(([k, v]) => {
          initFields[k] = v.value;
        });
        setEditableFields(initFields);
        await recompute(initFields, 'custom_upload', isGruhaJyothi);
      } else {
        alert(lang === 'te' ? ext.message_te : ext.message_en);
      }
    } catch (err) {
      console.error('File upload error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Web Speech Synthesis
  const handlePlayAudio = () => {
    const synth = window.speechSynthesis;
    if (!synth) return;

    if (synth.paused) {
      synth.resume();
      setAudioPlaying(true);
      return;
    }

    synth.cancel();
    const text = lang === 'te' ? explanation?.summary_te : explanation?.summary_en;
    if (!text) return;

    const utt = new SpeechSynthesisUtterance(text);
    utt.rate = audioSpeed;

    const voices = synth.getVoices();
    const teluguVoice = voices.find(v => v.lang.includes('te') || v.name.includes('Telugu'));
    const indianVoice = voices.find(v => v.lang.includes('en-IN') || v.name.includes('India'));

    if (lang === 'te' && teluguVoice) {
      utt.voice = teluguVoice;
    } else if (indianVoice) {
      utt.voice = indianVoice;
    }

    utt.onstart = () => setAudioPlaying(true);
    utt.onend = () => setAudioPlaying(false);
    utt.onerror = () => setAudioPlaying(false);

    utteranceRef.current = utt;
    synth.speak(utt);
  };

  const handlePauseAudio = () => {
    const synth = window.speechSynthesis;
    if (synth && synth.speaking) {
      synth.pause();
      setAudioPlaying(false);
    }
  };

  const handleReplayAudio = () => {
    window.speechSynthesis?.cancel();
    handlePlayAudio();
  };

  // Get active region coordinates
  const activeRegion = activeHighlightKey && extraction?.fields?.[activeHighlightKey]?.region;

  return (
    <div>
      {/* 1-Click Sample Bill Selector */}
      <div className="card-box">
        <div className="card-title-row">
          <h2 className="card-heading">
            <Zap size={22} color="#2563eb" />
            <span>{t.sampleTitle}</span>
          </h2>
          <span className="badge-chip badge-verified">
            <ShieldCheck size={14} /> TGERC Verified
          </span>
        </div>

        <div className="samples-grid">
          {samples.map((s) => (
            <div
              key={s.id}
              className={`sample-item ${s.id === selectedSampleId ? 'active' : ''}`}
              onClick={() => loadBill(s.id)}
            >
              <div style={{ fontWeight: 700, fontSize: '0.92rem', color: '#0f172a', marginBottom: '4px' }}>
                {s.title}
              </div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <strong>{s.discom}</strong>
                <span>•</span>
                <span>{s.units} Units</span>
                <span>•</span>
                <span style={{ fontWeight: 700, color: s.total === 0 ? '#10b981' : '#1d4ed8' }}>
                  ₹{s.total}
                </span>
              </div>
              {s.is_gruha_jyothi && (
                <span className="badge-chip badge-verified" style={{ position: 'absolute', top: '8px', right: '8px', fontSize: '0.65rem' }}>
                  Zero Bill
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Dropzone & Dynamic File Intake */}
        <label className="dropzone-area" style={{ display: 'block' }}>
          <Upload size={32} color="#3b82f6" style={{ margin: '0 auto 8px' }} />
          <div style={{ fontWeight: 700, fontSize: '0.95rem', color: '#1e293b' }}>
            {t.dropzoneText}
          </div>
          <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '3px' }}>
            {t.dropzoneSub}
          </div>
          <input
            type="file"
            accept="image/jpeg,image/png,application/pdf"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
        </label>
      </div>

      {/* Main Dynamic View: Left = Bill Preview with interactive overlay, Right = Explanation & Table */}
      {explanation && (
        <div className="bill-display-grid">
          
          {/* Left: Bill Image with Interactive Bounding Overlay */}
          <div className="card-box" style={{ padding: '1rem' }}>
            <div className="card-title-row" style={{ marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '0.92rem' }}>
                <Eye size={18} color="#2563eb" />
                <span>{t.billPreviewTitle}</span>
              </div>
              <span className="badge-chip badge-verified">
                {extraction?.discom || 'TGSPDCL'}
              </span>
            </div>

            <div className="bill-canvas-wrapper">
              <img
                src={selectedSampleId ? `/api/samples/${selectedSampleId}/image` : '/api/samples/tgspdcl_standard_142/image'}
                alt="Electricity Bill Preview"
              />
              {activeRegion && (
                <div
                  className="highlight-box-active"
                  style={{
                    left: `${activeRegion.x}%`,
                    top: `${activeRegion.y}%`,
                    width: `${activeRegion.w}%`,
                    height: `${activeRegion.h}%`
                  }}
                />
              )}
            </div>

            <p style={{ fontSize: '0.78rem', color: '#64748b', textAlign: 'center', marginTop: '0.75rem' }}>
              {t.tapToHighlight}
            </p>

            {/* In-Place Values Editor (FR-EXT-04) */}
            <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.88rem', fontWeight: 700 }}>
                  <Sliders size={16} />
                  <span>{t.editValuesBtn}</span>
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.78rem', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={isGruhaJyothi}
                    onChange={(e) => {
                      setIsGruhaJyothi(e.target.checked);
                      recompute(editableFields, selectedSampleId, e.target.checked);
                    }}
                    style={{ accentColor: '#10b981' }}
                  />
                  <strong>{t.gjToggleLabel}</strong>
                </label>
              </div>

              {isEditing ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', background: '#f8fafc', padding: '0.75rem', borderRadius: '8px' }}>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: '#64748b' }}>Units Billed:</label>
                    <input
                      type="number"
                      value={editableFields.units_consumed || 0}
                      onChange={(e) => setEditableFields({ ...editableFields, units_consumed: parseFloat(e.target.value) || 0 })}
                      style={{ width: '100%', padding: '4px 8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '0.75rem', color: '#64748b' }}>Billing Days:</label>
                    <input
                      type="number"
                      value={editableFields.billing_days || 30}
                      onChange={(e) => setEditableFields({ ...editableFields, billing_days: parseInt(e.target.value) || 30 })}
                      style={{ width: '100%', padding: '4px 8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                    />
                  </div>
                  <div style={{ gridColumn: 'span 2', display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
                    <button
                      onClick={() => {
                        setIsEditing(false);
                        recompute(editableFields, selectedSampleId, isGruhaJyothi);
                      }}
                      className="btn-act btn-primary"
                      style={{ padding: '0.35rem 0.85rem', fontSize: '0.8rem' }}
                    >
                      {t.saveValuesBtn}
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn-act btn-outline"
                  style={{ width: '100%', padding: '0.45rem', fontSize: '0.82rem' }}
                >
                  ✏️ {t.editValuesBtn}
                </button>
              )}
            </div>

          </div>

          {/* Right: Explanation, Narration & Itemized Breakdown */}
          <div>
            
            {/* Summary & Web Speech Audio */}
            <div className="card-box">
              <div className="card-title-row">
                <h3 className="card-heading">
                  <FileText size={20} color="#2563eb" />
                  <span>{t.summaryHeading}</span>
                </h3>
                <span className="badge-chip badge-verified">
                  {explanation.provenance_passed ? t.provenanceOk : t.provenanceFallback}
                </span>
              </div>

              <p style={{ fontSize: '1.02rem', color: '#1e293b', lineHeight: 1.6, marginBottom: '1rem' }}>
                {lang === 'te' ? explanation.summary_te : explanation.summary_en}
              </p>

              {/* Dynamic Audio Bar with Wave Animation */}
              <div className="audio-card-bar">
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <button
                    onClick={audioPlaying ? handlePauseAudio : handlePlayAudio}
                    className="btn-act btn-primary"
                    style={{
                      borderRadius: '50%', width: '42px', height: '42px', padding: 0,
                      background: audioPlaying ? '#0f766e' : '#2563eb'
                    }}
                  >
                    {audioPlaying ? <Pause size={20} /> : <Play size={20} />}
                  </button>
                  <button
                    onClick={handleReplayAudio}
                    className="btn-act btn-outline"
                    style={{ borderRadius: '50%', width: '38px', height: '38px', padding: 0 }}
                    title="Replay"
                  >
                    <RotateCcw size={16} />
                  </button>

                  <div className="audio-equalizer">
                    <div className={`equalizer-bar ${audioPlaying ? 'animating' : ''}`} />
                    <div className={`equalizer-bar ${audioPlaying ? 'animating' : ''}`} />
                    <div className={`equalizer-bar ${audioPlaying ? 'animating' : ''}`} />
                    <div className={`equalizer-bar ${audioPlaying ? 'animating' : ''}`} />
                    <div className={`equalizer-bar ${audioPlaying ? 'animating' : ''}`} />
                  </div>

                  <span style={{ fontSize: '0.88rem', fontWeight: 700, color: '#065f46' }}>
                    {t.audioTitle}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}>
                  <span>{t.audioSpeed}:</span>
                  <select
                    value={audioSpeed}
                    onChange={(e) => setAudioSpeed(parseFloat(e.target.value))}
                    style={{ padding: '3px 6px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                  >
                    <option value={0.85}>0.85x</option>
                    <option value={1.0}>1.0x</option>
                    <option value={1.25}>1.25x</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Itemized Table with Certitude Badges */}
            <div className="card-box">
              <div className="card-title-row">
                <h3 className="card-heading">
                  <span>📑</span>
                  <span>{t.chargesTableTitle}</span>
                </h3>
              </div>

              <table className="charges-list">
                <tbody>
                  {explanation.items?.map((item) => {
                    const isSelected = activeHighlightKey === item.field_key;
                    const badgeClass = item.badge === 'verified' 
                      ? 'badge-verified' 
                      : (item.badge === 'calculated' ? 'badge-calculated' : 'badge-estimated');
                    const badgeLabel = item.badge === 'verified' 
                      ? t.verifiedBadge 
                      : (item.badge === 'calculated' ? t.calculatedBadge : t.estimatedBadge);

                    return (
                      <tr
                        key={item.id}
                        className={`charge-item-row ${isSelected ? 'selected' : ''}`}
                        onMouseEnter={() => setActiveHighlightKey(item.field_key)}
                        onClick={() => setActiveHighlightKey(item.field_key)}
                      >
                        <td style={{ width: '20px', color: '#2563eb', fontWeight: 800 }}>•</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <strong style={{ fontSize: '0.95rem', color: '#0f172a' }}>
                              {lang === 'te' ? item.label_te : item.label_en}
                            </strong>
                            <span className={`badge-chip ${badgeClass}`}>
                              {badgeLabel}
                            </span>
                          </div>
                          <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '3px' }}>
                            {lang === 'te' ? item.explanation_te : item.explanation_en}
                          </div>

                          {/* Expandable Tier Breakdown for Energy Charges */}
                          {item.slab_breakdown && (
                            <div style={{ marginTop: '6px', background: '#f8fafc', padding: '6px 10px', borderRadius: '6px', fontSize: '0.78rem' }}>
                              {item.slab_breakdown.map((s, idx) => (
                                <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', color: '#334155' }}>
                                  <span>{s.slab_name} ({s.units} u @ ₹{s.rate}):</span>
                                  <strong>₹{s.amount.toFixed(2)}</strong>
                                </div>
                              ))}
                            </div>
                          )}
                        </td>
                        <td style={{ textAlign: 'right', fontWeight: 800, fontSize: '1.08rem', color: item.amount < 0 ? '#10b981' : '#0f172a' }}>
                          {item.value_display}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {/* Neutral Discrepancy Note (FR-CAL-08, BR-03) */}
              <div style={{
                marginTop: '1.25rem', padding: '0.85rem 1rem', borderRadius: '8px',
                background: explanation.match_status === 'Match' ? '#f0fdf4' : '#fffbeb',
                border: explanation.match_status === 'Match' ? '1px solid #86efac' : '1px solid #fde68a',
                display: 'flex', alignItems: 'flex-start', gap: '8px'
              }}>
                {explanation.match_status === 'Match' 
                  ? <CheckCircle size={20} color="#15803d" />
                  : <AlertTriangle size={20} color="#d97706" />
                }
                <div style={{ fontSize: '0.85rem', color: explanation.match_status === 'Match' ? '#166534' : '#92400e' }}>
                  <strong>{explanation.match_status === 'Match' ? t.toleranceMatch : t.toleranceMismatch}</strong>
                  <p style={{ marginTop: '2px' }}>
                    {lang === 'te' ? explanation.explanation_note_te : explanation.explanation_note_en}
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      )}
    </div>
  );
}
