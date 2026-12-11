import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Globe,
  AlertTriangle,
  Sparkles,
  CheckCircle2,
  Shield,
  Zap,
  Sliders,
} from 'lucide-react';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  address: '',
  message: '',
  serviceInterest: []
};

const ContactPage = () => {
  const [formData, setFormData] = useState(initialForm);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleServiceToggle = (service) => {
    setFormData(prev => ({
      ...prev,
      serviceInterest: prev.serviceInterest.includes(service)
        ? prev.serviceInterest.filter(s => s !== service)
        : [...prev.serviceInterest, service]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.serviceInterest.length === 0) {
      alert("Please select at least one service");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const apiBase = import.meta.env.VITE_API_BASE_URL ||
        (import.meta.env.DEV ? 'http://localhost:8000' : '');
      if (!apiBase) {
        throw new Error('Online inquiries are currently unavailable. Please contact us by phone or email.');
      }
      const response = await fetch(apiBase.replace(/\/$/, '') + '/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to send your inquiry.');
      }

      setSubmitStatus({ success: true, message: data.message });
      setFormData(initialForm);
    } catch (error) {
      setSubmitStatus({ success: false, message: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="font-['Poppins'] text-[#202020] bg-white">

      {/* HEADER */}
      <section className="py-16 bg-gradient-to-b from-sky-50 to-white text-center">
        <Sparkles className="mx-auto text-sky-500 mb-3" />
        <h1 className="text-4xl font-bold mb-2">
          Let's <span className="text-sky-500">Elevate Your Building</span>
        </h1>
        <p className="text-gray-600">
          Contact Lifton Elevators for installation, repair & AMC services
        </p>
      </section>

      {/* EMERGENCY BAR */}
      <section className="py-4 bg-red-50 border-y border-red-100">
        <div className="container mx-auto px-6 flex justify-between items-center flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <AlertTriangle className="text-red-500" />
            <span className="font-semibold text-red-700">
              Emergency Lift Support Available 24/7
            </span>
          </div>

          <a
            href="tel:9130073387"
            className="px-5 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
          >
            Call Now
          </a>
        </div>
      </section>

      {/* MAIN */}
      <section className="py-16">
        <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-10">

          {/* LEFT CONTACT */}
          <div className="space-y-6">

            <h2 className="text-2xl font-bold">Get in Touch</h2>

            {/* PHONE */}
            <div className="flex gap-4 p-5 border rounded-xl">
              <Phone className="text-sky-500" />
              <div>
                <p className="font-semibold">Call Us</p>
                <a href="tel:9822922485" className="block text-sm text-gray-600">+91 9822922485</a>
                <a href="tel:9130073387" className="block text-sm text-gray-600">+91 9130073387</a>
              </div>
            </div>

            {/* EMAIL */}
            <div className="flex gap-4 p-5 border rounded-xl">
              <Mail className="text-sky-500" />
              <div>
                <p className="font-semibold">Email</p>
                <a href="mailto:liftonelevators@gmail.com" className="text-sm text-gray-600">
                  liftonelevators@gmail.com
                </a>
              </div>
            </div>

            {/* WEBSITE */}
            <div className="flex gap-4 p-5 border rounded-xl">
              <Globe className="text-sky-500" />
              <div>
                <p className="font-semibold">Website</p>
                <a href="https://www.liftonelevators.in" target="_blank" className="text-sm text-gray-600">
                  www.liftonelevators.in
                </a>
              </div>
            </div>

            {/* ADDRESS */}
            <div className="flex gap-4 p-5 border rounded-xl">
              <MapPin className="text-sky-500" />
              <div>
                <p className="font-semibold">Office Address</p>
                <p className="text-sm text-gray-600">
                 Plot no. 27 , Lifton Tower, <br />
                  koradi road, mankapur , NAGPUR - 440030
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-5 border rounded-xl">
              <Clock className="text-sky-500" />
              <div>
                <p className="font-semibold">Technical Consultation Hours</p>
                <p className="text-sm text-gray-600">Monday - Saturday, 10:00 AM - 7:00 PM</p>
              </div>
            </div>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-2xl shadow-lg border"
          >

            <h2 className="text-2xl font-bold mb-6">
              Request Consultation
            </h2>

            {submitStatus && (
              <div role={submitStatus.success ? "status" : "alert"} className={submitStatus.success ? "mb-4 text-green-600 flex items-center gap-2" : "mb-4 text-red-600"}>
                {submitStatus.success && <CheckCircle2 />}
                {submitStatus.message}
              </div>
            )}

            {/* NAME EMAIL */}
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                name="name"
                required
                placeholder="Full Name *"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-sky-200 focus:ring-2 focus:ring-sky-400 outline-none"
              />
              {/* The 'required' attribute has been removed below */}
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-sky-200 focus:ring-2 focus:ring-sky-400 outline-none"
              />
            </div>

            {/* PHONE ADDRESS */}
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <input type="tel" name="phone" required placeholder="Contact Number *"
                value={formData.phone} onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-sky-200 focus:ring-2 focus:ring-sky-400 outline-none"
              />
              <input type="text" name="address" required placeholder="Site Address *"
                value={formData.address} onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-sky-200 focus:ring-2 focus:ring-sky-400 outline-none"
              />
            </div>

            {/* SERVICES */}
            <div className="mb-4">
              <p className="mb-2 font-medium">Select Service *</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'new', label: 'New Order', icon: <Zap size={18} /> },
                  { id: 'repair', label: 'Repair&Maintainace', icon: <Sliders size={18} /> },
                  { id: 'amc', label: 'AMC', icon: <Shield size={18} /> }
                ].map(service => (
                  <button
                    type="button"
                    key={service.id}
                    onClick={() => handleServiceToggle(service.id)}
                    className={`flex flex-col items-center p-3 rounded-xl border text-xs ${formData.serviceInterest.includes(service.id)
                        ? 'bg-sky-100 border-sky-400 text-sky-700'
                        : 'border-sky-200 hover:bg-sky-50'
                      }`}
                  >
                    {service.icon}
                    {service.label}
                  </button>
                ))}
              </div>
            </div>

            {/* MESSAGE */}
            <textarea
              name="message"
              rows={4}
              placeholder="Project Details"
              value={formData.message}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl border border-sky-200 focus:ring-2 focus:ring-sky-400 outline-none mb-4"
            />

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-sky-500 text-white rounded-xl hover:bg-sky-600 transition"
            >
              {isSubmitting ? "Sending..." : "Submit Request"}
            </button>

          </form>
        </div>
      </section>

      {/* FLOATING BUTTON */}
      <a
        href="tel:9130073387"
        className="fixed bottom-5 right-5 z-[9999] w-16 h-16 bg-red-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-red-600 hover:scale-110 transition animate-pulse"
      >
        <Phone size={26} />
      </a>

    </div>
  );
};

export default ContactPage;