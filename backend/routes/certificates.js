const express = require('express');
const readJsonFile = require('../utils/readJson');

const router = express.Router();

// GET /api/certificates
router.get('/', (req, res, next) => {
  try {
    const certificates = readJsonFile('certificates.json');
    res.status(200).json({ success: true, data: certificates });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
