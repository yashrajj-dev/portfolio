const express = require('express');
const readJsonFile = require('../utils/readJson');

const router = express.Router();

// GET /api/social
router.get('/', (req, res, next) => {
  try {
    const social = readJsonFile('social.json');
    res.status(200).json({ success: true, data: social });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
