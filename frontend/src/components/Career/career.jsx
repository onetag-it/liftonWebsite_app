import { handleImageError, imageUrl } from "../../config/images";
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, TrendingUp, Cpu, Users, ShieldCheck, Award, 
  ArrowRight, CheckCircle2, X, Send, MapPin, Phone, User, FileText 
} from 'lucide-react';
const Hero = imageUrl("images/Cover_background/Cover_background1.jpg");

const BRAND = '#0040c1';

const careerCategories = [
  {
    title: "Engineering & Technical",
    icon: Cpu,
    roles: [
      "Elevator Installation Engineer",
      "Service Engineer",
      "Maintenance Technician",
      "Electrical Technician",
      "Mechanical Technician",
      "Site Supervisor",
      "Quality & Safety Engineer"
    ]
  },
  {
    title: "Sales & Business",
    icon: TrendingUp,
    roles: [
      "Sales Executive",
      "Sales Manager",
      "Business Development Executive",
      "Customer Relationship Executive"
    ]
  },
  {
    title: "Service & Operations",
    icon: Briefcase,
    roles: [
      "Service Coordinator",
      "Breakdown Service Technician",
      "AMC Coordinator",
      "Operations Executive",
      "Project Coordinator"
    ]
  },
  {
    title: "Office & Administration",
    icon: Users,
    roles: [
      "Accounts Executive",
      "HR & Administration",
      "Purchase Executive",
      "Back Office Executive"
    ]
  }
];

const benefits = [
  { title: "Career Growth", desc: "Opportunities to develop and progress within the company.", icon: TrendingUp },
  { title: "Technical Learning", desc: "Gain practical knowledge of modern elevator technology.", icon: Cpu },
  { title: "Training & Development", desc: "Continuous learning and skill enhancement programs.", icon: ShieldCheck },
  { title: "Professional Environment", desc: "Team-oriented and performance-focused culture.", icon: Users },
  { title: "Recognition & Rewards", desc: "Appreciation for performance, dedication, and contribution.", icon: Award },
];

