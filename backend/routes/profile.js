const express = require('express');
const readJsonFile = require('../utils/readJson');

const router = express.Router();

// GET /api/profile
router.get('/', (req, res, next) => {
  try {
    const profile = readJsonFile('profile.json');
    res.status(200).json({ success: true, data: profile });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
