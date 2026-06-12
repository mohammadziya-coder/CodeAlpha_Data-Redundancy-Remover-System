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
    // Optionally convert to lowercase/trim if it's string, and ignore empty fields
    if (data[key] !== null && data[key] !== undefined && data[key] !== '') {
      normalizedObj[key] = typeof data[key] === 'string' ? data[key].trim().toLowerCase() : data[key];
    }
  });

  return JSON.stringify(normalizedObj);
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
