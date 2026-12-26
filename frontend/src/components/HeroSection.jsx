import { useState } from 'react';
import { ArrowDownRight, Check, Copy, Terminal } from 'lucide-react';
import { PlatformIcon } from './PlatformIcon.jsx';
import { formatCompact } from '../utils/format.js';

const SNIPPET = 'GET /api/platforms?status=connected';

export function HeroSection({ platforms, kpis }) {
  const [copied, setCopied] = useState(false);

  const previewRows = platforms.slice(0, 4);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="eyebrow">
            <span className="status-dot pulse" />
            Unified Social API Control Plane
          </div>
          <h1 className="hero-title">
            Every social API. <span>One calm control desk.</span>
          </h1>
          <p className="hero-subtitle">
            Monitor, pause, test, and rotate API connections across Instagram, YouTube, X, LinkedIn,
            TikTok, Discord, Reddit, and Threads from a single MERN dashboard built for creators and
            engineering teams.
          </p>

          <div className="hero-actions">
            <a href="#platforms" className="btn btn-primary">
              Explore Connected APIs
              <ArrowDownRight size={16} />
            </a>
            <a href="#console" className="btn btn-secondary">
              <Terminal size={15} />
              Open API Console
            </a>
          </div>

          <div className="hero-platforms-row">
            <span className="hero-platforms-label">Ready for</span>
            {['instagram', 'youtube', 'x', 'linkedin', 'tiktok', 'discord'].map((slug) => (
              <span key={slug} className="hero-chip">
                <PlatformIcon slug={slug} size={13} />
                {slug === 'x' ? 'X' : slug.charAt(0).toUpperCase() + slug.slice(1)}
              </span>
            ))}
          </div>
        </div>

        <aside className="hero-deck" aria-label="Live gateway snapshot">
          <div className="deck-header">
            <div className="deck-title-group">
              <span className="deck-title">Gateway Control Feed</span>
              <span className="deck-live-tag">
                {kpis.activeConnections}/{kpis.totalPlatforms} active
              </span>
            </div>
            <span className="mono" style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>
              {kpis.avgUptimePercent}% uptime
            </span>
          </div>

          <div className="deck-snippet">
            <code className="mono">
              <span className="method-badge">GET</span>
              /api/platforms?status=connected
            </code>
            <button type="button" className="deck-copy-btn" onClick={handleCopy}>
              {copied ? <Check size={12} /> : <Copy size={12} />}
              {copied ? 'Copied' : 'Copy'}
            </button>
          </div>

          <div className="deck-rows">
            {previewRows.map((platform) => (
              <div key={platform.slug} className="deck-row">
                <span className="platform-icon-chip" style={{ width: 32, height: 32, borderRadius: 8 }}>
                  <PlatformIcon slug={platform.slug} size={15} color={platform.accentColor} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <div className="deck-row-name">{platform.name}</div>
                  <div className="deck-row-sub">{platform.apiVersion}</div>
                </div>
                <span className="deck-row-metric">
                  {formatCompact(platform.requestsToday)} / {formatCompact(platform.dailyLimit)}
                </span>
                <span className={`status-badge is-${platform.status}`}>
                  <span className="status-dot" />
                  {platform.status === 'connected'
                    ? 'OK'
                    : platform.status === 'warning'
                    ? '85%+'
                    : 'Off'}
                </span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </section>
  );
}
