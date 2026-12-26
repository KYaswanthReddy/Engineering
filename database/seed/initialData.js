const crypto = require('crypto');

function makeFingerprint(seedValue) {
  return crypto.createHash('sha256').update(seedValue).digest('hex').slice(0, 16);
}

function minutesAgo(mins) {
  return new Date(Date.now() - mins * 60 * 1000);
}

function daysAgo(days) {
  return new Date(Date.now() - days * 24 * 60 * 60 * 1000);
}

const seedPlatforms = [
  {
    slug: 'instagram',
    name: 'Instagram',
    handle: '@pulsehub.studio',
    category: 'Social',
    apiVersion: 'Graph API v21.0',
    baseUrl: 'https://graph.instagram.com/v21.0',
    status: 'connected',
    enabled: true,
    accentColor: '#E1306C',
    keyPrefix: 'ig_live',
    keyHint: 'ig_live_•••••8f2a',
    keyFingerprint: makeFingerprint('pulsehub-seed-instagram-8f2a'),
    keyRotatedAt: daysAgo(12),
    requestsToday: 4210,
    dailyLimit: 5000,
    avgLatencyMs: 118,
    uptimePercent: 99.94,
    webhookActive: true,
    scopes: ['instagram_basic', 'instagram_manage_insights', 'pages_show_list', 'instagram_content_publish'],
    endpoints: [
      { name: 'Profile', method: 'GET', path: '/me?fields=id,username,followers_count', description: 'Account metadata and follower snapshot' },
      { name: 'Metrics', method: 'GET', path: '/me/insights?metric=reach,impressions', description: '24h reach and impression rollup' },
      { name: 'Recent Posts', method: 'GET', path: '/me/media?limit=5', description: 'Latest published reels and carousels' },
      { name: 'Rate Limit', method: 'GET', path: '/debug_token/usage', description: 'Rolling hourly call-count headroom' }
    ],
    lastSyncedAt: minutesAgo(2),
    isCustom: false
  },
  {
    slug: 'youtube',
    name: 'YouTube',
    handle: 'PulseHub Labs',
    category: 'Video',
    apiVersion: 'Data API v3',
    baseUrl: 'https://www.googleapis.com/youtube/v3',
    status: 'connected',
    enabled: true,
    accentColor: '#FF3B30',
    keyPrefix: 'yt_live',
    keyHint: 'yt_live_•••••c41d',
    keyFingerprint: makeFingerprint('pulsehub-seed-youtube-c41d'),
    keyRotatedAt: daysAgo(6),
    requestsToday: 6840,
    dailyLimit: 10000,
    avgLatencyMs: 142,
    uptimePercent: 99.98,
    webhookActive: true,
    scopes: ['youtube.readonly', 'yt-analytics.readonly', 'youtube.upload'],
    endpoints: [
      { name: 'Profile', method: 'GET', path: '/channels?part=snippet,statistics&mine=true', description: 'Channel details and subscriber count' },
      { name: 'Metrics', method: 'GET', path: '/reports?metrics=views,estimatedMinutesWatched', description: 'Daily watch-time analytics' },
      { name: 'Recent Posts', method: 'GET', path: '/search?order=date&type=video&maxResults=5', description: 'Latest uploads and premieres' },
      { name: 'Rate Limit', method: 'GET', path: '/quota/status', description: 'Daily quota unit allocation' }
    ],
    lastSyncedAt: minutesAgo(1),
    isCustom: false
  },
  {
    slug: 'x',
    name: 'X (Twitter)',
    handle: '@pulsehub_api',
    category: 'Social',
    apiVersion: 'REST API v2',
    baseUrl: 'https://api.x.com/2',
    status: 'warning',
    enabled: true,
    accentColor: '#E5E7EB',
    keyPrefix: 'x_live',
    keyHint: 'x_live_•••••39be',
    keyFingerprint: makeFingerprint('pulsehub-seed-x-39be'),
    keyRotatedAt: daysAgo(41),
    requestsToday: 2680,
    dailyLimit: 3000,
    avgLatencyMs: 264,
    uptimePercent: 98.72,
    webhookActive: true,
    scopes: ['tweet.read', 'tweet.write', 'users.read', 'offline.access'],
    endpoints: [
      { name: 'Profile', method: 'GET', path: '/users/me?user.fields=public_metrics', description: 'Authenticated handle and public stats' },
      { name: 'Metrics', method: 'GET', path: '/users/me/tweets?tweet.fields=organic_metrics', description: 'Impression and engagement breakdown' },
      { name: 'Recent Posts', method: 'GET', path: '/users/me/timelines/reverse_chronological', description: 'Latest timeline posts' },
      { name: 'Rate Limit', method: 'GET', path: '/rate_limit_status', description: '15-minute sliding window quota' }
    ],
    lastSyncedAt: minutesAgo(4),
    isCustom: false
  },
  {
    slug: 'linkedin',
    name: 'LinkedIn',
    handle: 'PulseHub Engineering',
    category: 'Social',
    apiVersion: 'Marketing v202501',
    baseUrl: 'https://api.linkedin.com/rest',
    status: 'connected',
    enabled: true,
    accentColor: '#0A66C2',
    keyPrefix: 'li_live',
    keyHint: 'li_live_•••••7a04',
    keyFingerprint: makeFingerprint('pulsehub-seed-linkedin-7a04'),
    keyRotatedAt: daysAgo(19),
    requestsToday: 1120,
    dailyLimit: 4000,
    avgLatencyMs: 165,
    uptimePercent: 99.91,
    webhookActive: true,
    scopes: ['r_organization_social', 'w_member_social', 'rw_organization_admin'],
    endpoints: [
      { name: 'Profile', method: 'GET', path: '/organizations?q=vanityName', description: 'Company page metadata' },
      { name: 'Metrics', method: 'GET', path: '/organizationalEntityShareStatistics', description: 'Post clicks, shares, and CTR' },
      { name: 'Recent Posts', method: 'GET', path: '/posts?q=author&count=5', description: 'Published articles and updates' },
      { name: 'Rate Limit', method: 'GET', path: '/usage/daily', description: 'Application daily throttle status' }
    ],
    lastSyncedAt: minutesAgo(6),
    isCustom: false
  },
  {
    slug: 'tiktok',
    name: 'TikTok',
    handle: '@pulsehub.dev',
    category: 'Video',
    apiVersion: 'Open API v2',
    baseUrl: 'https://open.tiktokapis.com/v2',
    status: 'connected',
    enabled: true,
    accentColor: '#25F4EE',
    keyPrefix: 'tt_live',
    keyHint: 'tt_live_•••••e912',
    keyFingerprint: makeFingerprint('pulsehub-seed-tiktok-e912'),
    keyRotatedAt: daysAgo(9),
    requestsToday: 2940,
    dailyLimit: 5000,
    avgLatencyMs: 151,
    uptimePercent: 99.64,
    webhookActive: false,
    scopes: ['user.info.basic', 'video.list', 'video.publish'],
    endpoints: [
      { name: 'Profile', method: 'GET', path: '/user/info/?fields=display_name,follower_count', description: 'Creator profile summary' },
      { name: 'Metrics', method: 'POST', path: '/video/query/?fields=view_count,like_count', description: 'Short-form video performance' },
      { name: 'Recent Posts', method: 'POST', path: '/video/list/?max_count=5', description: 'Latest published clips' },
      { name: 'Rate Limit', method: 'GET', path: '/app/quota', description: 'Content Posting API budget' }
    ],
    lastSyncedAt: minutesAgo(3),
    isCustom: false
  },
  {
    slug: 'discord',
    name: 'Discord',
    handle: 'PulseHub Community',
    category: 'Community',
    apiVersion: 'Bot API v10',
    baseUrl: 'https://discord.com/api/v10',
    status: 'connected',
    enabled: true,
    accentColor: '#5865F2',
    keyPrefix: 'dc_bot',
    keyHint: 'dc_bot_•••••55fa',
    keyFingerprint: makeFingerprint('pulsehub-seed-discord-55fa'),
    keyRotatedAt: daysAgo(14),
    requestsToday: 5380,
    dailyLimit: 12000,
    avgLatencyMs: 68,
    uptimePercent: 99.99,
    webhookActive: true,
    scopes: ['bot', 'applications.commands', 'guilds.members.read'],
    endpoints: [
      { name: 'Profile', method: 'GET', path: '/guilds/@me?with_counts=true', description: 'Server count and active members' },
      { name: 'Metrics', method: 'GET', path: '/guilds/analytics/messages', description: 'Hourly channel activity rollup' },
      { name: 'Recent Posts', method: 'GET', path: '/channels/announcements/messages?limit=5', description: 'Recent announcement broadcasts' },
      { name: 'Rate Limit', method: 'GET', path: '/gateway/bot', description: 'Session starts and shard limits' }
    ],
    lastSyncedAt: minutesAgo(1),
    isCustom: false
  },
  {
    slug: 'reddit',
    name: 'Reddit',
    handle: 'r/pulsehub',
    category: 'Community',
    apiVersion: 'OAuth API v1',
    baseUrl: 'https://oauth.reddit.com',
    status: 'paused',
    enabled: false,
    accentColor: '#FF4500',
    keyPrefix: 'rd_app',
    keyHint: 'rd_app_•••••1b8c',
    keyFingerprint: makeFingerprint('pulsehub-seed-reddit-1b8c'),
    keyRotatedAt: daysAgo(28),
    requestsToday: 420,
    dailyLimit: 6000,
    avgLatencyMs: 192,
    uptimePercent: 99.45,
    webhookActive: false,
    scopes: ['read', 'identity', 'submit', 'mysubreddits'],
    endpoints: [
      { name: 'Profile', method: 'GET', path: '/api/v1/me', description: 'Account karma and inbox state' },
      { name: 'Metrics', method: 'GET', path: '/r/pulsehub/about/traffic', description: 'Subreddit unique visitors' },
      { name: 'Recent Posts', method: 'GET', path: '/r/pulsehub/new?limit=5', description: 'Newest community submissions' },
      { name: 'Rate Limit', method: 'GET', path: '/api/v1/scopes', description: 'Active OAuth token permissions' }
    ],
    lastSyncedAt: minutesAgo(48),
    isCustom: false
  },
  {
    slug: 'threads',
    name: 'Threads',
    handle: '@pulsehub.studio',
    category: 'Messaging',
    apiVersion: 'Threads API v1.0',
    baseUrl: 'https://graph.threads.net/v1.0',
    status: 'connected',
    enabled: true,
    accentColor: '#F3F5F8',
    keyPrefix: 'th_live',
    keyHint: 'th_live_•••••6d70',
    keyFingerprint: makeFingerprint('pulsehub-seed-threads-6d70'),
    keyRotatedAt: daysAgo(4),
    requestsToday: 1860,
    dailyLimit: 4000,
    avgLatencyMs: 129,
    uptimePercent: 99.82,
    webhookActive: true,
    scopes: ['threads_basic', 'threads_content_publish', 'threads_manage_insights'],
    endpoints: [
      { name: 'Profile', method: 'GET', path: '/me?fields=id,username,threads_profile_picture_url', description: 'Threads profile info' },
      { name: 'Metrics', method: 'GET', path: '/me/threads_insights?metric=views,replies', description: 'Post views and conversation metrics' },
      { name: 'Recent Posts', method: 'GET', path: '/me/threads?limit=5', description: 'Latest published threads' },
      { name: 'Rate Limit', method: 'GET', path: '/me/threads_publishing_limit', description: '24h publish quota counter' }
    ],
    lastSyncedAt: minutesAgo(2),
    isCustom: false
  }
];

