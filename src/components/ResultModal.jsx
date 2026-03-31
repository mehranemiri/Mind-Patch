import { getMonitorRecommendations } from '../data/gameData';
import './ResultModal.css';

const priorityColors = {
  CRITICAL: { bg: '#FF2020', text: '#fff', label: '⚠️ CRITICAL' },
  HIGH:     { bg: '#FF8C00', text: '#fff', label: '🔴 HIGH PRIORITY' },
  MEDIUM:   { bg: '#FFD700', text: '#111', label: '🟡 MEDIUM' },
  LOW:      { bg: '#28A745', text: '#fff', label: '🟢 ROUTINE' },
};

export default function ResultModal({ rows, onClose }) {
  if (!rows || !rows.length) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>ER Monitor Configuration Guide</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          {rows.map((row, i) => {
            if (!row.patient || !row.condition || !row.monitorParam) return null;
            const rec = getMonitorRecommendations(row.patient, row.condition, row.monitorParam);
            const priority = priorityColors[rec.priority] || priorityColors.LOW;
            return (
              <div className="case-card" key={i}>
                <div className="case-header">
                  <div className="case-badge">Case {i + 1}</div>
                  <div className="case-summary">
                    <span className="case-patient">{row.patient.label}</span>
                    <span className="case-divider">→</span>
                    <span className="case-condition">{row.condition.fullName}</span>
                    <span className="case-divider">→</span>
                    <span className="case-monitor">{row.monitorParam.fullName}</span>
                  </div>
                </div>

                <div className="case-detail">
                  <div className="condition-context">
                    <p className="condition-description">{row.condition.description}</p>
                  </div>

                  <div className="monitor-rec" style={{ borderLeftColor: priority.bg }}>
                    <div className="monitor-rec-header" style={{ background: priority.bg }}>
                      <span style={{ color: priority.text }}>{priority.label}</span>
                      <span style={{ color: priority.text }} className="monitor-rec-param">
                        {row.monitorParam.label}
                      </span>
                    </div>
                    <div className="monitor-rec-setting">
                      <span className="setting-label">Recommended Setting:</span>
                      <span className="setting-value">{rec.setting}</span>
                    </div>
                    <div className="monitor-rec-note">
                      <span className="note-icon">💡</span>
                      <span className="note-text">{rec.note}</span>
                    </div>
                    <div className="monitor-tip">
                      <span className="tip-icon">📋</span>
                      <span className="tip-text">{row.monitorParam.tip}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="modal-footer">
          <button className="modal-btn" onClick={onClose}>Got it — Spin again!</button>
        </div>
      </div>
    </div>
  );
}

// Single row modal variant
export function SingleRowModal({ patient, condition, monitorParam, onClose }) {
  if (!patient || !condition || !monitorParam) return null;
  const rec = getMonitorRecommendations(patient, condition, monitorParam);
  const priority = priorityColors[rec.priority] || priorityColors.LOW;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container modal-single" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Monitor Configuration</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="case-card">
            <div className="case-header">
              <div className="case-summary">
                <span className="case-patient">{patient.label}</span>
                <span className="case-divider">·</span>
                <span className="case-condition">{condition.fullName}</span>
              </div>
            </div>
            <div className="case-detail">
              <div className="condition-context">
                <p className="condition-description">{condition.description}</p>
              </div>
              <div className="monitor-rec" style={{ borderLeftColor: priority.bg }}>
                <div className="monitor-rec-header" style={{ background: priority.bg }}>
                  <span style={{ color: priority.text }}>{priority.label}</span>
                  <span style={{ color: priority.text }} className="monitor-rec-param">
                    {monitorParam.label}
                  </span>
                </div>
                <div className="monitor-rec-setting">
                  <span className="setting-label">Recommended Setting:</span>
                  <span className="setting-value">{rec.setting}</span>
                </div>
                <div className="monitor-rec-note">
                  <span className="note-icon">💡</span>
                  <span className="note-text">{rec.note}</span>
                </div>
                <div className="monitor-tip">
                  <span className="tip-icon">📋</span>
                  <span className="tip-text">{monitorParam.tip}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="modal-btn" onClick={onClose}>Got it!</button>
        </div>
      </div>
    </div>
  );
}
