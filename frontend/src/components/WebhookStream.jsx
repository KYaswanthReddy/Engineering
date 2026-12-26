import { RefreshCw } from 'lucide-react';
import { PlatformIcon } from './PlatformIcon.jsx';
import { formatRelativeTime } from '../utils/format.js';

export function WebhookStream({ events, onRefresh }) {
  return (
    <section id="webhooks" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">Audit & Webhooks</div>
            <h2 className="section-title">Recent API activity stream</h2>
            <p className="section-desc">
              Live log of webhook deliveries, status toggles, key hint rotations, health pings, and
              console executions.
            </p>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onRefresh}>
            <RefreshCw size={14} />
            Refresh
          </button>
        </div>

        <div className="panel-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="table-wrap">
            <table className="events-table">
              <thead>
                <tr>
                  <th>Platform</th>
                  <th>Event</th>
                  <th>Message</th>
                  <th>Status</th>
                  <th>Latency</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {events.map((ev) => (
                  <tr key={ev._id || `${ev.platformSlug}-${ev.timestamp}`}>
                    <td>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 8,
                          color: 'var(--text-primary)',
                          fontWeight: 600
                        }}
                      >
                        <PlatformIcon slug={ev.platformSlug} size={14} />
                        {ev.platformName}
                      </span>
                    </td>
                    <td>
                      <span className={`event-type-tag is-${ev.severity || 'info'}`}>
                        {ev.type.replace('_', ' ')}
                      </span>
                    </td>
                    <td style={{ color: 'var(--text-primary)' }}>{ev.message}</td>
                    <td className="mono">{ev.statusCode}</td>
                    <td className="mono">{ev.latencyMs > 0 ? `${ev.latencyMs} ms` : '—'}</td>
                    <td style={{ whiteSpace: 'nowrap' }}>{formatRelativeTime(ev.timestamp)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
