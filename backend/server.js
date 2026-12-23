require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const contactRoutes = require('./routes/contactRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 8000;
const allowedClientOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const isLocalDevelopmentOrigin = (origin) => {
  if (process.env.NODE_ENV === 'production') return false;

  try {
    const url = new URL(origin);
    const isLocalHost = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
    const isPrivateIpv4 =
      /^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(url.hostname) ||
      /^192\.168\.\d{1,3}\.\d{1,3}$/.test(url.hostname) ||
      /^172\.(1[6-9]|2\d|3[01])\.\d{1,3}\.\d{1,3}$/.test(url.hostname);

    return url.protocol === 'http:' && url.port === '5173' && (isLocalHost || isPrivateIpv4);
  } catch {
    return false;
  }
};

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors({ 
  origin: (origin, callback) => {
    if (!origin || allowedClientOrigins.includes(origin) || isLocalDevelopmentOrigin(origin)) {
      return callback(null, true);
    }

    return callback(new Error(`Origin ${origin} is not allowed by CORS`));
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Logging
app.use(morgan('dev'));

// Body parsing
app.use(express.json({ limit: '16kb' }));

// Routes
app.use('/api/contact', contactRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ 
    success: false, 
    message: 'Endpoint not found' 
  });
});

// Global error handler
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log('\n🚀 ====================================');
  console.log(`🚀 Backend Server Running`);
  console.log(`🚀 ====================================`);
  console.log(`📍 Port: ${PORT}`);
  console.log(`🌍 URL: http://localhost:${PORT}`);
  console.log(`🔗 API: http://localhost:${PORT}/api/contact`);
  console.log(`🏥 Health: http://localhost:${PORT}/api/health`);
  console.log(`📧 SMTP: ${process.env.SMTP_HOST || 'not configured'}:${process.env.SMTP_PORT || 'not configured'}`);
  console.log(`📤 From: ${process.env.SMTP_USER || 'not configured'}`);
  console.log(`📩 To: ${process.env.EMAIL_TO || 'not configured'}`);
  console.log(`🔐 Environment: ${process.env.NODE_ENV || 'development'}`);
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS || !process.env.EMAIL_TO) {
    console.warn('Email delivery is not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS, and EMAIL_TO in backend/.env.');
  }
  console.log(`====================================\n`);
});