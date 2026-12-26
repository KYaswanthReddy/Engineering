import { Activity, Gauge, Layers, Zap } from 'lucide-react';
import { formatCompact } from '../utils/format.js';

export function KpiStrip({ kpis }) {
  const cards = [
    {
      label: 'Active API Connections',
      value: `${kpis.activeConnections} / ${kpis.totalPlatforms}`,
      sub:
        kpis.pausedCount > 0
          ? `${kpis.pausedCount} paused · ${kpis.warningCount} near limit`
          : 'All integrations streaming',
      icon: Layers
    },
    {
      label: 'Requests Today',
      value: formatCompact(kpis.requestsToday),
      sub: `of ${formatCompact(kpis.dailyLimitTotal)} combined daily quota`,
      icon: Activity
    },
    {
      label: 'Avg API Latency',
      value: `${kpis.avgLatencyMs} ms`,
      sub: `${kpis.avgUptimePercent}% rolling 24h uptime`,
      icon: Zap
    },
    {
      label: 'Quota Utilization',
      value: `${kpis.quotaUsedPercent}%`,
      sub: `${formatCompact(Math.max(0, kpis.dailyLimitTotal - kpis.requestsToday))} calls remaining`,
      icon: Gauge
    }
  ];

  return (
    <div className="container">
      <div className="kpi-strip">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.label} className="kpi-card">
              <div className="kpi-top">
                <span className="kpi-label">{card.label}</span>
                <span className="kpi-icon-wrap">
                  <Icon size={15} />
                </span>
              </div>
              <div className="kpi-value">{card.value}</div>
              <div className="kpi-sub">{card.sub}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
