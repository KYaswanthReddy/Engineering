import { Plus } from 'lucide-react';
import { BrandLogo } from './BrandLogo.jsx';

export function Navbar({ storage, onOpenConnect }) {
  const isMongo = storage?.mode === 'mongodb';

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand-link">
          <BrandLogo />
          <span>PulseHub</span>
        </a>

        <nav className="nav-links" aria-label="Primary sections">
          <a href="#platforms" className="nav-link">
            Platforms
          </a>
          <a href="#metrics" className="nav-link">
            Live Metrics
          </a>
          <a href="#console" className="nav-link">
            API Console
          </a>
          <a href="#webhooks" className="nav-link">
            Webhooks
          </a>
        </nav>

        <div className="nav-actions">
          <span
            className={`storage-pill ${isMongo ? 'is-live' : ''}`}
            title={storage?.note || 'Checking backend storage mode'}
          >
            <span className={`status-dot ${isMongo ? 'pulse' : ''}`} />
            {isMongo ? 'MongoDB Live' : 'Demo Store'}
          </span>
          <button type="button" className="btn btn-primary btn-sm" onClick={onOpenConnect}>
            <Plus size={15} />
            Connect API
          </button>
        </div>
      </div>
    </header>
  );
}
