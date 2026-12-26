import { useCallback, useEffect, useMemo, useState } from 'react';
import { api } from './services/api.js';
import { Navbar } from './components/Navbar.jsx';
import { HeroSection } from './components/HeroSection.jsx';
import { KpiStrip } from './components/KpiStrip.jsx';
import { PlatformGrid } from './components/PlatformGrid.jsx';
import { TelemetrySection } from './components/TelemetrySection.jsx';
import { ApiConsole } from './components/ApiConsole.jsx';
import { WebhookStream } from './components/WebhookStream.jsx';
import { PlatformInspectorModal } from './components/PlatformInspectorModal.jsx';
import { ConnectApiModal } from './components/ConnectApiModal.jsx';
import { ToastBanner } from './components/ToastBanner.jsx';
import { Footer } from './components/Footer.jsx';

const DEFAULT_KPIS = {
  totalPlatforms: 0,
  activeConnections: 0,
  warningCount: 0,
  pausedCount: 0,
  requestsToday: 0,
  dailyLimitTotal: 0,
  quotaUsedPercent: 0,
  avgLatencyMs: 0,
  avgUptimePercent: 100
};

export default function App() {
  const [platforms, setPlatforms] = useState([]);
  const [overview, setOverview] = useState({ kpis: DEFAULT_KPIS, metricsSeries: [], storage: null });
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [activeFilter, setActiveFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [togglingSlug, setTogglingSlug] = useState('');
  const [inspectedSlug, setInspectedSlug] = useState(null);
  const [connectOpen, setConnectOpen] = useState(false);

  const [consoleRunning, setConsoleRunning] = useState(false);
  const [consoleResponse, setConsoleResponse] = useState(null);
  const [toasts, setToasts] = useState([]);

  const pushToast = useCallback((message, type = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3200);
  }, []);

  const refreshAll = useCallback(async () => {
    try {
      const [overviewRes, platformsRes, eventsRes] = await Promise.all([
        api.getOverview(),
        api.listPlatforms(),
        api.listEvents(12)
      ]);
      setOverview(overviewRes);
      setPlatforms(platformsRes.platforms || []);
      setEvents(eventsRes.events || []);
      setLoadError('');
    } catch (err) {
      setLoadError(err.message || 'Unable to connect to the PulseHub API server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAll();
  }, [refreshAll]);

  const filteredPlatforms = useMemo(() => {
    const term = search.trim().toLowerCase();
    return platforms.filter((p) => {
      const matchesFilter =
        activeFilter === 'all' ||
        p.status === activeFilter ||
        p.category === activeFilter;
      const matchesSearch =
        !term ||
        p.name.toLowerCase().includes(term) ||
        p.slug.toLowerCase().includes(term) ||
        (p.apiVersion || '').toLowerCase().includes(term) ||
        (p.handle || '').toLowerCase().includes(term);
      return matchesFilter && matchesSearch;
    });
  }, [platforms, activeFilter, search]);

  const inspectedPlatform = useMemo(
    () => platforms.find((p) => p.slug === inspectedSlug) || null,
    [platforms, inspectedSlug]
  );

  const handleToggle = async (slug) => {
    setTogglingSlug(slug);
    try {
      const res = await api.togglePlatform(slug);
      await refreshAll();
      pushToast(
        res.platform.enabled
          ? `${res.platform.name} API resumed`
          : `${res.platform.name} API paused`
      );
    } catch (err) {
      pushToast(err.message, 'error');
    } finally {
      setTogglingSlug('');
    }
  };

  const handleCreate = async (payload) => {
    const res = await api.createPlatform(payload);
    await refreshAll();
    pushToast(`Connected ${res.platform.name} (${res.platform.keyHint})`);
  };

  const handlePing = async (slug) => {
    try {
      const res = await api.pingPlatform(slug);
      await refreshAll();
      pushToast(
        res.platform.enabled
          ? `${res.platform.name} responded in ${res.measuredLatency} ms`
          : `${res.platform.name} is paused — ping skipped`,
        res.platform.enabled ? 'success' : 'error'
      );
    } catch (err) {
      pushToast(err.message, 'error');
    }
  };

  const handleRotateKey = async (slug) => {
    try {
      const res = await api.rotateKey(slug);
      await refreshAll();
      pushToast(`Rotated ${res.platform.name} key hint to ${res.platform.keyHint}`);
    } catch (err) {
      pushToast(err.message, 'error');
    }
  };

  const handleUpdateLimit = async (slug, dailyLimit) => {
    try {
      const res = await api.updatePlatform(slug, { dailyLimit });
      await refreshAll();
      pushToast(`Updated ${res.platform.name} limit to ${res.platform.dailyLimit.toLocaleString()}`);
    } catch (err) {
      pushToast(err.message, 'error');
    }
  };

  const handleDelete = async (slug) => {
    try {
      const res = await api.deletePlatform(slug);
      setInspectedSlug(null);
      await refreshAll();
      pushToast(`Removed ${res.platform.name}`);
    } catch (err) {
      pushToast(err.message, 'error');
    }
  };

  const handleRunConsole = async (slug, endpointName) => {
    setConsoleRunning(true);
    try {
      const result = await api.executeConsole(slug, endpointName);
      setConsoleResponse(result);
      await refreshAll();
      pushToast(
        result.statusCode < 400
          ? `Executed ${endpointName} in ${result.latencyMs} ms`
          : `Request blocked (${result.statusCode})`,
        result.statusCode < 400 ? 'success' : 'error'
      );
    } catch (err) {
      pushToast(err.message, 'error');
    } finally {
      setConsoleRunning(false);
    }
  };

  return (
    <div>
      <Navbar storage={overview.storage} onOpenConnect={() => setConnectOpen(true)} />

      <main>
        {loadError && (
          <div className="container" style={{ marginTop: 20 }}>
            <div
              style={{
                padding: '14px 18px',
                borderRadius: 12,
                background: 'var(--status-err-soft)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                color: '#fecaca',
                fontSize: 13.5
              }}
            >
              Backend connection warning: {loadError} Make sure the Express server is running on{' '}
              <code className="mono">http://localhost:5001</code>.
            </div>
          </div>
        )}

        <HeroSection platforms={platforms} kpis={overview.kpis} />
        <KpiStrip kpis={overview.kpis} />

        {loading ? (
          <div className="container" style={{ padding: '48px 24px', color: 'var(--text-muted)' }}>
            Loading social API control plane...
          </div>
        ) : (
          <>
            <PlatformGrid
              platforms={filteredPlatforms}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              search={search}
              onSearchChange={setSearch}
              togglingSlug={togglingSlug}
              onToggle={handleToggle}
              onInspect={(platform) => setInspectedSlug(platform.slug)}
              onOpenConnect={() => setConnectOpen(true)}
            />

            <TelemetrySection metricsSeries={overview.metricsSeries} platforms={platforms} />

            <ApiConsole
              platforms={platforms}
              onRunRequest={handleRunConsole}
              isRunning={consoleRunning}
              lastResponse={consoleResponse}
            />

            <WebhookStream events={events} onRefresh={refreshAll} />
          </>
        )}
      </main>

      <Footer />

      <PlatformInspectorModal
        platform={inspectedPlatform}
        onClose={() => setInspectedSlug(null)}
        onPing={handlePing}
        onRotateKey={handleRotateKey}
        onUpdateLimit={handleUpdateLimit}
        onDelete={handleDelete}
      />

      <ConnectApiModal
        isOpen={connectOpen}
        onClose={() => setConnectOpen(false)}
        onCreate={handleCreate}
      />

      <ToastBanner toasts={toasts} />
    </div>
  );
}
