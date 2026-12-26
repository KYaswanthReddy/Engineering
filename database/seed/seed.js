require('dotenv').config();
const mongoose = require('mongoose');
const { connectDatabase, disconnectDatabase } = require('../config/connection');
const { registerModels } = require('../schemas');
const { seedPlatforms, seedMetricSnapshots, seedEvents } = require('./initialData');

async function seedIfNeeded(models, { reset = false } = {}) {
  const { Platform, MetricSnapshot, ApiEvent } = models;

  if (reset) {
    await Promise.all([
      Platform.deleteMany({}),
      MetricSnapshot.deleteMany({}),
      ApiEvent.deleteMany({})
    ]);
  }

  const platformCount = await Platform.countDocuments();
  if (platformCount === 0) {
    await Platform.insertMany(seedPlatforms);
    console.log(`[database] Seeded ${seedPlatforms.length} social API platforms.`);
  }

  const metricCount = await MetricSnapshot.countDocuments();
  if (metricCount === 0) {
    await MetricSnapshot.insertMany(seedMetricSnapshots);
    console.log(`[database] Seeded ${seedMetricSnapshots.length} telemetry metric snapshots.`);
  }

  const eventCount = await ApiEvent.countDocuments();
  if (eventCount === 0) {
    await ApiEvent.insertMany(seedEvents);
    console.log(`[database] Seeded ${seedEvents.length} initial webhook/audit events.`);
  }
}

async function runCli() {
  const reset = process.argv.includes('--reset');
  try {
    await connectDatabase(mongoose, { serverSelectionTimeoutMS: 5000 });
    const models = registerModels(mongoose);
    await seedIfNeeded(models, { reset });
    console.log('[database] Seed complete.');
  } catch (err) {
    console.error('[database] Seed failed:', err.message);
    process.exitCode = 1;
  } finally {
    await disconnectDatabase(mongoose);
  }
}

if (require.main === module) {
  runCli();
}

module.exports = { seedIfNeeded };
