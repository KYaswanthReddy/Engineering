function createPlatformSchema(mongoose) {
  const endpointSchema = new mongoose.Schema(
    {
      name: { type: String, required: true, trim: true },
      method: { type: String, enum: ['GET', 'POST', 'PATCH', 'DELETE'], default: 'GET' },
      path: { type: String, required: true, trim: true },
      description: { type: String, default: '' }
    },
    { _id: false }
  );

  const schema = new mongoose.Schema(
    {
      slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        index: true
      },
      name: { type: String, required: true, trim: true },
      handle: { type: String, default: '', trim: true },
      category: {
        type: String,
        enum: ['Social', 'Video', 'Community', 'Messaging'],
        default: 'Social',
        index: true
      },
      apiVersion: { type: String, required: true, trim: true },
      baseUrl: { type: String, required: true, trim: true },
      status: {
        type: String,
        enum: ['connected', 'warning', 'paused'],
        default: 'connected',
        index: true
      },
      enabled: { type: Boolean, default: true },
      accentColor: { type: String, default: '#14D9A2' },
      keyPrefix: { type: String, default: 'api_live' },
      keyHint: { type: String, required: true },
      keyFingerprint: { type: String, required: true },
      keyRotatedAt: { type: Date, default: Date.now },
      requestsToday: { type: Number, default: 0, min: 0 },
      dailyLimit: { type: Number, default: 5000, min: 100 },
      avgLatencyMs: { type: Number, default: 0, min: 0 },
      uptimePercent: { type: Number, default: 99.9, min: 0, max: 100 },
      webhookActive: { type: Boolean, default: true },
      scopes: { type: [String], default: [] },
      endpoints: { type: [endpointSchema], default: [] },
      lastSyncedAt: { type: Date, default: Date.now },
      isCustom: { type: Boolean, default: false }
    },
    {
      timestamps: true,
      versionKey: false
    }
  );

  schema.index({ status: 1, category: 1 });
  return schema;
}

module.exports = { createPlatformSchema };
