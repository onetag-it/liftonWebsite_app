import React, { useEffect, useRef, useState } from 'react';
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
  website: '',
  serviceInterest: []
};

const submitCooldownSeconds = 30;

const ContactPage = () => {
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [cooldownSeconds, setCooldownSeconds] = useState(0);
  const [submitStatus, setSubmitStatus] = useState(null);
  const submitLock = useRef(false);

  useEffect(() => {
    if (!cooldownSeconds) return undefined;

    const timerId = window.setTimeout(() => {
      setCooldownSeconds((seconds) => Math.max(0, seconds - 1));
    }, 1000);

    return () => window.clearTimeout(timerId);
  }, [cooldownSeconds]);

  const handleInputChange = (e) => {
    const { name } = e.target;
    const value = name === 'phone'
      ? e.target.value.replace(/\D/g, '').slice(0, 10)
      : e.target.value;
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

    if (submitLock.current || cooldownSeconds > 0) return;

    if (formData.serviceInterest.length === 0) {
      alert("Please select at least one service");
      return;
    }

    submitLock.current = true;
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const apiBase = import.meta.env.VITE_API_BASE_URL ||
        (import.meta.env.DEV ? `${window.location.protocol}//${window.location.hostname}:8000` : '');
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
      setCooldownSeconds(submitCooldownSeconds);
    } catch (error) {
      setSubmitStatus({ success: false, message: error.message });
    } finally {
      submitLock.current = false;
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
            <div className="flex gap-4 p-5 border border-gray-300 rounded-xl">
              <Phone className="text-[#155dfc]" />
              <div>
                <p className="font-semibold">Call Us</p>
                <a href="tel:9822922485" className="block text-sm text-gray-600">+91 9822922485</a>
                <a href="tel:9130073387" className="block text-sm text-gray-600">+91 9130073387</a>
              </div>
            </div>

            {/* EMAIL */}
            <div className="flex gap-4 p-5 border border-gray-300 rounded-xl">
              <Mail className="text-[#155dfc]" />
              <div>
                <p className="font-semibold">Email</p>
                <a href="mailto:liftonelevators@gmail.com" className="text-sm text-gray-600">
                  liftonelevators@gmail.com
                </a>
              </div>
            </div>

            {/* WEBSITE */}
            <div className="flex gap-4 p-5 border border-gray-300 rounded-xl">
              <Globe className="text-[#155dfc]" />
              <div>
                <p className="font-semibold">Website</p>
                <a href="https://www.liftonelevators.in" target="_blank" className="text-sm text-gray-600">
                  www.liftonelevators.in
                </a>
              </div>
            </div>

            {/* ADDRESS */}
            <div className="flex gap-4 p-5 border border-gray-300 rounded-xl">
              <MapPin className="text-[#155dfc]" />
              <div>
                <p className="font-semibold">Office Address</p>
                <p className="text-sm text-gray-600">
                 Plot no. 27 , Lifton Tower, <br />
                  koradi road, mankapur , NAGPUR - 440030
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-5 border border-gray-300 rounded-xl">
              <Clock className="text-[#155dfc]" />
              <div>
                <p className="font-semibold">Technical Consultation Hours</p>
                <p className="text-sm text-gray-600">Monday - Saturday, 10:00 AM - 7:00 PM</p>
              </div>
            </div>
          </div>

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="bg-white p-8 rounded-2xl shadow-lg border border-gray-300"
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

            <div
              aria-hidden="true"
              className="absolute -left-[9999px] h-px w-px overflow-hidden"
            >
              <label htmlFor="contact-website">Leave this field empty</label>
              <input
                id="contact-website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={formData.website}
                onChange={handleInputChange}
              />
            </div>

            {/* NAME EMAIL */}
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <input
                type="text"
                name="name"
                required
                maxLength={100}
                placeholder="Full Name *"
                value={formData.name}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
              />
              <input
                type="email"
                name="email"
                maxLength={254}
                placeholder="Email Address *"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>

            {/* PHONE ADDRESS */}
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              <input type="tel" name="phone" required inputMode="numeric" pattern="[0-9]{10}"
                minLength={10} maxLength={10} autoComplete="tel-national"
                title="Enter a 10-digit mobile number" placeholder="10-digit Contact Number *"
                value={formData.phone} onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
              />
              <input type="text" name="address" required maxLength={300} placeholder="Site Address *"
                value={formData.address} onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-400 outline-none"
              />
            </div>

            {/* SERVICES */}
            <div className="mb-4">
              <p className="mb-2 font-medium">Select Service *</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'new', label: 'New Order', icon: <Zap size={18} /> },
                  { id: 'repair', label: 'Repair & Maintenance', icon: <Sliders size={18} /> },
                  { id: 'amc', label: 'AMC', icon: <Shield size={18} /> }
                ].map(service => (
                  <button
                    type="button"
                    key={service.id}
                    onClick={() => handleServiceToggle(service.id)}
                    className={`flex flex-col items-center justify-center gap-1 min-w-0 p-2 sm:p-3 rounded-xl cursor-pointer border border-gray-300 text-xs text-center ${formData.serviceInterest.includes(service.id)
                        ? 'bg-[#155dfc25] border-[#155dfc] text-[#155dfc]'
                        : 'border-gray-300 hover:bg-[#155dfc15]'
                      }`}
                  >
                    {service.icon}
                    <span className="max-w-full break-words leading-tight">{service.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* MESSAGE */}
            <textarea
              name="message"
              rows={4}
              required
              maxLength={3000}
              placeholder="Project Requirements *"
              value={formData.message}
              onChange={handleInputChange}
              className="w-full px-4 py-3 rounded-xl border border-sky-200 focus:ring-2 focus:ring-sky-400 outline-none mb-4"
            />

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={isSubmitting || cooldownSeconds > 0}
              className="w-full py-3 bg-[#155dfc] text-white rounded-full hover:bg-[#2d6bf3] disabled:cursor-not-allowed disabled:opacity-60 transition"
            >
              {isSubmitting
                ? "Sending..."
                : cooldownSeconds > 0
                  ? `Please wait (${cooldownSeconds}s)`
                  : "Submit Request"}
            </button>

          </form>
        </div>
      </section>

      {/* FLOATING BUTTON */}
      <a
        href="tel:9130073387"
        className="fixed bottom-5 right-5 z-[9999] w-12 h-12 bg-[#155dfc] text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-[#2d6bf3] hover:scale-110 transition animate-pulse"
      >
        <Phone size={22} />
      </a>

    </div>
  );
};

export default ContactPage;