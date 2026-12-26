const crypto = require('crypto');

function generateMaskedKey(prefix = 'api_live') {
  const cleanPrefix = String(prefix)
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, '')
    .slice(0, 12) || 'api_live';
  const rawSecret = crypto.randomBytes(18).toString('hex');
  const tail = rawSecret.slice(-4);
  const keyHint = `${cleanPrefix}_•••••${tail}`;
  const keyFingerprint = crypto.createHash('sha256').update(rawSecret).digest('hex').slice(0, 16);

  return {
    keyPrefix: cleanPrefix,
    keyHint,
    keyFingerprint,
    keyRotatedAt: new Date()
  };
}

function slugifyPlatform(name) {
  return String(name || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 32);
}

module.exports = {
  generateMaskedKey,
  slugifyPlatform
};
