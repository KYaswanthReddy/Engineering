const crypto = require('crypto');
const mongoose = require('mongoose');
const { connectDatabase, disconnectDatabase } = require('../../../database/config/connection');
const { registerModels } = require('../../../database/schemas');
const {
  seedPlatforms,
  seedMetricSnapshots,
  seedEvents
} = require('../../../database/seed/initialData');
const { generateMaskedKey, slugifyPlatform } = require('../utils/keyUtils');

const ALLOWED_CATEGORIES = ['Social', 'Video', 'Community', 'Messaging'];

function createHttpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function cloneRecord(record) {
  return JSON.parse(JSON.stringify(record));
}

function toIdString() {
  return crypto.randomBytes(12).toString('hex');
}

function buildConsolePayload(platform, endpoint) {
  const nowIso = new Date().toISOString();
  const baseMeta = {
    platform: platform.name,
    apiVersion: platform.apiVersion,
    account: platform.handle || `@${platform.slug}`,
    fetchedAt: nowIso
  };

  if (endpoint.name === 'Profile') {
    const followersMap = {
      instagram: 48290,
      youtube: 126400,
      x: 31840,
      linkedin: 19450,
      tiktok: 84210,
      discord: 14720,
      reddit: 9380,
      threads: 22190
    };
    return {
      ...baseMeta,
      data: {
        id: `${platform.slug}_usr_9042`,
        handle: platform.handle || `@${platform.slug}`,
        followers: followersMap[platform.slug] || 5420,
        verified: true,
        webhookActive: platform.webhookActive
      }
    };
  }

  if (endpoint.name === 'Metrics') {
    return {
      ...baseMeta,
      window: 'last_24h',
      data: {
        impressions: 18420 + (platform.requestsToday % 9000),
        engagementRate: `${(3.8 + (platform.requestsToday % 24) * 0.1).toFixed(1)}%`,
        clicks: 940 + (platform.requestsToday % 600),
        avgResponseMs: platform.avgLatencyMs
      }
    };
  }

  if (endpoint.name === 'Recent Posts') {
    return {
      ...baseMeta,
      data: {
        count: 3,
        items: [
          { id: `${platform.slug}_01`, title: 'Unified API Launch Notes', likes: 1284, status: 'published' },
          { id: `${platform.slug}_02`, title: 'Behind the Scenes: Rate-Limit Shield', likes: 892, status: 'published' },
          { id: `${platform.slug}_03`, title: 'Creator Workflow Walkthrough', likes: 1640, status: 'published' }
        ]
      }
    };
  }

  return {
    ...baseMeta,
    data: {
      requestsToday: platform.requestsToday,
      dailyLimit: platform.dailyLimit,
      remaining: Math.max(0, platform.dailyLimit - platform.requestsToday),
      utilizationPercent: Number(((platform.requestsToday / platform.dailyLimit) * 100).toFixed(1)),
      status: platform.status
    }
  };
}

class DataStore {
  constructor() {
    this.mode = 'demo-memory';
    this.models = null;
    this.platforms = [];
    this.metrics = [];
    this.events = [];
    this.note = 'Initialized';
  }

  async init(mongoUri) {
    try {
      await connectDatabase(mongoose, { uri: mongoUri, serverSelectionTimeoutMS: 2000 });
      this.models = registerModels(mongoose);
      await this.seedMongoIfEmpty();
      this.mode = 'mongodb';
      this.note = 'Connected to MongoDB via Mongoose';
      console.log(`[backend] ${this.note}`);
    } catch (err) {
      this.initMemoryStore();
      this.mode = 'demo-memory';
      this.note = `MongoDB unavailable locally (${err.message.split('\n')[0]}). Running seeded in-memory store.`;
      console.log(`[backend] ${this.note}`);
    }
  }

  async seedMongoIfEmpty() {
    const { Platform, MetricSnapshot, ApiEvent } = this.models;
    const [pCount, mCount, eCount] = await Promise.all([
      Platform.countDocuments(),
      MetricSnapshot.countDocuments(),
      ApiEvent.countDocuments()
    ]);

    if (pCount === 0) await Platform.insertMany(seedPlatforms);
    if (mCount === 0) await MetricSnapshot.insertMany(seedMetricSnapshots);
    if (eCount === 0) await ApiEvent.insertMany(seedEvents);
  }

