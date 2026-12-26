import { KeyRound, SlidersHorizontal } from 'lucide-react';
import { PlatformIcon } from './PlatformIcon.jsx';
import {
  formatCompact,
  formatRelativeTime,
  getQuotaColor,
  getStatusLabel
} from '../utils/format.js';

export function PlatformCard({ platform, isToggling, onToggle, onInspect }) {
  const pct = Math.min(
    100,
    Math.round(((platform.requestsToday || 0) / Math.max(1, platform.dailyLimit || 1)) * 100)
  );
  const quotaColor = getQuotaColor(platform.requestsToday, platform.dailyLimit);

  return (
    <article className={`platform-card ${platform.enabled ? '' : 'is-paused'}`}>
      <div className="card-header">
        <div className="card-identity">
          <span className="platform-icon-chip">
            <PlatformIcon slug={platform.slug} size={18} color={platform.accentColor} />
          </span>
          <div className="card-title-wrap">
            <h3 className="card-name">{platform.name}</h3>
            <div className="card-version">{platform.apiVersion}</div>
          </div>
        </div>

        <button
          type="button"
          className={`toggle-btn ${platform.enabled ? 'is-on' : ''}`}
          role="switch"
          aria-checked={platform.enabled}
          aria-label={`Toggle ${platform.name} API`}
          disabled={isToggling}
          onClick={() => onToggle(platform.slug)}
        >
          <span className="toggle-thumb" />
        </button>
      </div>

      <div className="card-meta-row">
        <span className={`status-badge is-${platform.status}`}>
          <span className="status-dot" />
          {getStatusLabel(platform.status)}
        </span>
        <span className="card-latency">
          {platform.enabled ? `${platform.avgLatencyMs} ms` : '—'}
        </span>
      </div>

      <div className="quota-block">
        <div className="quota-label-row">
          <span>Daily quota</span>
          <span className="mono">
            {formatCompact(platform.requestsToday)} / {formatCompact(platform.dailyLimit)} ({pct}%)
          </span>
        </div>
        <div className="quota-bar" aria-label={`Quota usage ${pct}%`}>
          <div
            className="quota-fill"
            style={{ width: `${pct}%`, background: platform.enabled ? quotaColor : '#687488' }}
          />
        </div>
      </div>

      <div className="key-preview" title={`Key fingerprint sha256:${platform.keyFingerprint}`}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
          <KeyRound size={12} color="var(--text-muted)" />
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{platform.keyHint}</span>
        </span>
        <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
          {platform.webhookActive ? 'WH ON' : 'WH OFF'}
        </span>
      </div>

      <div className="card-footer">
        <span className="card-sync">Synced {formatRelativeTime(platform.lastSyncedAt)}</span>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => onInspect(platform)}
        >
          <SlidersHorizontal size={13} />
          Inspect
        </button>
      </div>
    </article>
  );
}
