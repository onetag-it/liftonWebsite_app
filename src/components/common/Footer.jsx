import { Link } from 'react-router-dom'
import Logo from '../../assets/logos/Logo.svg'
import Carousel from './Carousel'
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

// ─── Partner Logo Imports ───────────────────────────────────────────────────
// Each import matches the EXACT file name in your /assets/images/Partners/ folder
import IndianRailways from '../../assets/images/Partners/Indian_Railways.png'
import NTPC from '../../assets/images/Partners/National_Thermal_Power_logo.svg'
import MIDC from '../../assets/images/Partners/midcLogo.fe5ca28d.svg'
import MOIL from '../../assets/images/Partners/MOIL_(company).svg'
import Tribal from '../../assets/images/Partners/tribal-logo.jpg'
import RTMNU from '../../assets/images/Partners/rtmnu-logo.png'
import PowerGrid from '../../assets/images/Partners/Power_Grid_Corporation_of_India_Logo.svg'
import DemoHosting from '../../assets/images/Partners/demo-hosting-logo-white.png'
import GMR from '../../assets/images/Partners/GMR_Group_(logo).svg'
import STPI from '../../assets/images/Partners/Software_Technology_Parks_of_India_logo.jpg'
import ESIC from '../../assets/images/Partners/Employee_State_Insurance_Corporation_Logo.png'
import PMGatiShakti from "../../assets/images/Partners/Prime_Minister_Gati_Shakti_(or_'PM_Gati_Shakti')_logo.png"
import IMD from '../../assets/images/Partners/imd_logo_a.webp'

// ─── Footer Navigation Links ────────────────────────────────────────────────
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

// ─── Social Media Links ──────────────────────────────────────────────────────
const socialLinks = [
  { name: 'GitHub', icon: GitHub, href: 'https://github.com/liftonelevators' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com/liftonelevators' },
  { name: 'YouTube', icon: YouTube, href: 'https://youtube.com/liftonelevators' },
  { name: 'LinkedIn', icon: LinkedIn, href: 'https://linkedin.com/company/lifton-elevators' },
]

// ─── Carousel Partner Items ──────────────────────────────────────────────────
// Each item has:
//   src        — imported logo image
//   alt        — accessibility alt text
//   label      — name shown below logo on hover
//   imgClassName— optional: use 'carousel-image--dark-bg' for white logos
//                 that are invisible on the light background (e.g. MAHAGENCO)
const carouselItems = [
  {
    type: 'image',
    src: IndianRailways,
    alt: 'Indian Railways',
    label: 'Indian Railways',
    // Normal logo — no special background needed
  },
  {
    type: 'image',
    src: NTPC,
    alt: 'NTPC',
    label: 'NTPC',
  },
  {
    type: 'image',
    src: MIDC,
    alt: 'MIDC',
    label: 'MIDC',
  },
  {
    type: 'image',
    src: MOIL,
    alt: 'MOIL',
    label: 'MOIL',
  },
  {
    type: 'image',
    src: Tribal,
    alt: 'Tribal',
    label: 'Tribal Dept.',
  },
  {
    type: 'image',
    src: RTMNU,
    alt: 'RTMNU',
    label: 'RTMNU',
  },
  {
    type: 'image',
    src: PowerGrid,
    alt: 'Power Grid',
    label: 'Power Grid',
  },
  {
    type: 'image',
    src: DemoHosting,
    alt: 'MAHAGENCO',
    label: 'MAHAGENCO',
     darkBg: true,
    // ⚠️ This logo is WHITE — it becomes invisible on the light (#f9fafb) bg.
    // 'carousel-image--dark-bg' adds a dark rounded pill behind this logo only.
    imgClassName: 'carousel-image carousel-image--dark-bg',
  },
  {
    type: 'image',
    src: GMR,
    alt: 'GMR',
    label: 'GMR Group',
  },
  {
    type: 'image',
    src: STPI,
    alt: 'STPI',
    label: 'STPI',
  },
  {
    type: 'image',
    src: ESIC,
    alt: 'ESIC',
    label: 'ESIC',
  },
  {
    type: 'image',
    src: PMGatiShakti,
    alt: 'PM Gati Shakti',
    label: 'PM Gati Shakti',
  },
  {
    type: 'image',
    src: IMD,
    alt: 'IMD',
    label: 'IMD',
  },
]

// ─── Footer Component ────────────────────────────────────────────────────────
export default function Footer() {
  return (
    <footer className="bg-white text-black">

      {/* ── Partner Logos Carousel Section ── */}
      <div className="border-y border-[#e5e7eb] bg-[#f9fafb] py-8">
        <div className="max-w-[1920px] mx-auto px-6 lg:px-10 xl:px-20">
          <p className="text-center text-[#6b7280] text-[13px] font-semibold uppercase tracking-wide mb-6">
            Trusted by Industry Leaders
          </p>
          {/*
            itemHeight={110} — bumped from 100 to give vertical room
            for the hover label that sits 22px below the logo image.
            speed={0.6} — scroll pace (lower = slower)
          */}
          <Carousel
            items={carouselItems}
            itemHeight={110}
            speed={0.6}
            showGradient={true}
          />
        </div>
      </div>

      {/* ── Main Footer Grid ── */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-10 xl:px-20 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-8">

          {/* ── Brand Column ── */}
          <div className="lg:col-span-2 space-y-8">
            <Link to="/" className="flex items-center gap-2 no-underline select-none">
              <img src={Logo} alt="Lifton Elevators Logo" className="w-auto mt-[-50px] mr-20" />
            </Link>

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

            {/* Newsletter Subscribe */}
            <div className="space-y-3">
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
            </div>
          </div>

          {/* ── Products Column ── */}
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

          {/* ── Services Column ── */}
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

          {/* ── Company Column ── */}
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

      {/* ── Bottom Bar — Copyright + Social + Legal ── */}
      <div className="max-w-[1920px] mx-auto px-6 lg:px-10 xl:px-20 py-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6">

          {/* Copyright */}
          <p className="text-[#6b7280] text-[14px]">
            © {new Date().getFullYear()} Lifton Elevators. All rights reserved.
          </p>

          {/* Social Icons */}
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

          {/* Legal Links */}
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-[#6b7280] text-[14px] hover:text-[#155dfc] transition-colors no-underline">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-[#6b7280] text-[14px] hover:text-[#155dfc] transition-colors no-underline">
              Terms of Service
            </Link>
            <Link to="/cookies" className="text-[#6b7280] text-[14px] hover:text-[#155dfc] transition-colors no-underline">
              Cookies
            </Link>
          </div>

        </div>
      </div>

      {/* ── Developer Credit ── */}
      <div className='w-full py-7 border-t border-gray-300 text-center'>
        <p className="text-[#121212] text-[14px]">
          Developed & Maintained by <span className="font-semibold text-[#f00800]">Team@ OneTagIT</span>
        </p>
      </div>

    </footer>
  )
}