const seedMetricSnapshots = [
  { bucketHour: '00:00', order: 0, requests: 610, errorCount: 3, avgLatencyMs: 112 },
  { bucketHour: '02:00', order: 1, requests: 480, errorCount: 2, avgLatencyMs: 108 },
  { bucketHour: '04:00', order: 2, requests: 520, errorCount: 4, avgLatencyMs: 116 },
  { bucketHour: '06:00', order: 3, requests: 890, errorCount: 5, avgLatencyMs: 124 },
  { bucketHour: '08:00', order: 4, requests: 1540, errorCount: 8, avgLatencyMs: 138 },
  { bucketHour: '10:00', order: 5, requests: 2310, errorCount: 11, avgLatencyMs: 149 },
  { bucketHour: '12:00', order: 6, requests: 2890, errorCount: 14, avgLatencyMs: 154 },
  { bucketHour: '14:00', order: 7, requests: 2640, errorCount: 18, avgLatencyMs: 162 },
  { bucketHour: '16:00', order: 8, requests: 3180, errorCount: 12, avgLatencyMs: 146 },
  { bucketHour: '18:00', order: 9, requests: 3420, errorCount: 9, avgLatencyMs: 139 },
  { bucketHour: '20:00', order: 10, requests: 3690, errorCount: 11, avgLatencyMs: 134 },
  { bucketHour: '22:00', order: 11, requests: 3280, errorCount: 7, avgLatencyMs: 128 }
];

