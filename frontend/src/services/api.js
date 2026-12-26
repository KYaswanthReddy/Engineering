const API_BASE = '/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {})
    },
    ...options
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
}

export const api = {
  getHealth: () => request('/health'),
  getOverview: () => request('/overview'),
  listPlatforms: (params = {}) => {
    const query = new URLSearchParams();
    if (params.status && params.status !== 'all') query.set('status', params.status);
    if (params.category && params.category !== 'all') query.set('category', params.category);
    if (params.search) query.set('search', params.search);
    const qs = query.toString();
    return request(`/platforms${qs ? `?${qs}` : ''}`);
  },
  createPlatform: (payload) =>
    request('/platforms', {
      method: 'POST',
      body: JSON.stringify(payload)
    }),
  togglePlatform: (idOrSlug) =>
    request(`/platforms/${encodeURIComponent(idOrSlug)}/toggle`, {
      method: 'PATCH'
    }),
  updatePlatform: (idOrSlug, payload) =>
    request(`/platforms/${encodeURIComponent(idOrSlug)}`, {
      method: 'PATCH',
      body: JSON.stringify(payload)
    }),
  rotateKey: (idOrSlug) =>
    request(`/platforms/${encodeURIComponent(idOrSlug)}/rotate-key`, {
      method: 'POST'
    }),
  pingPlatform: (idOrSlug) =>
    request(`/platforms/${encodeURIComponent(idOrSlug)}/ping`, {
      method: 'POST'
    }),
  deletePlatform: (idOrSlug) =>
    request(`/platforms/${encodeURIComponent(idOrSlug)}`, {
      method: 'DELETE'
    }),
  listEvents: (limit = 12) => request(`/events?limit=${limit}`),
  executeConsole: (slug, endpointName) =>
    request('/console/execute', {
      method: 'POST',
      body: JSON.stringify({ slug, endpointName })
    })
};
