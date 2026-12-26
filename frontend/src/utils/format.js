export function formatCompact(value) {
  const num = Number(value) || 0;
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `${(num / 1000).toFixed(num >= 10000 ? 0 : 1)}k`;
  return num.toLocaleString();
}

export function formatRelativeTime(isoDate) {
  if (!isoDate) return '—';
  const diffSec = Math.max(0, Math.floor((Date.now() - new Date(isoDate).getTime()) / 1000));
  if (diffSec < 45) return 'just now';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDays = Math.floor(diffHr / 24);
  return `${diffDays}d ago`;
}

export function getQuotaColor(used, limit) {
  const pct = limit > 0 ? (used / limit) * 100 : 0;
  if (pct >= 85) return '#f59e0b';
  if (pct >= 65) return '#3b82f6';
  return '#14d9a2';
}

export function getStatusLabel(status) {
  if (status === 'connected') return 'Connected';
  if (status === 'warning') return 'Near Limit';
  return 'Paused';
}
