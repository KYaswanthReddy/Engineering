import { Search } from 'lucide-react';

const FILTERS = [
  { key: 'all', label: 'All APIs' },
  { key: 'connected', label: 'Connected' },
  { key: 'warning', label: 'Near Limit' },
  { key: 'paused', label: 'Paused' },
  { key: 'Video', label: 'Video' },
  { key: 'Social', label: 'Social' },
  { key: 'Community', label: 'Community' }
];

export function PlatformFilters({ activeFilter, onFilterChange, search, onSearchChange }) {
  return (
    <div className="filters-bar">
      <div className="filter-pills" role="tablist" aria-label="Filter platforms">
        {FILTERS.map((filter) => (
          <button
            key={filter.key}
            type="button"
            role="tab"
            aria-selected={activeFilter === filter.key}
            className={`filter-pill ${activeFilter === filter.key ? 'is-active' : ''}`}
            onClick={() => onFilterChange(filter.key)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div className="search-box">
        <Search size={15} className="search-icon" aria-hidden="true" />
        <input
          type="search"
          className="search-input"
          placeholder="Search Instagram, YouTube, API..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search social API platforms"
        />
      </div>
    </div>
  );
}
