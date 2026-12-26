import { useEffect, useState } from 'react';
import { Loader2, Play } from 'lucide-react';

export function ApiConsole({ platforms, onRunRequest, isRunning, lastResponse }) {
  const [selectedSlug, setSelectedSlug] = useState(platforms[0]?.slug || 'instagram');
  const [selectedEndpoint, setSelectedEndpoint] = useState('Profile');

  useEffect(() => {
    if (platforms.length > 0 && !platforms.some((p) => p.slug === selectedSlug)) {
      setSelectedSlug(platforms[0].slug);
    }
  }, [platforms, selectedSlug]);

  const currentPlatform = platforms.find((p) => p.slug === selectedSlug) || platforms[0];
  const endpoints = currentPlatform?.endpoints || [];
  const activeEndpoint =
    endpoints.find((ep) => ep.name === selectedEndpoint) || endpoints[0] || null;

  const handleRun = () => {
    if (!currentPlatform || !activeEndpoint) return;
    onRunRequest(currentPlatform.slug, activeEndpoint.name);
  };

  return (
    <section id="console" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">Interactive Sandbox</div>
            <h2 className="section-title">Quick API Console</h2>
            <p className="section-desc">
              Execute a live gateway test against the Express backend. Every call updates platform
              quota usage and appends to the webhook audit stream below.
            </p>
          </div>
        </div>

        <div className="console-grid">
          <div className="panel-card">
            <div className="form-field">
              <label htmlFor="console-platform" className="form-label">
                Target Platform
              </label>
              <select
                id="console-platform"
                className="form-select"
                value={selectedSlug}
                onChange={(e) => {
                  setSelectedSlug(e.target.value);
                  setSelectedEndpoint('Profile');
                }}
              >
                {platforms.map((platform) => (
                  <option key={platform.slug} value={platform.slug}>
                    {platform.name} — {platform.apiVersion}
                    {platform.enabled ? '' : ' (Paused)'}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-field">
              <span className="form-label">Endpoint Preset</span>
              <div className="endpoint-pills">
                {endpoints.map((endpoint) => (
                  <button
                    key={endpoint.name}
                    type="button"
                    className={`endpoint-btn ${
                      activeEndpoint?.name === endpoint.name ? 'is-active' : ''
                    }`}
                    onClick={() => setSelectedEndpoint(endpoint.name)}
                  >
                    <span className="endpoint-btn-title">
                      <span
                        className={`method-badge ${endpoint.method === 'POST' ? 'is-post' : ''}`}
                      >
                        {endpoint.method}
                      </span>
                      {endpoint.name}
                    </span>
                    <span className="endpoint-btn-desc">{endpoint.description}</span>
                  </button>
                ))}
              </div>
            </div>

            {currentPlatform && activeEndpoint && (
              <div className="inspector-box mono" style={{ fontSize: 11.5, wordBreak: 'break-all' }}>
                <div className="inspector-box-label">Request URL</div>
                {currentPlatform.baseUrl}
                {activeEndpoint.path}
              </div>
            )}

            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              disabled={isRunning || !currentPlatform}
              onClick={handleRun}
            >
              {isRunning ? <Loader2 size={15} /> : <Play size={15} />}
              {isRunning ? 'Executing Request...' : 'Run Request'}
            </button>
          </div>

          <div className="console-output">
            <div className="console-output-bar mono">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span
                  className={`status-badge ${
                    !lastResponse
                      ? 'is-connected'
                      : lastResponse.statusCode >= 400
                      ? 'is-paused'
                      : 'is-connected'
                  }`}
                >
                  {lastResponse ? `HTTP ${lastResponse.statusCode}` : 'READY'}
                </span>
                <span style={{ color: 'var(--text-secondary)' }}>
                  {lastResponse ? `${lastResponse.latencyMs} ms` : 'POST /api/console/execute'}
                </span>
              </div>
              <span style={{ color: 'var(--text-muted)' }}>JSON Response</span>
            </div>

            <pre className="console-pre">
              {lastResponse
                ? JSON.stringify(lastResponse.body, null, 2)
                : JSON.stringify(
                    {
                      hint: 'Select any connected platform and click "Run Request" to test the gateway endpoint.',
                      supportedPlatforms: ['instagram', 'youtube', 'x', 'linkedin', 'tiktok', 'discord', 'reddit', 'threads']
                    },
                    null,
                    2
                  )}
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
