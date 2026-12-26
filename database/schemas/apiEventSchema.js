function createApiEventSchema(mongoose) {
  const schema = new mongoose.Schema(
    {
      platformSlug: { type: String, required: true, trim: true, index: true },
      platformName: { type: String, required: true, trim: true },
      type: {
        type: String,
        enum: ['webhook', 'toggle', 'ping', 'key_rotation', 'console', 'quota_alert', 'connected'],
        required: true,
        index: true
      },
      severity: {
        type: String,
        enum: ['success', 'info', 'warning', 'error'],
        default: 'info'
      },
      message: { type: String, required: true, trim: true },
      endpoint: { type: String, default: '' },
      statusCode: { type: Number, default: 200 },
      latencyMs: { type: Number, default: 0, min: 0 },
      timestamp: { type: Date, default: Date.now, index: true }
    },
    {
      versionKey: false
    }
  );

  schema.index({ timestamp: -1 });
  return schema;
}

module.exports = { createApiEventSchema };
