const fs = require('fs');
const path = require('path');

/**
 * Reads and parses a JSON file from the /data directory.
 * Throws a descriptive error (caught by the route's try/catch) if the
 * file is missing or contains invalid JSON.
 */
const readJsonFile = (filename) => {
  const filePath = path.join(__dirname, '..', 'data', filename);

  if (!fs.existsSync(filePath)) {
    const error = new Error(`Data file not found: ${filename}`);
    error.statusCode = 500;
    throw error;
  }

  const raw = fs.readFileSync(filePath, 'utf-8');

  try {
    return JSON.parse(raw);
  } catch (err) {
    const error = new Error(`Failed to parse data file: ${filename}`);
    error.statusCode = 500;
    throw error;
  }
};

module.exports = readJsonFile;
