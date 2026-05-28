// ✅ ADD THIS LINE AT THE TOP - This was missing!
const { sendContactEmail } = require('../utils/emailService');

const handleContactForm = async (req, res) => {
  try {
    // Removed floorCount from destructuring
    const { name, email, buildingType, serviceInterest, message } = req.body;

    // Validation
    if (!name?.trim() || !email?.trim() || !buildingType) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name, email, and building type are required.' 
      });
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide a valid email address.' 
      });
    }

    // Building type validation
    const validTypes = ['residential', 'commercial', 'hospital', 'industrial'];
    if (!validTypes.includes(buildingType)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid building type selected.' 
      });
    }

    // Prepare data (without floorCount)
    const payload = {
      name: name.trim(),
      email: email.trim(),
      buildingType,
      serviceInterest: Array.isArray(serviceInterest) ? serviceInterest : [],
      message: message?.trim() || null
    };

    // ✅ Now this works because we imported sendContactEmail above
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