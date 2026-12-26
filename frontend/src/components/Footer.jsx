import { BrandLogo } from './BrandLogo.jsx';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <BrandLogo />
          <div>
            <div style={{ color: 'var(--text-primary)', fontWeight: 700, fontSize: 14 }}>
              PulseHub
            </div>
            <div style={{ fontSize: 12 }}>MERN Social Media API Control Center</div>
          </div>
        </div>

        <div className="footer-meta">
          <span className="mono" style={{ fontSize: 12 }}>
            frontend/ · backend/ · database/
          </span>
          <a
            href="https://github.com/KYaswanthReddy/Engineering"
            target="_blank"
            rel="noreferrer"
            className="footer-link"
          >
            GitHub Repository
          </a>
          <span>MIT License</span>
        </div>
      </div>
    </footer>
  );
}
