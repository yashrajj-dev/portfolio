const express = require('express');
const readJsonFile = require('../utils/readJson');

const router = express.Router();

// GET /api/skills
router.get('/', (req, res, next) => {
  try {
    const skills = readJsonFile('skills.json');
    res.status(200).json({ success: true, data: skills });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
