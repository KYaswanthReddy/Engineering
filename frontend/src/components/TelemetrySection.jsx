import { useState } from 'react';
import { PlatformIcon } from './PlatformIcon.jsx';
import { formatCompact, getQuotaColor } from '../utils/format.js';

export function TelemetrySection({ metricsSeries, platforms }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const width = 660;
  const height = 240;
  const pad = { top: 20, right: 20, bottom: 32, left: 46 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const maxReq = Math.max(4000, ...metricsSeries.map((pt) => pt.requests));
  const points = metricsSeries.map((pt, idx) => {
    const x = pad.left + (metricsSeries.length > 1 ? (idx / (metricsSeries.length - 1)) * plotW : 0);
    const y = pad.top + plotH - (pt.requests / maxReq) * plotH;
    return { ...pt, x, y };
  });

  const linePath = points
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x.toFixed(1)} ${(pad.top + plotH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(pad.top + plotH).toFixed(1)} Z`
      : '';

  const hoveredPoint = hoveredIdx !== null ? points[hoveredIdx] : null;
  const quotaLeaders = [...platforms]
    .sort((a, b) => b.requestsToday / Math.max(1, b.dailyLimit) - a.requestsToday / Math.max(1, a.dailyLimit))
    .slice(0, 6);

  return (
    <section id="metrics" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">Live Telemetry</div>
            <h2 className="section-title">Traffic throughput & quota headroom</h2>
            <p className="section-desc">
              Hover any time bucket to inspect request volume, latency, and error spikes across your
              unified gateway.
            </p>
          </div>
        </div>

        <div className="telemetry-grid">
          <div className="panel-card">
            <div className="panel-head">
              <div>
                <h3 className="panel-title">24-Hour Request Volume</h3>
                <p className="panel-sub">Aggregated outbound calls across enabled social APIs</p>
              </div>
              <div className="chart-legend">
                <span className="legend-item">
                  <span className="legend-swatch" style={{ background: '#14d9a2' }} />
                  Requests
                </span>
                <span className="legend-item">
                  <span className="legend-swatch" style={{ background: '#f59e0b' }} />
                  Latency tooltip
                </span>
              </div>
            </div>

            <div className="chart-wrap">
              {hoveredPoint && (
                <div className="chart-tooltip mono">
                  <div style={{ color: 'var(--text-primary)', fontWeight: 600 }}>
                    {hoveredPoint.bucketHour} UTC
                  </div>
                  <div style={{ color: 'var(--accent)' }}>
                    {hoveredPoint.requests.toLocaleString()} req
                  </div>
                  <div style={{ color: 'var(--text-secondary)' }}>
                    {hoveredPoint.avgLatencyMs} ms · {hoveredPoint.errorCount} err
                  </div>
                </div>
              )}

              <svg
                className="chart-svg"
                viewBox={`0 0 ${width} ${height}`}
                role="img"
                aria-label="24-hour API request volume chart"
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <defs>
                  <linearGradient id="pulseAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#14D9A2" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#14D9A2" stopOpacity="0.01" />
                  </linearGradient>
                </defs>

                {[0, 0.25, 0.5, 0.75, 1].map((tick) => {
                  const y = pad.top + plotH - tick * plotH;
                  return (
                    <g key={tick}>
                      <line
                        x1={pad.left}
                        x2={width - pad.right}
                        y1={y}
                        y2={y}
                        stroke="rgba(255,255,255,0.06)"
                        strokeDasharray="3 4"
                      />
                      <text
                        x={pad.left - 8}
                        y={y + 4}
                        textAnchor="end"
                        fill="#687488"
                        fontSize="10.5"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {formatCompact(Math.round(maxReq * tick))}
                      </text>
                    </g>
                  );
                })}

                {areaPath && <path d={areaPath} fill="url(#pulseAreaGrad)" />}
                {linePath && (
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#14D9A2"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                )}

                {hoveredPoint && (
                  <line
                    x1={hoveredPoint.x}
                    x2={hoveredPoint.x}
                    y1={pad.top}
                    y2={pad.top + plotH}
                    stroke="rgba(20, 217, 162, 0.35)"
                    strokeDasharray="4 4"
                  />
                )}

                {points.map((pt, idx) => (
                  <g key={pt.bucketHour}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={hoveredIdx === idx ? 5.5 : 3.2}
                      fill={hoveredIdx === idx ? '#14D9A2' : '#090B0F'}
                      stroke="#14D9A2"
                      strokeWidth="2"
                    />
                    <text
                      x={pt.x}
                      y={height - 10}
                      textAnchor="middle"
                      fill="#687488"
                      fontSize="10.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {pt.bucketHour}
                    </text>
                    <rect
                      x={pt.x - plotW / Math.max(1, points.length) / 2}
                      y={pad.top}
                      width={plotW / Math.max(1, points.length)}
                      height={plotH + 20}
                      fill="transparent"
                      onMouseEnter={() => setHoveredIdx(idx)}
                    />
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <div className="panel-card">
            <div className="panel-head">
              <div>
                <h3 className="panel-title">Quota Burn Ranking</h3>
                <p className="panel-sub">Highest utilization across connected APIs</p>
              </div>
            </div>

            <div className="quota-list">
              {quotaLeaders.map((platform) => {
                const pct = Math.min(
                  100,
                  Math.round(
                    ((platform.requestsToday || 0) / Math.max(1, platform.dailyLimit || 1)) * 100
                  )
                );
                const color = platform.enabled
                  ? getQuotaColor(platform.requestsToday, platform.dailyLimit)
                  : '#687488';

                return (
                  <div key={platform.slug}>
                    <div className="quota-item-top">
                      <span className="quota-item-name">
                        <PlatformIcon slug={platform.slug} size={14} color={platform.accentColor} />
                        {platform.name}
                      </span>
                      <span className="mono" style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                        {pct}%
                      </span>
                    </div>
                    <div className="quota-bar">
                      <div className="quota-fill" style={{ width: `${pct}%`, background: color }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
