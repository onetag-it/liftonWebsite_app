import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Globe, 
  AlertTriangle, 
  Zap, 
  Sliders, 
  Shield, 
  CheckCircle2 
} from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    siteAddress: '',
    service: 'New Order',
    projectDetails: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleServiceSelect = (serviceName) => {
    setFormData(prev => ({
      ...prev,
      service: serviceName
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:8000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
        credentials: 'include',
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Submission failed');
      }

      setSubmitStatus('success');
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        siteAddress: '',
        service: 'New Order',
        projectDetails: ''
      });

      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      console.error('Form submission error:', error);
      setSubmitStatus('error');
      alert('Failed to send request. Please check your connection or try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const services = [
    { id: 'New Order', label: 'New Order', icon: <Zap size={18} /> },
    { id: 'Repair', label: 'Repair', icon: <Sliders size={18} /> },
    { id: 'AMC', label: 'AMC', icon: <Shield size={18} /> }
  ];

  return (
    <div className="min-h-screen bg-white text-[#202020] font-sans pb-20">
      
      {/* ===== SUBHEADER SUBTITLE ===== */}
      <div className="text-center pt-8 pb-4 px-4">
        <p className="text-sm md:text-base text-gray-600">
          Contact Lifton Elevators for installation, repair & AMC services
        </p>
      </div>

      {/* ===== EMERGENCY BANNER ===== */}
      <section className="w-full bg-[#fff1f2] border-y border-red-100 py-3 px-4 sm:px-6 mb-10">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-red-600">
            <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
            <span className="font-semibold text-sm sm:text-base">
              Emergency Lift Support Available 24/7
            </span>
          </div>
          <a
            href="tel:+919130073387"
            className="bg-[#ef4444] hover:bg-red-600 text-white text-sm font-semibold px-6 py-1.5 rounded-full transition duration-200 shadow-sm whitespace-nowrap"
          >
            Call Now
          </a>
        </div>
      </section>

      {/* ===== MAIN CONTENT GRID ===== */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          
          {/* ===== LEFT COLUMN: GET IN TOUCH ===== */}
          <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Get in Touch</h2>
            
            <div className="space-y-4">
              {/* Call Us */}
              <div className="p-5 rounded-2xl border border-gray-300 bg-white flex items-start gap-4 shadow-sm">
                <Phone className="w-6 h-6 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-gray-900 text-base mb-1">Call Us</h3>
                  <p className="text-sm text-gray-700 leading-snug">+91 9822922485</p>
                  <p className="text-sm text-gray-700 leading-snug">+91 9130073387</p>
                </div>
              </div>

              {/* Email */}
              <div className="p-5 rounded-2xl border border-gray-300 bg-white flex items-start gap-4 shadow-sm">
                <Mail className="w-6 h-6 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-gray-900 text-base mb-1">Email</h3>
                  <p className="text-sm text-gray-700">lifton.elevators@gmail.com</p>
                </div>
              </div>

              {/* Website */}
              <div className="p-5 rounded-2xl border border-gray-300 bg-white flex items-start gap-4 shadow-sm">
                <Globe className="w-6 h-6 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-gray-900 text-base mb-1">Website</h3>
                  <p className="text-sm text-gray-700">www.liftonelevators.in</p>
                </div>
              </div>

              {/* Office Address */}
              <div className="p-5 rounded-2xl border border-gray-300 bg-white flex items-start gap-4 shadow-sm">
                <MapPin className="w-6 h-6 text-sky-500 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-bold text-gray-900 text-base mb-1">Office Address</h3>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    16, Gawande Layout, Baba Farid Nagar,<br />
                    Koradi Road, Nagpur - 440030
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ===== RIGHT COLUMN: REQUEST CONSULTATION FORM ===== */}
          <div className="border border-gray-300 rounded-3xl p-6 sm:p-8 bg-white shadow-sm">
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Request Consultation</h2>

            {submitStatus === 'success' && (
              <div className="mb-5 p-3.5 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
                <CheckCircle2 className="text-green-500 shrink-0" size={18} />
                <span className="text-green-700 text-sm font-medium">
                  Request sent successfully! Our team will get back to you shortly.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Row 1: Name & Email */}
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  placeholder="Full Name *"
                  className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Email *"
                  className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
                />
              </div>

              {/* Row 2: Contact Number & Site Address */}
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  placeholder="Contact Number *"
                  className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
                />
                <input
                  type="text"
                  name="siteAddress"
                  value={formData.siteAddress}
                  onChange={handleInputChange}
                  required
                  placeholder="Site Address *"
                  className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition"
                />
              </div>

              {/* Row 3: Select Service */}
              <div className="pt-1">
                <label className="block text-sm font-medium text-gray-800 mb-2">
                  Select Service *
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {services.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleServiceSelect(item.id)}
                      className={`flex flex-col items-center justify-center gap-1.5 py-3 px-2 rounded-xl border text-xs font-medium transition-all ${
                        formData.service === item.id
                          ? 'border-sky-400 bg-sky-50 text-sky-600 ring-1 ring-sky-300'
                          : 'border-sky-200 bg-white text-gray-700 hover:bg-sky-50/50 hover:border-sky-300'
                      }`}
                    >
                      <span className={formData.service === item.id ? 'text-sky-600' : 'text-gray-700'}>
                        {item.icon}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 4: Project Details */}
              <div className="pt-1">
                <textarea
                  name="projectDetails"
                  value={formData.projectDetails}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Project Details"
                  className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-white text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition resize-none"
                />
              </div>

              {/* Row 5: Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 bg-[#0095ff] hover:bg-sky-600 text-white rounded-xl font-semibold text-base transition duration-200 disabled:opacity-70 disabled:cursor-not-allowed shadow-sm"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Request'}
              </button>
            </form>
          </div>

        </div>
      </main>

      {/* ===== FLOATING EMERGENCY BUTTON ===== */}
      <a
        href="tel:+919130073387"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#f87171] hover:bg-[#ef4444] text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 z-50"
        aria-label="Emergency Call"
      >
        <Phone size={24} />
      </a>

    </div>
  );
};

export default ContactPage;