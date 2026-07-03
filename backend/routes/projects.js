const express = require('express');
const readJsonFile = require('../utils/readJson');

const router = express.Router();

// GET /api/projects
router.get('/', (req, res, next) => {
  try {
    const projects = readJsonFile('projects.json');
    res.status(200).json({ success: true, data: projects });
  } catch (err) {
    next(err);
  }
});

// GET /api/projects/:id
router.get('/:id', (req, res, next) => {
  try {
    const projects = readJsonFile('projects.json');
    const project = projects.find((p) => p.id === Number(req.params.id));

    if (!project) {
      const error = new Error('Project not found');
      error.statusCode = 404;
      error.expose = true;
      throw error;
    }

    res.status(200).json({ success: true, data: project });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
