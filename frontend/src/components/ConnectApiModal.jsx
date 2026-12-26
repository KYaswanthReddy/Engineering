import { useState } from 'react';
import { X } from 'lucide-react';

const INITIAL_FORM = {
  name: '',
  handle: '',
  category: 'Social',
  apiVersion: 'REST API v1',
  baseUrl: 'https://api.',
  dailyLimit: 5000,
  scopes: 'read, analytics.read'
};

export function ConnectApiModal({ isOpen, onClose, onCreate }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await onCreate({
        ...form,
        dailyLimit: Number(form.dailyLimit) || 5000
      });
      setForm(INITIAL_FORM);
      onClose();
    } catch (err) {
      setError(err.message || 'Could not add platform integration.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 style={{ margin: 0, fontSize: 19, fontWeight: 700 }}>Connect New Social API</h3>
            <p className="panel-sub">
              Generates a masked key hint and SHA-256 fingerprint — raw secrets are never stored.
            </p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-grid-2">
            <div className="form-field">
              <label htmlFor="new-name" className="form-label">
                Platform Name
              </label>
              <input
                id="new-name"
                className="form-input"
                placeholder="e.g. Pinterest"
                required
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="new-category" className="form-label">
                Category
              </label>
              <select
                id="new-category"
                className="form-select"
                value={form.category}
                onChange={(e) => updateField('category', e.target.value)}
              >
                <option value="Social">Social</option>
                <option value="Video">Video</option>
                <option value="Community">Community</option>
                <option value="Messaging">Messaging</option>
              </select>
            </div>
          </div>

          <div className="modal-grid-2">
            <div className="form-field">
              <label htmlFor="new-handle" className="form-label">
                Account Handle
              </label>
              <input
                id="new-handle"
                className="form-input"
                placeholder="@yourbrand"
                value={form.handle}
                onChange={(e) => updateField('handle', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="new-version" className="form-label">
                API Version
              </label>
              <input
                id="new-version"
                className="form-input"
                placeholder="REST API v5"
                value={form.apiVersion}
                onChange={(e) => updateField('apiVersion', e.target.value)}
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="new-baseurl" className="form-label">
              API Base URL
            </label>
            <input
              id="new-baseurl"
              type="url"
              className="form-input mono"
              placeholder="https://api.pinterest.com/v5"
              required
              value={form.baseUrl}
              onChange={(e) => updateField('baseUrl', e.target.value)}
            />
          </div>

          <div className="modal-grid-2">
            <div className="form-field">
              <label htmlFor="new-limit" className="form-label">
                Daily Request Quota
              </label>
              <input
                id="new-limit"
                type="number"
                min={100}
                step={100}
                className="form-input mono"
                value={form.dailyLimit}
                onChange={(e) => updateField('dailyLimit', e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="new-scopes" className="form-label">
                Scopes (comma-separated)
              </label>
              <input
                id="new-scopes"
                className="form-input mono"
                value={form.scopes}
                onChange={(e) => updateField('scopes', e.target.value)}
              />
            </div>
          </div>

          {error && (
            <div style={{ color: '#fca5a5', fontSize: 13, marginTop: 4 }}>{error}</div>
          )}

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Connecting...' : 'Connect Platform'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
