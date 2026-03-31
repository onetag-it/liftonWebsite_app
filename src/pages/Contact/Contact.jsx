import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  AlertTriangle, 
  Building2, 
  Sliders, 
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Shield,
  Zap,
  Leaf,
} from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    buildingType: 'residential',
    floorCount: 5,
    message: '',
    serviceInterest: []
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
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
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setSubmitStatus('success');
    setIsSubmitting(false);
    setFormData({
      name: '',
      email: '',
      buildingType: 'residential',
      floorCount: 5,
      message: '',
      serviceInterest: []
    });
    
    setTimeout(() => setSubmitStatus(null), 5000);
  };

  const contactInfo = [
    {
      icon: <Phone className="w-5 h-5" />,
      label: '24/7 Emergency Support',
      value: '1-800-LIFTON-911',
      subtext: 'Immediate response for lift entrapment',
      highlight: true
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: 'Technical Headquarters',
      value: 'Innovation Park, Chandrapur',
      subtext: 'Maharashtra, India 442401',
      highlight: false
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: 'Direct to Engineer',
      value: 'engineer@lifton.com',
      subtext: 'Technical consultations & specs',
      highlight: false
    },
    {
      icon: <Clock className="w-5 h-5" />,
      label: 'Response Time',
      value: '< 30 minutes',
      subtext: 'Urban areas | 24/7 monitoring',
      highlight: false
    }
  ];

  const serviceOptions = [
    { id: 'modernization', label: 'Interior Modernization', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'capacity', label: 'Weight Capacity Upgrade', icon: <Building2 className="w-4 h-4" /> },
    { id: 'energy', label: 'Energy Audit', icon: <Leaf className="w-4 h-4" /> },
    { id: 'safety', label: 'Safety System Update', icon: <Shield className="w-4 h-4" /> },
    { id: 'smart', label: 'IoT Integration', icon: <Zap className="w-4 h-4" /> },
    { id: 'maintenance', label: 'Predictive Maintenance', icon: <Sliders className="w-4 h-4" /> }
  ];

  return (
    <div className="font-['Poppins'] text-[#202020] bg-white">
      
      {/* ===== HEADER SECTION ===== */}
      <section className="py-16 bg-gradient-to-b from-sky-50/50 to-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-sky-100/50 backdrop-blur-sm rounded-full mb-6 border border-sky-200">
              <Sparkles className="text-sky-500" size={18} />
              <span className="text-sm font-medium text-sky-700">2026 Safety Standards</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Let's{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-sky-600">
                Elevate Your Building
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Connect with our engineering team for earthquake-resistant systems, 
              soundproof cabins, AI-powered maintenance, and future-ready vertical solutions.
            </p>
          </div>
        </div>
      </section>

      {/* ===== EMERGENCY QUICK ACTION BAR ===== */}
      <section className="py-4 bg-gradient-to-r from-red-50 via-red-50/50 to-red-50 border-y border-red-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center flex-shrink-0 animate-pulse">
                <AlertTriangle className="text-white" size={24} />
              </div>
              <div>
                <p className="font-bold text-red-700">Lift Entrapment or Seismic Alert?</p>
                <p className="text-sm text-red-600">Immediate priority response activated</p>
              </div>
            </div>
            <a 
              href="tel:1800543866911"
              className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-full font-semibold hover:bg-red-600 transition-all duration-300 hover:scale-105 shadow-lg shadow-red-200"
            >
              <Phone size={18} />
              Call Emergency: 1-800-LIFTON-911
            </a>
          </div>
        </div>
      </section>

      {/* ===== DUAL-COLUMN CONTACT HUB ===== */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            
            {/* LEFT: Contact Info */}
            <div className="space-y-6">
              <h2 className="text-2xl font-bold mb-2">Get in Touch</h2>
              <p className="text-gray-600 mb-8">
                Our technical team is ready to discuss your elevator needs, 
                from residential upgrades to commercial installations.
              </p>

              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <div 
                    key={index}
                    className={`p-5 rounded-2xl transition-all duration-300 hover:shadow-lg ${
                      info.highlight 
                        ? 'bg-gradient-to-r from-red-50 to-sky-50 border border-red-200 ring-1 ring-red-100' 
                        : 'bg-white border border-sky-100 ring-1 ring-sky-100 hover:ring-sky-200'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        info.highlight ? 'bg-red-500' : 'bg-sky-100'
                      }`}>
                        <span className={info.highlight ? 'text-white' : 'text-sky-600'}>
                          {info.icon}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium mb-0.5 ${
                          info.highlight ? 'text-red-700' : 'text-sky-700'
                        }`}>
                          {info.label}
                        </p>
                        <p className="font-semibold text-[#202020]">{info.value}</p>
                        <p className="text-sm text-gray-500">{info.subtext}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Office Hours Card */}
              <div className="p-6 bg-gradient-to-br from-sky-50 to-white rounded-2xl border border-sky-100 ring-1 ring-sky-100">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Clock className="text-sky-500" size={20} />
                  Technical Consultation Hours
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monday - Friday</span>
                    <span className="font-medium">8:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Saturday</span>
                    <span className="font-medium">9:00 AM - 5:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Emergency Support</span>
                    <span className="font-medium text-red-600">24/7 Available</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Glass Form */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-sky-400 to-sky-600 rounded-3xl transform rotate-1 opacity-10" />
              
              <form 
                onSubmit={handleSubmit}
                className="relative bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-xl border border-sky-100 ring-1 ring-sky-100"
              >
                <h2 className="text-2xl font-bold mb-6">Request a Consultation</h2>
                
                {/* Success Message */}
                {submitStatus === 'success' && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl flex items-center gap-3">
                    <CheckCircle2 className="text-green-500" size={20} />
                    <span className="text-green-700 font-medium">Thank you! Our team will contact you within 30 minutes.</span>
                  </div>
                )}

                <div className="space-y-5">
                  {/* Name & Email Row */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-white/50 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all duration-300"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-white/50 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all duration-300"
                        placeholder="john@building.com"
                      />
                    </div>
                  </div>

                  {/* Building Type */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Building Type *</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['residential', 'commercial', 'hospital', 'industrial'].map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, buildingType: type }))}
                          className={`px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-300 ${
                            formData.buildingType === type
                              ? 'bg-sky-500 text-white border-sky-500 shadow-md shadow-sky-200'
                              : 'bg-white/50 border-sky-200 text-gray-700 hover:border-sky-400 hover:bg-sky-50'
                          }`}
                        >
                          {type.charAt(0).toUpperCase() + type.slice(1)}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Floor Count Slider */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Floor Count: <span className="text-sky-600 font-bold">{formData.floorCount}</span>
                    </label>
                    <input
                      type="range"
                      name="floorCount"
                      min="2"
                      max="100"
                      value={formData.floorCount}
                      onChange={handleInputChange}
                      className="w-full h-2 bg-sky-100 rounded-lg appearance-none cursor-pointer accent-sky-500"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>2 floors</span>
                      <span>100+ floors</span>
                    </div>
                  </div>

                  {/* Service Interest - Bento Grid */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">Services Interested In</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {serviceOptions.map((service) => (
                        <button
                          key={service.id}
                          type="button"
                          onClick={() => handleServiceToggle(service.id)}
                          className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-xs font-medium transition-all duration-300 ${
                            formData.serviceInterest.includes(service.id)
                              ? 'bg-sky-100 border-sky-400 text-sky-700 ring-1 ring-sky-200'
                              : 'bg-white/50 border-sky-200 text-gray-600 hover:border-sky-300 hover:bg-sky-50'
                          }`}
                        >
                          {service.icon}
                          {service.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Project Details (Optional)</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-sky-200 bg-white/50 focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent transition-all duration-300 resize-none"
                      placeholder="Tell us about your building, timeline, or specific requirements..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-sky-500 text-white rounded-xl font-semibold text-lg hover:bg-sky-600 transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-sky-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Request Consultation <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                </div>

                {/* Privacy Note */}
                <p className="text-xs text-gray-500 text-center mt-4">
                  By submitting, you agree to our{' '}
                  <a href="#" className="text-sky-600 hover:underline">Privacy Policy</a>. 
                  We respond to all inquiries within 30 minutes during business hours.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TECHNICAL SPECS CONSULT BENTO ===== */}
      <section className="py-16 bg-gradient-to-b from-white to-sky-50/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3">Technical Specifications Consult</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Request detailed information about specific elevator features and upgrades
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Card 1: Interior Design */}
            <div className="group p-6 bg-white rounded-2xl border border-sky-100 ring-1 ring-sky-100 hover:ring-sky-300 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-100 to-purple-200 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Sparkles className="text-purple-600" size={24} />
              </div>
              <h3 className="font-bold mb-2">Interior Modernization</h3>
              <p className="text-sm text-gray-600 mb-4">
                Custom cabin designs, premium materials, LED ambient lighting, and touchless controls.
              </p>
              <ul className="space-y-1.5 text-xs text-gray-500">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-sky-500" size={14} />
                  Stainless steel & glass finishes
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-sky-500" size={14} />
                  ADA-compliant accessibility
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-sky-500" size={14} />
                  Digital display integration
                </li>
              </ul>
              <button className="mt-4 text-sm font-medium text-sky-600 hover:text-sky-700 flex items-center gap-1 group-hover:gap-2 transition-all">
                View Options <ArrowRight size={14} />
              </button>
            </div>

            {/* Card 2: Capacity Upgrade */}
            <div className="group p-6 bg-white rounded-2xl border border-sky-100 ring-1 ring-sky-100 hover:ring-sky-300 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-sky-100 to-sky-200 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Building2 className="text-sky-600" size={24} />
              </div>
              <h3 className="font-bold mb-2">Weight Capacity Upgrade</h3>
              <p className="text-sm text-gray-600 mb-4">
                Scale your elevator from 450kg to 5000kg+ with reinforced systems and smart load management.
              </p>
              <ul className="space-y-1.5 text-xs text-gray-500">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-sky-500" size={14} />
                  Structural assessment included
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-sky-500" size={14} />
                  Variable frequency drives
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-sky-500" size={14} />
                  Overload protection systems
                </li>
              </ul>
              <button className="mt-4 text-sm font-medium text-sky-600 hover:text-sky-700 flex items-center gap-1 group-hover:gap-2 transition-all">
                Calculate Upgrade <ArrowRight size={14} />
              </button>
            </div>

            {/* Card 3: Energy Audit */}
            <div className="group p-6 bg-white rounded-2xl border border-sky-100 ring-1 ring-sky-100 hover:ring-sky-300 hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Leaf className="text-green-600" size={24} />
              </div>
              <h3 className="font-bold mb-2">Energy Consumption Audit</h3>
              <p className="text-sm text-gray-600 mb-4">
                Reduce energy costs by up to 40% with regenerative drives and AI-optimized operations.
              </p>
              <ul className="space-y-1.5 text-xs text-gray-500">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-sky-500" size={14} />
                  Free baseline assessment
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-sky-500" size={14} />
                  ROI projection report
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="text-sky-500" size={14} />
                  LEED certification support
                </li>
              </ul>
              <button className="mt-4 text-sm font-medium text-sky-600 hover:text-sky-700 flex items-center gap-1 group-hover:gap-2 transition-all">
                Start Audit <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===== TRUST FOOTER ===== */}
      <section className="py-12 bg-gradient-to-t from-sky-50 to-white border-t border-sky-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-5xl mx-auto">
            
            {/* Left: Safety Audit CTA */}
            <div className="text-center md:text-left">
              <h3 className="font-bold text-lg mb-1">Ensure Peak Safety Performance</h3>
              <p className="text-gray-600 text-sm">
                Book a complimentary safety audit with our certified engineers
              </p>
            </div>
            
            <button className="px-8 py-4 bg-sky-500 text-white rounded-full font-semibold hover:bg-sky-600 transition-all duration-300 hover:scale-105 shadow-lg shadow-sky-200 flex items-center gap-2">
              <Shield size={20} />
              Book Safety Audit
            </button>

            {/* Right: Social Links */}
            {/* <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500 mr-2">Follow our updates:</span>
              {[
                { icon: <Facebook size={18} />, label: 'Facebook' },
                { icon: <Twitter size={18} />, label: 'Twitter' },
                { icon: <Linkedin size={18} />, label: 'LinkedIn' },
                { icon: <Instagram size={18} />, label: 'Instagram' }
              ].map((social, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 bg-white border border-sky-200 rounded-full flex items-center justify-center text-sky-600 hover:bg-sky-500 hover:text-white hover:border-sky-500 transition-all duration-300 hover:scale-110"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div> */}
          </div>

          {/* Bottom Copyright */}
          {/* <div className="mt-8 pt-6 border-t border-sky-100 text-center">
            <p className="text-sm text-gray-500">
              © 2026 Lifton Elevators. All rights reserved. | 
              <a href="#" className="text-sky-600 hover:underline ml-1">Privacy Policy</a> | 
              <a href="#" className="text-sky-600 hover:underline ml-1">Terms of Service</a>
            </p>
          </div> */}
        </div>
      </section>

      {/* Floating Emergency Button (Mobile) */}
      <a
        href="tel:1800543866911"
        className="fixed bottom-6 right-6 w-14 h-14 bg-red-500 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-red-600 transition-all duration-300 hover:scale-110 z-50 lg:hidden animate-pulse"
        aria-label="Emergency Call"
      >
        <Phone size={24} />
      </a>
    </div>
  );
};

export default ContactPage;