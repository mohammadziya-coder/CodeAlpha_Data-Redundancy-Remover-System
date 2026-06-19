const crypto = require('crypto');

/**
 * Normalizes an object by sorting its keys and removing undefined/null values
 * @param {Object} data - The data object to normalize
 * @returns {String} A stringified normalized JSON
 */
const normalizeData = (data) => {
  if (!data || typeof data !== 'object') return JSON.stringify(data);
  
  const sortedKeys = Object.keys(data).sort();
  const normalizedObj = {};
  
  sortedKeys.forEach(key => {
    // Trim and lowercase the key as well to handle CSV spacing/casing differences
    const normalizedKey = String(key).trim().toLowerCase();
    if (data[key] !== null && data[key] !== undefined && data[key] !== '') {
      normalizedObj[normalizedKey] = String(data[key]).trim().toLowerCase();
    }
  });

  // Sort the final normalized object keys to ensure consistent JSON stringification
  const finalSortedKeys = Object.keys(normalizedObj).sort();
  const finalObj = {};
  finalSortedKeys.forEach(k => finalObj[k] = normalizedObj[k]);

  return JSON.stringify(finalObj);
};

/**
 * Generates a SHA-256 hash for the given data object
 * @param {Object} data - The data to hash
 * @returns {String} The resulting hex hash
 */
const generateDataHash = (data) => {
  const normalizedString = normalizeData(data);
  return crypto.createHash('sha256').update(normalizedString).digest('hex');
};

module.exports = {
  normalizeData,
  generateDataHash
};
