const { sendContactEmail } = require('../utils/emailService');

const validTypes = ['residential', 'commercial', 'hospital', 'industrial'];
const readText = (value) => typeof value === 'string' ? value.trim() : '';

const handleContactForm = async (req, res) => {
  try {
    const input = req.body || {};
    const name = readText(input.name);
    const email = readText(input.email);
    const phone = readText(input.phone);
    const address = readText(input.address);
    const buildingType = readText(input.buildingType);
    const serviceInterest = Array.isArray(input.serviceInterest)
      ? input.serviceInterest.map(readText).filter(Boolean)
      : [];

    const hasSiteDetails = phone && address && serviceInterest.length > 0;
    if (!name || (!hasSiteDetails && !(email && validTypes.includes(buildingType)))) {
      return res.status(400).json({
        success: false,
        message: 'Provide your name, contact number, site address, and at least one service.',
      });
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid email address.',
      });
    }

    const payload = {
      name, email, phone, address, buildingType, serviceInterest,
      message: readText(input.message),
    };

    await sendContactEmail(payload);

    console.log(`Form submitted by: ${payload.name} (${payload.email})`);
    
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