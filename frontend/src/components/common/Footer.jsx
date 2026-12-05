import { Link } from 'react-router-dom'
import Logo from '../../assets/logos/Logo.svg'
import Carousel from './Carousel'
import {
  Facebook,
  Instagram,
  YouTube,          // ✅ Fixed: YouTube (not Youtube)
  WhatsApp,         // ✅ Fixed: WhatsApp (not whatsapp)
  MailOutline,      // ✅ Fixed: MailOutline (more consistent)
  ArrowForward,
  LocationOn,
  Phone,
  Email,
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
    { label: '24/7 Call Support', href: '/services/support' },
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
  { name: 'Youtube', icon: YouTube, href: 'https://youtube.com/liftonelevators' },
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/liftonelevators' },
  { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/liftonelevators' },
  { name: 'whatsapp', icon: WhatsApp, href: 'https://wa.me/919876543210' },
]

// Partner & Client logos for carousel
// Note: Using URL-encoded paths for special characters in filenames
const carouselItems = [
  { type: 'image', src: '/assets/images/Partners/Indian_Railways.png', alt: 'Indian Railways', title: 'Indian Railways' },
  { type: 'image', src: '/assets/images/Partners/National_Thermal_Power_logo.svg', alt: 'NTPC', title: 'NTPC' },
  { type: 'image', src: '/assets/images/Partners/midcLogo.fe5ca28d.svg', alt: 'MIDC', title: 'MIDC' },
  { type: 'image', src: '/assets/images/Partners/MOIL_%28company%29.svg', alt: 'MOIL', title: 'MOIL' },
  { type: 'image', src: '/assets/images/Partners/tribal-logo.jpg', alt: 'Tribal', title: 'Tribal Development' },
  { type: 'image', src: '/assets/images/Partners/rtmnu-logo.png', alt: 'RTMNU', title: 'RTMNU' },
  { type: 'image', src: '/assets/images/Partners/Power_Grid_Corporation_of_India_Logo.svg', alt: 'Power Grid', title: 'Power Grid' },
  { type: 'image', src: '/assets/images/Partners/demo-hosting-logo-white.png', alt: 'Demo Hosting', title: 'Demo Hosting' },
  { type: 'image', src: '/assets/images/Partners/GMR_Group_%28logo%29.svg', alt: 'GMR Group', title: 'GMR Group' },
  { type: 'image', src: '/assets/images/Partners/Software_Technology_Parks_of_India_logo.jpg', alt: 'STPI', title: 'STPI' },
  { type: 'image', src: '/assets/images/Partners/Employee_State_Insurance_Corporation_Logo.png', alt: 'ESIC', title: 'ESIC' },
  { type: 'image', src: '/assets/images/Partners/Prime_Minister_Gati_Shakti_%28or_%27PM_Gati_Shakti%27%29_logo.png', alt: 'PM Gati Shakti', title: 'PM Gati Shakti' },
  { type: 'image', src: '/assets/images/Partners/imd_logo_a.webp', alt: 'IMD', title: 'IMD' },
]

export default function Footer() {
  return (

    
    
    <footer className="bg-white text-black">
      {/* Carousel - Partner Logos Section */}
      <div className="border-y border-[#e5e7eb] bg-[#f9fafb] py-8">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-10 xl:px-20">
          <p className="text-center text-[#6b7280] text-[13px] font-semibold uppercase tracking-wide mb-6">
            Trusted by Industry Leaders
          </p>
          <Carousel
            items={carouselItems}
            itemHeight={100}
            speed={0.6}
            showGradient={true}
          />
        </div>
      </div>



      {/* Marquee Section - Light Theme */}
   
      {/* Main Footer Content */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-10 xl:px-20 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">
          {/* Brand & Newsletter Section */}
          <div className="lg:col-span-2 space-y-8 ">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 no-underline select-none">
              <img src={Logo} alt="Lifton Elevators Logo" className="w-auto mt-[-50px] mr-20" />
            </Link>

            {/* Description */}
            {/* <p className="text-[#525252] text-[15px] leading-relaxed max-w-sm">
              Innovative elevator solutions for modern living. 
              From residential home lifts to commercial elevators, 
              we deliver excellence in every installation.
            </p> */}

            {/* Contact Info as per brochure */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-[#525252] text-[14px]">
                <LocationOn style={{ fontSize: 18, color: '#155dfc' }} />
                <span>Plot no. 28, Lifton Tower, Koradi<br/> Road,  Mankapur, Nagpur,<br /> 440030  India</span>
              </div>
              <div className="flex items-center gap-3 text-[#525252] text-[14px]">
                <Phone style={{ fontSize: 18, color: '#155dfc' }} />
                <span>+91 91300 73387</span> 
              </div>
              <div className="flex items-center gap-3 text-[#525252] text-[14px]">
                <AccessTime style={{ fontSize: 18, color: '#155dfc' }} />
                <span>24/7 Emergency Call Support Available</span>
              </div>
            </div>

            {/* Newsletter */}
            {/* <div className="space-y-3">
              <h4 className="text-[#171717] font-semibold text-[15px]">Subscribe to our newsletter</h4>
              <p className="text-[#525252] text-[13px]">Get the latest updates and offers</p>
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Email className="absolute left-6 top-1/2 -translate-y-1/2 text-[#9ca3af]" style={{ fontSize: 18 }} />
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full bg-[#f5f5f5] border border-[#e5e7eb] rounded-[30px] pl-13 pr-4 py-3 text-[14px] text-[#171717] placeholder-[#9ca3af] focus:outline-none focus:border-[#155dfc] transition-colors"
                  />
                </div>
                <button className="bg-[#155dfc] hover:bg-[#003399] text-white px-3.5 py-3 rounded-full transition-colors">
                  <ArrowForward style={{ fontSize: 20 }} />
                </button>
              </div>
            </div> */}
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