const seedEvents = [
  {
    platformSlug: 'youtube',
    platformName: 'YouTube',
    type: 'webhook',
    severity: 'success',
    message: 'Channel analytics sync completed (6,840 quota units used)',
    endpoint: '/youtube/v3/reports',
    statusCode: 200,
    latencyMs: 139,
    timestamp: minutesAgo(2)
  },
  {
    platformSlug: 'x',
    platformName: 'X (Twitter)',
    type: 'quota_alert',
    severity: 'warning',
    message: 'Daily rate limit reached 89% — throttling non-priority polls',
    endpoint: '/2/rate_limit_status',
    statusCode: 429,
    latencyMs: 284,
    timestamp: minutesAgo(5)
  },
  {
    platformSlug: 'instagram',
    platformName: 'Instagram',
    type: 'ping',
    severity: 'success',
    message: 'Health check passed across Graph API v21.0 edge',
    endpoint: '/v21.0/me',
    statusCode: 200,
    latencyMs: 114,
    timestamp: minutesAgo(9)
  },
  {
    platformSlug: 'discord',
    platformName: 'Discord',
    type: 'webhook',
    severity: 'info',
    message: 'Gateway shard heartbeat acknowledged in 68 ms',
    endpoint: '/api/v10/gateway/bot',
    statusCode: 200,
    latencyMs: 68,
    timestamp: minutesAgo(14)
  },
  {
    platformSlug: 'threads',
    platformName: 'Threads',
    type: 'key_rotation',
    severity: 'info',
    message: 'OAuth key hint rotated to th_live_•••••6d70',
    endpoint: '/v1.0/oauth/access_token',
    statusCode: 200,
    latencyMs: 127,
    timestamp: minutesAgo(29)
  },
  {
    platformSlug: 'reddit',
    platformName: 'Reddit',
    type: 'toggle',
    severity: 'warning',
    message: 'Integration paused manually during moderation rule update',
    endpoint: '/api/v1/me',
    statusCode: 200,
    latencyMs: 0,
    timestamp: minutesAgo(48)
  },
  {
    platformSlug: 'tiktok',
    platformName: 'TikTok',
    type: 'webhook',
    severity: 'success',
    message: 'Video insight rollup ingested (18 new records)',
    endpoint: '/v2/video/query/',
    statusCode: 200,
    latencyMs: 148,
    timestamp: minutesAgo(62)
  }
];

module.exports = {
  seedPlatforms,
  seedMetricSnapshots,
  seedEvents
};
