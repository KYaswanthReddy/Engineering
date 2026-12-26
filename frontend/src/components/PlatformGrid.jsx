import { Plus } from 'lucide-react';
import { PlatformFilters } from './PlatformFilters.jsx';
import { PlatformCard } from './PlatformCard.jsx';

export function PlatformGrid({
  platforms,
  activeFilter,
  onFilterChange,
  search,
  onSearchChange,
  togglingSlug,
  onToggle,
  onInspect,
  onOpenConnect
}) {
  return (
    <section id="platforms" className="section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-kicker">Connected Integrations</div>
            <h2 className="section-title">All social media APIs in one grid</h2>
            <p className="section-desc">
              Toggle any API endpoint on or off instantly, watch live daily quota burn, or open the
              inspector to check OAuth scopes, rotate masked key hints, and run health pings.
            </p>
          </div>
          <button type="button" className="btn btn-secondary" onClick={onOpenConnect}>
            <Plus size={15} />
            Add Platform
          </button>
        </div>

        <PlatformFilters
          activeFilter={activeFilter}
          onFilterChange={onFilterChange}
          search={search}
          onSearchChange={onSearchChange}
        />

        <div className="platform-grid">
          {platforms.length > 0 ? (
            platforms.map((platform) => (
              <PlatformCard
                key={platform.slug}
                platform={platform}
                isToggling={togglingSlug === platform.slug}
                onToggle={onToggle}
                onInspect={onInspect}
              />
            ))
          ) : (
            <div className="empty-state">
              No social API integrations match your filter. Try clearing the search query or add a
              new platform.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