export default function Careers() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    name: '',
    contactNo: '',
    address: '',
    post: ''
  });

  const handleOpenModal = (role = '') => {
    setSelectedRole(role);
    setFormData(prev => ({ ...prev, post: role }));
    setIsModalOpen(true);
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API submission call here
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      
      {/* 1. HERO SECTION */}
      <section className="relative h-[550px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            onError={handleImageError}
            loading="eager"
            fetchPriority="high" src={Hero} alt="Lifton Elevators Team" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-6 lg:px-20 text-white text-center md:text-left">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
            <span className="bg-blue-600/30 border border-blue-400/30 text-blue-300 text-sm px-4 py-1.5 rounded-full uppercase tracking-wider font-semibold inline-block mb-4">
              Join Our Team
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Build Your Career. <br/>
              <span className="text-blue-400">Elevate Your Future.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl">
              At Lifton Elevators, we build a team of skilled, responsible professionals passionate about technology, engineering, and creating safer vertical transportation.
            </p>
            <button 
              onClick={() => handleOpenModal('')}
              className="bg-[#0040c1] hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-full shadow-lg shadow-blue-600/30 transition-all duration-300"
            >
              Apply Now
            </button>
          </motion.div>
        </div>
      </section>

      {/* 2. WHY JOIN US SECTION */}
      <section className="py-20 container mx-auto px-6 lg:px-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Join Lifton Elevators?</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">We offer environments that foster learning, career advancement, and technical growth.</p>
          <div className="h-1 w-20 bg-[#0040c1] mt-4 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((item, idx) => (
            <motion.div 
              whileHover={{ y: -5 }} 
              key={idx} 
              className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-[#0040c1] flex items-center justify-center mb-6">
                  <item.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. EMPLOYEE GROWTH APPROACH */}
      <section className="py-16 bg-blue-50/50 border-y border-blue-100">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Our Employee Growth Approach</h2>
          <p className="text-gray-600 mb-10">Continuously improving technical knowledge, communication, and industry leadership.</p>
          
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
            {['Learn', 'Perform', 'Improve', 'Grow', 'Lead'].map((step, index, arr) => (
              <React.Fragment key={step}>
                <div className="bg-white px-6 py-3 rounded-xl shadow-sm border border-blue-100 font-bold text-[#0040c1] text-lg">
                  {step}
                </div>
                {index < arr.length - 1 && (
                  <ArrowRight className="hidden md:block text-blue-400" size={20} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CAREER OPPORTUNITIES & CATEGORIES */}
      <section className="py-20 container mx-auto px-6 lg:px-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Current Openings by Department</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">Explore roles across installation, service, sales, and engineering.</p>
          <div className="h-1 w-20 bg-[#0040c1] mt-4 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {careerCategories.map((cat, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-blue-50 text-[#0040c1] rounded-2xl">
                  <cat.icon size={28} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{cat.title}</h3>
              </div>
              <ul className="space-y-3 mb-8">
                {cat.roles.map((role, rIdx) => (
                  <li key={rIdx} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-blue-50/40 transition-colors">
                    <span className="font-medium text-gray-700">{role}</span>
                    <button 
                      onClick={() => handleOpenModal(role)}
                      className="text-xs font-semibold bg-[#0040c1] text-white px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-all"
                    >
                      Apply
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 5. GENERAL CTA BANNER */}
      <section className="py-20 bg-[#0040c1] text-white text-center">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Join Our Team?</h2>
          <p className="text-blue-100 text-lg mb-8">
            Looking for an opportunity to build your career in the elevator industry? Send us your details and tell us how you can contribute.
          </p>
          <button 
            onClick={() => handleOpenModal('')}
            className="bg-white text-gray-900 hover:bg-gray-100 font-bold px-8 py-4 rounded-full shadow-lg transition-all"
          >
            Submit General Application
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800 text-center">
        <p>&copy; 2026 Lifton Elevators. All rights reserved.</p>
      </footer>

      {/* 6. APPLICATION MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }} 
              animate={{ scale: 1, opacity: 1, y: 0 }} 
              exit={{ scale: 0.9, opacity: 0, y: 20 }} 
              className="bg-white rounded-3xl w-full max-w-lg p-8 shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="absolute top-6 right-6 p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
              >
                <X size={20} />
              </button>

              {!submitted ? (
                <>
                  <div className="mb-6">
                    <span className="text-[#0040c1] font-bold text-xs uppercase tracking-wider">Career Application</span>
                    <h2 className="text-2xl font-bold text-gray-900 mt-1">Apply for Position</h2>
                    <p className="text-sm text-gray-500 mt-1">Fill out your details below and our HR team will connect with you soon.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                      <div className="relative">
                        <User className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                        <input 
                          type="text" 
                          required
                          placeholder="Enter your full name"
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 focus:border-[#0040c1] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Contact Number</label>
                      <div className="relative">
                        <Phone className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                        <input 
                          type="tel" 
                          required
                          placeholder="Enter 10-digit mobile number"
                          value={formData.contactNo}
                          onChange={(e) => setFormData({...formData, contactNo: e.target.value})}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 focus:border-[#0040c1] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Address</label>
                      <div className="relative">
                        <MapPin className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                        <textarea 
                          rows="2"
                          required
                          placeholder="Enter your residential address"
                          value={formData.address}
                          onChange={(e) => setFormData({...formData, address: e.target.value})}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 focus:border-[#0040c1] focus:ring-2 focus:ring-blue-100 outline-none transition-all resize-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Apply for (Post)</label>
                      <div className="relative">
                        <FileText className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                        <input 
                          type="text" 
                          required
                          placeholder="e.g. Service Engineer / Sales Executive"
                          value={formData.post}
                          onChange={(e) => setFormData({...formData, post: e.target.value})}
                          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 focus:border-[#0040c1] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                        />
                      </div>
                    </div>

                    <button 
                      type="submit" 
                      className="w-full mt-2 bg-[#0040c1] text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2"
                    >
                      <Send size={18} /> Submit Application
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Application Submitted!</h3>
                  <p className="text-gray-600 mb-6">
                    Thank you for showing interest in our company. Our HR Team will connect with you soon.
                  </p>
                  <button 
                    onClick={() => { setIsModalOpen(false); setSubmitted(false); }}
                    className="bg-[#0040c1] text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition-all"
                  >
                    Close Window
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}