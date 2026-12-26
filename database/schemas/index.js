const { createPlatformSchema } = require('./platformSchema');
const { createApiEventSchema } = require('./apiEventSchema');
const { createMetricSnapshotSchema } = require('./metricSnapshotSchema');

function registerModels(mongoose) {
  const Platform =
    mongoose.models.Platform || mongoose.model('Platform', createPlatformSchema(mongoose));
  const ApiEvent =
    mongoose.models.ApiEvent || mongoose.model('ApiEvent', createApiEventSchema(mongoose));
  const MetricSnapshot =
    mongoose.models.MetricSnapshot ||
    mongoose.model('MetricSnapshot', createMetricSnapshotSchema(mongoose));

  return {
    Platform,
    ApiEvent,
    MetricSnapshot
  };
}

module.exports = {
  createPlatformSchema,
  createApiEventSchema,
  createMetricSnapshotSchema,
  registerModels
};
