const express = require('express');
const router = express.Router();
const rateLimit = require('express-rate-limit');
const { handleContactForm } = require('../controllers/contactController');

// Rate limiting: 5 submissions per 15 minutes per IP
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: { 
    success: false, 
    message: 'Too many submissions. Please try again after 15 minutes.' 
  }
});

const requireJsonBody = (req, res, next) => {
  if (!req.is('application/json')) {
    return res.status(415).json({
      success: false,
      message: 'Contact inquiries must be submitted as JSON.',
    });
  }

  return next();
};

router.post('/', contactLimiter, requireJsonBody, handleContactForm);

module.exports = router;