  initMemoryStore() {
    this.platforms = seedPlatforms.map((item) => ({
      ...cloneRecord(item),
      _id: toIdString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }));
    this.metrics = seedMetricSnapshots.map((item) => ({
      ...cloneRecord(item),
      _id: toIdString()
    }));
    this.events = seedEvents.map((item) => ({
      ...cloneRecord(item),
      _id: toIdString()
    }));
  }

  async close() {
    if (this.mode === 'mongodb') {
      await disconnectDatabase(mongoose);
    }
  }

  getStatus() {
    return {
      mode: this.mode,
      connected: this.mode === 'mongodb',
      database: this.mode === 'mongodb' ? mongoose.connection.name : 'pulsehub-demo-memory',
      note: this.note
    };
  }

  async listPlatforms({ status, category, search } = {}) {
    let items;
    if (this.mode === 'mongodb') {
      const query = {};
      if (status && status !== 'all') query.status = status;
      if (category && category !== 'all') query.category = category;
      items = await this.models.Platform.find(query).sort({ requestsToday: -1 }).lean();
    } else {
      items = this.platforms
        .filter((p) => (!status || status === 'all' ? true : p.status === status))
        .filter((p) => (!category || category === 'all' ? true : p.category === category))
        .map((p) => cloneRecord(p))
        .sort((a, b) => b.requestsToday - a.requestsToday);
    }

    if (search && search.trim()) {
      const term = search.trim().toLowerCase();
      items = items.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.slug.toLowerCase().includes(term) ||
          (p.handle && p.handle.toLowerCase().includes(term)) ||
          p.apiVersion.toLowerCase().includes(term)
      );
    }

