const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();

const MESSAGES_FILE = path.join(__dirname, '..', 'data', 'messages.json');

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Basic server-side validation for the contact form.
 * Returns an array of human-readable error strings (empty = valid).
 */
const validateContactPayload = ({ name, email, subject, message }) => {
  const errors = [];

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    errors.push('Name must be at least 2 characters long.');
  }

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    errors.push('A valid email address is required.');
  }

  if (subject && typeof subject !== 'string') {
    errors.push('Subject must be text.');
  }

  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    errors.push('Message must be at least 10 characters long.');
  }

  if (message && message.length > 2000) {
    errors.push('Message must be under 2000 characters.');
  }

  return errors;
};

// POST /api/contact
router.post('/', (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body || {};

    const errors = validateContactPayload({ name, email, subject, message });

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: errors.join(' ')
      });
    }

    const entry = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      subject: subject ? subject.trim() : 'No subject',
      message: message.trim(),
      receivedAt: new Date().toISOString()
    };

    // Persist submissions to a local JSON log (created on first write).
    let existing = [];
    if (fs.existsSync(MESSAGES_FILE)) {
      try {
        existing = JSON.parse(fs.readFileSync(MESSAGES_FILE, 'utf-8'));
        if (!Array.isArray(existing)) existing = [];
      } catch {
        existing = [];
      }
    }
    existing.push(entry);
    fs.writeFileSync(MESSAGES_FILE, JSON.stringify(existing, null, 2));

    return res.status(200).json({
      success: true,
      message: 'Message received successfully'
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
