const nodemailer = require('nodemailer');

const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = (text) => text.replace(/[&<>"']/g, (character) => htmlEntities[character]);

let transporter = null;

const getTransporter = () => {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
        rejectUnauthorized: process.env.NODE_ENV === 'production'
      }
    });

    transporter.verify((error, success) => {
      if (error) {
        console.error('SMTP Connection Failed:', error.message);
      } else {
        console.log('SMTP Connection Ready');
        console.log(`Sending from: ${process.env.SMTP_USER}`);
        console.log(`Receiving at: ${process.env.EMAIL_TO}`);
      }
    });
  }
  return transporter;
};

// ✅ Removed floorCount parameter
const sendContactEmail = async ({ name, email, phone, address, buildingType, serviceInterest, message }) => {
  const inquiryType = buildingType || 'Elevator services';
  const replyLink = email ? 'mailto:' + encodeURIComponent(email) : '';
  const mailOptions = {
    from: `"Lifton Website Inquiry" <${process.env.SMTP_USER}>`,
    to: process.env.EMAIL_TO || process.env.SMTP_USER,
    cc: process.env.EMAIL_CC || undefined,
    replyTo: email || undefined,
    // ✅ Removed emoji from subject
    subject: `New Inquiry for -- ${inquiryType.toUpperCase()} - ${name}`,
    
    // ✅ Plain text version - no emojis, no floorCount
    text: `
New inquiry received from Lifton Elevators website:

Name: ${name}
Email: ${email || "Not provided"}
${phone ? "Phone: " + phone + "\n" : ""}${address ? "Site address: " + address + "\n" : ""}Inquiry: ${inquiryType}
${serviceInterest?.length ? `Services Interested: ${serviceInterest.join(', ')}\n` : ''}
Message: ${message || 'No additional details provided'}

---
Sent from Lifton Elevators Website
${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
    `.trim(),
    
    // ✅ HTML version - professional, no emojis, no floorCount
    html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f3f4f6; color: #111827;">
  <table role="presentation" style="width: 100%; border-collapse: collapse;">
    <tr>
      <td align="center" style="padding: 40px 20px;">
        <table role="presentation" style="max-width: 600px; width: 100%; border-collapse: collapse; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
          
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #155dfc 0%, #0f46c7 100%); padding: 28px 24px; text-align: center;">
              <h1 style="margin: 0; color: white; font-size: 22px; font-weight: 700;">New Inquiry: ${inquiryType.toUpperCase()}</h1>
              <p style="margin: 8px 0 0 0; color: rgba(255,255,255,0.95); font-size: 14px;">Lifton Elevators Website</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 28px 24px;">
              <table style="width: 100%; border-collapse: collapse;">
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
                    <span style="color: #6b7280; font-size: 13px; font-weight: 600; display: block; margin-bottom: 3px;">Full Name</span>
                    <span style="color: #111827; font-size: 16px; font-weight: 600;">${escapeHtml(name)}</span>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
                    <span style="color: #6b7280; font-size: 13px; font-weight: 600; display: block; margin-bottom: 3px;">Email Address</span>
                    ${email ? `<a href="${replyLink}">${escapeHtml(email)}</a>` : "Not provided"}
                  </td>
                </tr>
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
                    <span style="color: #6b7280; font-size: 13px; font-weight: 600; display: block; margin-bottom: 3px;">Building Type</span>
                    <span style="color: #111827; font-size: 16px; font-weight: 600; text-transform: capitalize;">${escapeHtml(inquiryType)}</span>
                  </td>
                </tr>
                ${[["Phone", phone], ["Site address", address]].filter(([, value]) => value).map(([label, value]) => `
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
                    <strong>${label}:</strong> ${escapeHtml(value)}
                  </td>
                </tr>`).join("")}
                ${serviceInterest?.length ? `
                <tr>
                  <td style="padding: 10px 0; border-bottom: 1px solid #e5e7eb;">
                    <span style="color: #6b7280; font-size: 13px; font-weight: 600; display: block; margin-bottom: 3px;">Services Interested</span>
                    <span style="color: #111827; font-size: 16px;">${serviceInterest.map(escapeHtml).join(', ')}</span>
                  </td>
                </tr>` : ''}
                ${message ? `
                <tr>
                  <td style="padding: 14px 0 8px 0;">
                    <span style="color: #6b7280; font-size: 13px; font-weight: 600; display: block; margin-bottom: 6px;">Message</span>
                    <div style="background: #f9fafb; padding: 14px; border-radius: 6px; color: #374151; font-size: 15px; line-height: 1.6; white-space: pre-wrap;">${escapeHtml(message)}</div>
                  </td>
                </tr>` : ''}
              </table>
              
              ${email ? `<table role="presentation" style="margin-top: 24px; width: 100%;">
                <tr>
                  <td align="center">
                    <a href="${replyLink}?subject=${encodeURIComponent("Re: Inquiry - " + inquiryType + " - " + name)}"
                       style="display: inline-block; background: #155dfc; color: white; padding: 12px 28px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 14px;">
                      Reply to ${escapeHtml(name)}
                    </a>
                  </td>
                </tr>
              </table>` : ""}
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background: #f9fafb; padding: 18px 24px; text-align: center; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0; color: #6b7280; font-size: 13px;">
                Received: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })}
              </p>
              <p style="margin: 6px 0 0 0; color: #9ca3af; font-size: 12px;">
                Sent from Lifton Elevators Contact Form
              </p>
            </td>
          </tr>
          
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `
  };

  const info = await getTransporter().sendMail(mailOptions);
  console.log(`Email sent: ${info.messageId}`);
  return info;
};

module.exports = { sendContactEmail };