    return items;
  }

  async findPlatformDoc(idOrSlug) {
    if (this.mode === 'mongodb') {
      const isObjectId = mongoose.Types.ObjectId.isValid(idOrSlug);
      const query = isObjectId ? { $or: [{ _id: idOrSlug }, { slug: idOrSlug }] } : { slug: idOrSlug };
      return this.models.Platform.findOne(query);
    }
    return this.platforms.find((p) => p._id === idOrSlug || p.slug === idOrSlug) || null;
  }

  async getPlatformById(idOrSlug) {
    const found = await this.findPlatformDoc(idOrSlug);
    if (!found) throw createHttpError(404, `Platform "${idOrSlug}" not found`);
    return this.mode === 'mongodb' ? found.toObject() : cloneRecord(found);
  }

  async createPlatform(payload = {}) {
    const name = String(payload.name || '').trim();
    if (!name || name.length < 2) {
      throw createHttpError(400, 'Platform name must be at least 2 characters.');
    }

    const baseUrl = String(payload.baseUrl || '').trim();
    if (!baseUrl || !/^https?:\/\/.+/i.test(baseUrl)) {
      throw createHttpError(400, 'A valid http(s) baseUrl is required.');
    }

    const slug = slugifyPlatform(payload.slug || name);
    if (!slug) throw createHttpError(400, 'Could not derive a valid platform slug.');

    const existing = await this.findPlatformDoc(slug);
    if (existing) {
      throw createHttpError(409, `A platform integration with slug "${slug}" already exists.`);
    }

    const category = ALLOWED_CATEGORIES.includes(payload.category) ? payload.category : 'Social';
    const dailyLimit = Math.max(100, Math.min(1000000, Number(payload.dailyLimit) || 5000));
    const apiVersion = String(payload.apiVersion || 'REST API v1').trim();
    const handle = String(payload.handle || `@${slug}`).trim();
    const accentColor = /^#[0-9a-fA-F]{6}$/.test(String(payload.accentColor || ''))
      ? payload.accentColor
      : '#14D9A2';
    const keyMeta = generateMaskedKey(payload.keyPrefix || `${slug.slice(0, 2)}_live`);
    const scopes = Array.isArray(payload.scopes)
      ? payload.scopes.map((s) => String(s).trim()).filter(Boolean).slice(0, 12)
      : String(payload.scopes || 'read, analytics.read')
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 12);

    const newRecord = {
      slug,
      name,
      handle,
      category,
      apiVersion,
      baseUrl,
      status: 'connected',
      enabled: true,
      accentColor,
      ...keyMeta,
      requestsToday: 0,
      dailyLimit,
      avgLatencyMs: 96 + Math.floor(Math.random() * 60),
      uptimePercent: 100,
      webhookActive: Boolean(payload.webhookActive ?? true),
      scopes: scopes.length > 0 ? scopes : ['read'],
      endpoints: [
        { name: 'Profile', method: 'GET', path: '/me', description: 'Authenticated account details' },
        { name: 'Metrics', method: 'GET', path: '/metrics', description: '24h engagement summary' },
        { name: 'Recent Posts', method: 'GET', path: '/posts?limit=5', description: 'Latest published content' },
        { name: 'Rate Limit', method: 'GET', path: '/rate-limit', description: 'Current quota headroom' }
      ],
      lastSyncedAt: new Date().toISOString(),
      isCustom: true
    };

    let created;
    if (this.mode === 'mongodb') {
      const doc = await this.models.Platform.create(newRecord);
      created = doc.toObject();
    } else {
      created = {
        ...newRecord,
        _id: toIdString(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      this.platforms.push(created);
      created = cloneRecord(created);
    }

    await this.recordEvent({
      platformSlug: created.slug,
      platformName: created.name,
      type: 'connected',
      severity: 'success',
      message: `Connected ${created.name} (${created.apiVersion}) with masked key ${created.keyHint}`,
      endpoint: '/me',
      statusCode: 201,
      latencyMs: created.avgLatencyMs
    });

    return created;
  }

  async togglePlatform(idOrSlug) {
    const found = await this.findPlatformDoc(idOrSlug);
    if (!found) throw createHttpError(404, `Platform "${idOrSlug}" not found`);

    const nextEnabled = !found.enabled;
    const utilization = found.requestsToday / Math.max(1, found.dailyLimit);
    const nextStatus = nextEnabled ? (utilization >= 0.85 ? 'warning' : 'connected') : 'paused';

    found.enabled = nextEnabled;
    found.status = nextStatus;
    found.lastSyncedAt = new Date().toISOString();

    let updated;
    if (this.mode === 'mongodb') {
      await found.save();
      updated = found.toObject();
    } else {
      found.updatedAt = new Date().toISOString();
      updated = cloneRecord(found);
    }

    await this.recordEvent({
      platformSlug: updated.slug,
      platformName: updated.name,
      type: 'toggle',
      severity: nextEnabled ? 'success' : 'warning',
      message: nextEnabled
        ? `${updated.name} API resumed and accepting requests`
        : `${updated.name} API paused — outbound calls suspended`,
      endpoint: updated.endpoints?.[0]?.path || '/me',
      statusCode: 200,
      latencyMs: nextEnabled ? updated.avgLatencyMs : 0
    });

    return updated;
  }

  async updatePlatform(idOrSlug, updates = {}) {
    const found = await this.findPlatformDoc(idOrSlug);
    if (!found) throw createHttpError(404, `Platform "${idOrSlug}" not found`);

    if (updates.dailyLimit !== undefined) {
      const limit = Number(updates.dailyLimit);
      if (!Number.isFinite(limit) || limit < 100) {
        throw createHttpError(400, 'dailyLimit must be a number of at least 100.');
      }
      found.dailyLimit = Math.round(limit);
      if (found.enabled) {
        found.status = found.requestsToday / found.dailyLimit >= 0.85 ? 'warning' : 'connected';
      }
    }

    if (updates.webhookActive !== undefined) {
      found.webhookActive = Boolean(updates.webhookActive);
    }

    if (updates.handle !== undefined) {
      found.handle = String(updates.handle).trim();
    }

    found.lastSyncedAt = new Date().toISOString();

    let updated;
    if (this.mode === 'mongodb') {
      await found.save();
      updated = found.toObject();
    } else {
      found.updatedAt = new Date().toISOString();
      updated = cloneRecord(found);
    }

    return updated;
  }

  async rotatePlatformKey(idOrSlug) {
    const found = await this.findPlatformDoc(idOrSlug);
    if (!found) throw createHttpError(404, `Platform "${idOrSlug}" not found`);

    const rotated = generateMaskedKey(found.keyPrefix);
    found.keyHint = rotated.keyHint;
    found.keyFingerprint = rotated.keyFingerprint;
    found.keyRotatedAt = rotated.keyRotatedAt;
    found.lastSyncedAt = new Date().toISOString();

    let updated;
    if (this.mode === 'mongodb') {
      await found.save();
      updated = found.toObject();
    } else {
      found.updatedAt = new Date().toISOString();
      updated = cloneRecord(found);
    }

    await this.recordEvent({
      platformSlug: updated.slug,
      platformName: updated.name,
      type: 'key_rotation',
      severity: 'info',
      message: `API key hint rotated to ${updated.keyHint} (sha256:${updated.keyFingerprint.slice(0, 8)})`,
      endpoint: '/oauth/token',
      statusCode: 200,
      latencyMs: 92 + Math.floor(Math.random() * 48)
    });

    return updated;
  }

  async pingPlatform(idOrSlug) {
    const found = await this.findPlatformDoc(idOrSlug);
    if (!found) throw createHttpError(404, `Platform "${idOrSlug}" not found`);

    const baseLatency = found.avgLatencyMs || 120;
    const measuredLatency = found.enabled
      ? Math.max(38, baseLatency + Math.floor(Math.random() * 34) - 17)
      : 0;

    found.avgLatencyMs = found.enabled
      ? Math.round(baseLatency * 0.7 + measuredLatency * 0.3)
      : baseLatency;
    found.lastSyncedAt = new Date().toISOString();

    let updated;
    if (this.mode === 'mongodb') {
      await found.save();
      updated = found.toObject();
    } else {
      found.updatedAt = new Date().toISOString();
      updated = cloneRecord(found);
    }

    const event = await this.recordEvent({
      platformSlug: updated.slug,
      platformName: updated.name,
      type: 'ping',
      severity: found.enabled ? 'success' : 'warning',
      message: found.enabled
        ? `Health ping responded 200 OK in ${measuredLatency} ms`
        : `Ping skipped — ${updated.name} integration is currently paused`,
      endpoint: updated.endpoints?.[0]?.path || '/me',
      statusCode: found.enabled ? 200 : 503,
      latencyMs: measuredLatency
    });

    return { platform: updated, event, measuredLatency };
  }

  async deletePlatform(idOrSlug) {
    const found = await this.findPlatformDoc(idOrSlug);
    if (!found) throw createHttpError(404, `Platform "${idOrSlug}" not found`);

    if (!found.isCustom) {
      throw createHttpError(403, 'Core social platforms cannot be deleted — pause the API instead.');
    }

    const snapshot = this.mode === 'mongodb' ? found.toObject() : cloneRecord(found);
    if (this.mode === 'mongodb') {
      await found.deleteOne();
    } else {
      this.platforms = this.platforms.filter((p) => p._id !== found._id);
    }

    await this.recordEvent({
      platformSlug: snapshot.slug,
      platformName: snapshot.name,
      type: 'toggle',
      severity: 'warning',
      message: `Removed custom API integration "${snapshot.name}"`,
      endpoint: '/me',
      statusCode: 200,
      latencyMs: 0
    });

    return snapshot;
  }

  async recordEvent(payload) {
    const doc = {
      platformSlug: payload.platformSlug,
      platformName: payload.platformName,
      type: payload.type || 'webhook',
      severity: payload.severity || 'info',
      message: payload.message,
      endpoint: payload.endpoint || '',
      statusCode: payload.statusCode || 200,
      latencyMs: payload.latencyMs || 0,
      timestamp: new Date().toISOString()
    };

    if (this.mode === 'mongodb') {
      const created = await this.models.ApiEvent.create(doc);
      return created.toObject();
    }

    const item = { ...doc, _id: toIdString() };
    this.events.unshift(item);
    if (this.events.length > 60) {
      this.events = this.events.slice(0, 60);
    }
    return cloneRecord(item);
  }

  async listEvents({ limit = 12, platformSlug } = {}) {
    const safeLimit = Math.max(1, Math.min(50, Number(limit) || 12));
    if (this.mode === 'mongodb') {
      const query = platformSlug ? { platformSlug } : {};
      return this.models.ApiEvent.find(query).sort({ timestamp: -1 }).limit(safeLimit).lean();
    }
    return this.events
      .filter((ev) => (platformSlug ? ev.platformSlug === platformSlug : true))
      .slice(0, safeLimit)
      .map((ev) => cloneRecord(ev));
  }

  async getOverview() {
    const platforms = await this.listPlatforms();
    const metricsSeries =
      this.mode === 'mongodb'
        ? await this.models.MetricSnapshot.find().sort({ order: 1 }).lean()
        : this.metrics.map((m) => cloneRecord(m)).sort((a, b) => a.order - b.order);

    const totalPlatforms = platforms.length;
    const activeConnections = platforms.filter((p) => p.enabled).length;
    const warningCount = platforms.filter((p) => p.status === 'warning').length;
    const pausedCount = platforms.filter((p) => p.status === 'paused').length;
    const requestsToday = platforms.reduce((sum, p) => sum + (p.requestsToday || 0), 0);
    const dailyLimitTotal = platforms.reduce((sum, p) => sum + (p.dailyLimit || 0), 0);
    const enabledPlatforms = platforms.filter((p) => p.enabled && p.avgLatencyMs > 0);
    const avgLatencyMs = enabledPlatforms.length
      ? Math.round(enabledPlatforms.reduce((sum, p) => sum + p.avgLatencyMs, 0) / enabledPlatforms.length)
      : 0;
    const avgUptimePercent = totalPlatforms
      ? Number(
          (platforms.reduce((sum, p) => sum + (p.uptimePercent || 99.9), 0) / totalPlatforms).toFixed(2)
        )
      : 100;
    const quotaUsedPercent = dailyLimitTotal
      ? Number(((requestsToday / dailyLimitTotal) * 100).toFixed(1))
      : 0;

    return {
      kpis: {
        totalPlatforms,
        activeConnections,
        warningCount,
        pausedCount,
        requestsToday,
        dailyLimitTotal,
        quotaUsedPercent,
        avgLatencyMs,
        avgUptimePercent
      },
      metricsSeries,
      storage: this.getStatus()
    };
  }

  async executeConsoleRequest({ slug, endpointName }) {
    const found = await this.findPlatformDoc(slug);
    if (!found) throw createHttpError(404, `Platform "${slug}" not found`);

    const endpoint =
      (found.endpoints || []).find((e) => e.name === endpointName) || found.endpoints?.[0];
    if (!endpoint) throw createHttpError(400, 'No endpoints registered for this platform.');

    if (!found.enabled) {
      const event = await this.recordEvent({
        platformSlug: found.slug,
        platformName: found.name,
        type: 'console',
        severity: 'error',
        message: `Console call blocked — ${found.name} API is paused`,
        endpoint: endpoint.path,
        statusCode: 503,
        latencyMs: 0
      });

      return {
        statusCode: 503,
        latencyMs: 0,
        method: endpoint.method,
        url: `${found.baseUrl}${endpoint.path}`,
        event,
        body: {
          error: 'PLATFORM_PAUSED',
          message: `${found.name} is currently paused. Resume it from the Platform Grid to execute live calls.`
        }
      };
    }

    const latencyMs = Math.max(42, (found.avgLatencyMs || 120) + Math.floor(Math.random() * 44) - 22);
    found.requestsToday = (found.requestsToday || 0) + 1;
    found.lastSyncedAt = new Date().toISOString();
    if (found.requestsToday / Math.max(1, found.dailyLimit) >= 0.85) {
      found.status = 'warning';
    }

    if (this.mode === 'mongodb') {
      await found.save();
    } else {
      found.updatedAt = new Date().toISOString();
    }

    const snapshot = this.mode === 'mongodb' ? found.toObject() : cloneRecord(found);
    const body = buildConsolePayload(snapshot, endpoint);
    const event = await this.recordEvent({
      platformSlug: snapshot.slug,
      platformName: snapshot.name,
      type: 'console',
      severity: 'success',
      message: `API Console executed ${endpoint.method} ${endpoint.name} (${latencyMs} ms)`,
      endpoint: endpoint.path,
      statusCode: 200,
      latencyMs
    });

    return {
      statusCode: 200,
      latencyMs,
      method: endpoint.method,
      url: `${snapshot.baseUrl}${endpoint.path}`,
      platform: snapshot,
      event,
      body
    };
  }
}

const dataStore = new DataStore();

module.exports = { dataStore };
