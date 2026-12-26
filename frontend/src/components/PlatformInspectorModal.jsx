import { useEffect, useState } from 'react';
import { Activity, KeyRound, Trash2, X } from 'lucide-react';
import { PlatformIcon } from './PlatformIcon.jsx';
import { formatRelativeTime, getStatusLabel } from '../utils/format.js';

export function PlatformInspectorModal({
  platform,
  onClose,
  onPing,
  onRotateKey,
  onUpdateLimit,
  onDelete
}) {
  const [dailyLimit, setDailyLimit] = useState(platform?.dailyLimit || 5000);
  const [busyAction, setBusyAction] = useState('');

  useEffect(() => {
    if (platform) setDailyLimit(platform.dailyLimit);
  }, [platform]);

  if (!platform) return null;

  const runAction = async (label, fn) => {
    setBusyAction(label);
    try {
      await fn();
    } finally {
      setBusyAction('');
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="card-identity">
            <span className="platform-icon-chip" style={{ width: 44, height: 44 }}>
              <PlatformIcon slug={platform.slug} size={22} color={platform.accentColor} />
            </span>
            <div>
              <h3 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>{platform.name}</h3>
              <div className="card-version">
                {platform.apiVersion} · {platform.handle || `@${platform.slug}`}
              </div>
            </div>
          </div>

          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <div className="modal-grid-2" style={{ marginBottom: 14 }}>
          <div className="inspector-box" style={{ marginBottom: 0 }}>
            <div className="inspector-box-label">Status</div>
            <span className={`status-badge is-${platform.status}`}>
              <span className="status-dot" />
              {getStatusLabel(platform.status)}
            </span>
          </div>

          <div className="inspector-box" style={{ marginBottom: 0 }}>
            <div className="inspector-box-label">Avg Latency / Uptime</div>
            <div className="mono" style={{ fontSize: 13.5, fontWeight: 600 }}>
              {platform.enabled ? `${platform.avgLatencyMs} ms` : 'Paused'} ·{' '}
              {platform.uptimePercent}%
            </div>
          </div>
        </div>

        <div className="inspector-box">
          <div className="inspector-box-label">Masked API Key & Fingerprint</div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              flexWrap: 'wrap'
            }}
          >
            <div className="mono" style={{ fontSize: 13 }}>
              {platform.keyHint}
              <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
                sha256:{platform.keyFingerprint} · rotated {formatRelativeTime(platform.keyRotatedAt)}
              </div>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={busyAction === 'rotate'}
              onClick={() => runAction('rotate', () => onRotateKey(platform.slug))}
            >
              <KeyRound size={13} />
              {busyAction === 'rotate' ? 'Rotating...' : 'Rotate Hint'}
            </button>
          </div>
        </div>

        <div className="inspector-box">
          <div className="inspector-box-label">Base Endpoint</div>
          <div className="mono" style={{ fontSize: 12.5, wordBreak: 'break-all' }}>
            {platform.baseUrl}
          </div>
        </div>

        <div className="inspector-box">
          <div className="inspector-box-label">Granted OAuth Scopes</div>
          <div className="scopes-list">
            {(platform.scopes || []).map((scope) => (
              <span key={scope} className="scope-pill">
                {scope}
              </span>
            ))}
          </div>
        </div>

        <div className="form-field" style={{ marginBottom: 0 }}>
          <label htmlFor="daily-limit-input" className="form-label">
            Daily Request Limit
          </label>
          <div style={{ display: 'flex', gap: 10 }}>
            <input
              id="daily-limit-input"
              type="number"
              min={100}
              step={100}
              className="form-input mono"
              value={dailyLimit}
              onChange={(e) => setDailyLimit(e.target.value)}
            />
            <button
              type="button"
              className="btn btn-secondary"
              disabled={busyAction === 'limit'}
              onClick={() => runAction('limit', () => onUpdateLimit(platform.slug, Number(dailyLimit)))}
            >
              Save
            </button>
          </div>
        </div>

        <div className="modal-actions" style={{ justifyContent: 'space-between' }}>
          <div>
            {platform.isCustom && (
              <button
                type="button"
                className="btn btn-danger btn-sm"
                disabled={busyAction === 'delete'}
                onClick={() => runAction('delete', () => onDelete(platform.slug))}
              >
                <Trash2 size={13} />
                Remove
              </button>
            )}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              disabled={busyAction === 'ping'}
              onClick={() => runAction('ping', () => onPing(platform.slug))}
            >
              <Activity size={13} />
              {busyAction === 'ping' ? 'Pinging...' : 'Ping API'}
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
