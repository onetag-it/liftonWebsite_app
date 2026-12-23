const { sendContactEmail } = require('../utils/emailService');

const validServices = ['new', 'repair', 'amc'];
const readText = (value) => typeof value === 'string' ? value.trim() : '';

const handleContactForm = async (req, res) => {
  try {
    const input = req.body || {};
    if (readText(input.website)) {
      return res.status(400).json({
        success: false,
        message: 'Unable to process this inquiry. Please review the form and try again.',
      });
    }

    const name = readText(input.name);
    const email = readText(input.email);
    const phone = readText(input.phone);
    const address = readText(input.address);
    const serviceInterest = Array.isArray(input.serviceInterest)
      ? [...new Set(input.serviceInterest.map(readText).filter((service) => validServices.includes(service)))]
      : [];
    const message = readText(input.message);

    if (!name || name.length > 100 || !/^[0-9]{10}$/.test(phone) ||
      !address || address.length > 300 || !serviceInterest.length ||
      !message || message.length > 3000) {
      return res.status(400).json({
        success: false,
        message: 'Provide a name (up to 100 characters), a 10-digit contact number, site address (up to 300 characters), at least one service, and project requirements (up to 3000 characters).',
      });
    }

    if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address (up to 254 characters).',
      });
    }

    const payload = { name, email, phone, address, serviceInterest, message };

    await sendContactEmail(payload);

    res.json({ 
      success: true, 
      message: 'Thank you! Your inquiry has been received. We will contact you within 30 minutes.' 
    });

  } catch (error) {
    console.error('Contact Form Error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Failed to send inquiry. Please try again later.' 
    });
  }
};

module.exports = { handleContactForm };