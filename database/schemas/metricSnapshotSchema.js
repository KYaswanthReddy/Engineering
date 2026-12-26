function createMetricSnapshotSchema(mongoose) {
  const schema = new mongoose.Schema(
    {
      bucketHour: { type: String, required: true, unique: true, trim: true },
      order: { type: Number, required: true, index: true },
      requests: { type: Number, required: true, min: 0 },
      errorCount: { type: Number, required: true, min: 0 },
      avgLatencyMs: { type: Number, required: true, min: 0 }
    },
    {
      versionKey: false
    }
  );

  return schema;
}

module.exports = { createMetricSnapshotSchema };
