import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Logo from '../../assets/logos/Logo.svg'
import { 
  GitHub,  
  X as Twitter, 
  YouTube, 
  LinkedIn, 
  Email, 
  ArrowForward,
  LocationOn,
  Phone,
  AccessTime
} from '@mui/icons-material'

const footerLinks = {
  products: [
    { label: 'Home Elevators', href: '/products/home-elevators' },
    { label: 'Commercial Lifts', href: '/products/commercial-lifts' },
    { label: 'Platform Lifts', href: '/products/platform-lifts' },
    { label: 'Stairlifts', href: '/products/stairlifts' },
    { label: 'Freight Elevators', href: '/products/freight-elevators' },
  ],
  services: [
    { label: 'Installation', href: '/services/installation' },
    { label: 'Maintenance', href: '/services/maintenance' },
    { label: 'Repairs', href: '/services/repairs' },
    { label: 'Modernization', href: '/services/modernization' },
    { label: '24/7 Support', href: '/services/support' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Technology', href: '/technology' },
    { label: 'Careers', href: '/careers' },
    { label: 'Projects', href: '/projects' },
    { label: 'Contact', href: '/contact' },
  ],
  resources: [
    { label: 'Documentation', href: '/docs' },
    { label: 'Safety Standards', href: '/safety' },
    { label: 'Warranty Info', href: '/warranty' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Blog', href: '/blog' },
  ],
}

const socialLinks = [
  { name: 'GitHub', icon: GitHub, href: 'https://github.com/liftonelevators' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/liftonelevators' },
  { name: 'YouTube', icon: YouTube, href: 'https://youtube.com/liftonelevators' },
  { name: 'LinkedIn', icon: LinkedIn, href: 'https://linkedin.com/company/lifton-elevators' },
]

const marqueeItems = [
  '🏗️ Premium Elevator Solutions',
  '⚡ Fast & Silent Technology',
  '🛡️ Safety Certified',
  '🏆 25+ Years Experience',
  '🌍 5000+ Installations Worldwide',
  '⭐ 24/7 Customer Support',
  '🔧 Free Consultation',
  '💯 Quality Guaranteed',
]

export default function Footer() {
  return (
    <footer className="bg-white text-black">
      {/* Main Footer Content */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-10 xl:px-20 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-12 lg:gap-8">
          {/* Brand & Newsletter Section */}
          <div className="lg:col-span-2 space-y-8">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 no-underline select-none">
              <img src={Logo} alt="Lifton Elevators Logo" className="w-auto h-20" />
            </Link>

            {/* Description */}
            <p className="text-[#525252] text-[15px] leading-relaxed max-w-sm">
              Innovative elevator solutions for modern living. 
              From residential home lifts to commercial elevators, 
              we deliver excellence in every installation.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-[#525252] text-[14px]">
                <LocationOn style={{ fontSize: 18, color: '#155dfc' }} />
                <span>123 Elevator Street, Nagpur, India</span>
              </div>
              <div className="flex items-center gap-3 text-[#525252] text-[14px]">
                <Phone style={{ fontSize: 18, color: '#155dfc' }} />
                <span>+91 123 456 7890</span>
              </div>
              <div className="flex items-center gap-3 text-[#525252] text-[14px]">
                <AccessTime style={{ fontSize: 18, color: '#155dfc' }} />
                <span>24/7 Support Available</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="space-y-3">
              <h4 className="text-[#171717] font-semibold text-[15px]">Subscribe to our newsletter</h4>
              <p className="text-[#525252] text-[13px]">Get the latest updates and offers</p>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Email className="absolute left-6 top-1/2 -translate-y-1/2 text-[#9ca3af]" style={{ fontSize: 18 }} />
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full bg-[#f5f5f5] border border-[#e5e7eb] rounded-[30px] pl-12 pr-4 py-3 text-[14px] text-[#171717] placeholder-[#9ca3af] focus:outline-none focus:border-[#155dfc] transition-colors"
                  />
                </div>
                <button className="bg-[#155dfc] hover:bg-[#003399] text-white px-3.5 py-3 rounded-full transition-colors">
                  <ArrowForward style={{ fontSize: 20 }} />
                </button>
              </div>
            </div>
          </div>

          {/* Products Column */}
{/* Products Column */}
<div className="space-y-4">
  <h4 className="text-[#171717] text-center md:text-left font-semibold text-[15px] uppercase tracking-wide">
    Products
  </h4>
  <ul className="space-y-3 text-center md:text-left">
    {footerLinks.products.map((link) => (
      <li key={link.label}>
        <Link
          to={link.href}
          className="text-[#525252] text-[14px] hover:text-[#155dfc] transition-colors no-underline"
        >
          {link.label}
        </Link>
      </li>
    ))}
  </ul>
</div>

{/* Services Column */}
<div className="space-y-4">
  <h4 className="text-[#171717] text-center md:text-left font-semibold text-[15px] uppercase tracking-wide">
    Services
  </h4>
  <ul className="space-y-3 text-center md:text-left">
    {footerLinks.services.map((link) => (
      <li key={link.label}>
        <Link
          to={link.href}
          className="text-[#525252] text-[14px] hover:text-[#155dfc] transition-colors no-underline"
        >
          {link.label}
        </Link>
      </li>
    ))}
  </ul>
</div>

{/* Company Column */}
<div className="space-y-4">
  <h4 className="text-[#171717] text-center md:text-left font-semibold text-[15px] uppercase tracking-wide">
    Company
  </h4>
  <ul className="space-y-3 text-center md:text-left">
    {footerLinks.company.map((link) => (
      <li key={link.label}>
        <Link
          to={link.href}
          className="text-[#525252] text-[14px] hover:text-[#155dfc] transition-colors no-underline"
        >
          {link.label}
        </Link>
      </li>
    ))}
  </ul>
</div>

{/* Resources Column */}
<div className="space-y-4">
  <h4 className="text-[#171717] text-center md:text-left font-semibold text-[15px] uppercase tracking-wide">
    Resources
  </h4>
  <ul className="space-y-3 text-center md:text-left">
    {footerLinks.resources.map((link) => (
      <li key={link.label}>
        <Link
          to={link.href}
          className="text-[#525252] text-[14px] hover:text-[#155dfc] transition-colors no-underline"
        >
          {link.label}
        </Link>
      </li>
    ))}
  </ul>
</div>
        </div>
      </div>

      {/* Marquee Section - Light Theme */}
      <div className="border-y border-[#e5e7eb] bg-[#f9fafb] py-6 overflow-hidden">
        <div className="relative">
          <motion.div
            className="flex whitespace-nowrap"
            animate={{ x: [0, -1920] }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span
                key={index}
                className="inline-flex items-center mx-8 text-[16px] font-medium text-[#374151]"
              >
                {item}
                <span className="mx-8 text-[#155dfc]">•</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Bar - Light Theme */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-10 xl:px-20 py-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <p className="text-[#6b7280] text-[14px]">
            © {new Date().getFullYear()} Lifton Elevators. All rights reserved.
          </p>

          {/* Social Links - Light Theme */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-[#f5f5f5] border border-[#e5e7eb] flex items-center justify-center text-[#6b7280] hover:text-[#155dfc] hover:border-[#155dfc] transition-all"
                aria-label={social.name}
              >
                <social.icon style={{ fontSize: 18 }} />
              </a>
            ))}
          </div>

          {/* Legal Links - Light Theme */}
          <div className="flex items-center gap-6">
            <Link
              to="/privacy"
              className="text-[#6b7280] text-[14px] hover:text-[#155dfc] transition-colors no-underline"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="text-[#6b7280] text-[14px] hover:text-[#155dfc] transition-colors no-underline"
            >
              Terms of Service
            </Link>
            <Link
              to="/cookies"
              className="text-[#6b7280] text-[14px] hover:text-[#155dfc] transition-colors no-underline"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
        <div className='w-full py-7  border-t border-gray-300 text-center'>
          <p className="text-[#121212] text-[14px]">
        Developed & Maintained by <span className="font-semibold text-[#f00800]">Team@ OneTagIT</span>
    </p>
        </div>
    </footer>
  )
}