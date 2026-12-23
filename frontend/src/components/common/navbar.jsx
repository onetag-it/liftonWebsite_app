import { handleImageError, imageUrl, brandFallback } from "../../config/images";
import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Close, Menu as MenuIcon, Download } from '@mui/icons-material'
const Logo = imageUrl("logos/Logo.svg");

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Services', href: '/services' },
  // { label: 'Updates', href: '/updates' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Careers', href: '/careers' }, // ✅ Added Careers link to the navbar
  { label: 'Contact', href: '/contact' },
]

const BROCHURE_URL = "https://raw.githubusercontent.com/onetag-it/liftonWebsite_data/3271551b17880e1409bb7830d3e063386bea5a10/Lifton%20Elevators%20-%20E%20Brochure_compressed.pdf";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const btnRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  const isActive = (href) => {
    if (href === '/') return location.pathname === '/'
    return location.pathname.startsWith(href)
  }

  return (
    <>
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 rounded-full
          w-full min-[328px]:w-[94%] max-w-[520px] lg:max-w-none
          ${scrolled ? 'bg-white/50 backdrop-blur-md shadow-lg px-1' : 'bg-transparent shadow-none'}`}
      >
        <div className="flex items-center justify-between px-4 md:px-10 lg:px-3 xl:px-3 max-w-[1440px] mx-auto">
          <Link to="/" className="flex items-center gap-2 no-underline select-none">
            <img
              src={Logo}
              alt="Lifton Logo"
              loading="eager"
              onError={handleImageError}
              data-image-fallback={brandFallback}
              className={`w-auto h-20 ml-4 object-contain ${scrolled? 'h-20':'h-28 -mt-2.5'}`}
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href)
              return (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`inline-flex items-center px-2 py-3 xl:px-6 rounded-full text-[17px] font-medium transition-all no-underline
                    ${active 
                      ? 'text-[#155dfc] bg-[#d1e0ff75] font-semibold' 
                      : 'text-[#121212] hover:text-[#155dfc] hover:bg-[#d1e0ff75]'
                    }`}
                  aria-current={active ? "page" : undefined}
                >
                  {link.label}
                  {active && <span />}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={BROCHURE_URL}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="hidden lg:flex items-center gap-2 bg-[#155dfc] text-white text-[15px] font-medium px-5 py-3.5 rounded-full no-underline hover:bg-[#003399] transition-colors"
            >
              Brochure
              <Download style={{ fontSize: 18 }} />
            </a>

            {/* Mobile Menu Button */}
            <button
              ref={btnRef}
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden relative w-11 h-11 rounded-full bg-[#155dfc] flex items-center justify-center cursor-pointer border-none p-0 z-[60] transition-opacity duration-300 ${
                mobileOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <MenuIcon className="text-white" style={{ fontSize: 22 }} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            />

            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ clipPath: 'circle(0% at calc(100% - 44px) 36px)', opacity: 0 }}
              animate={{ clipPath: 'circle(150% at calc(100% - 44px) 36px)', opacity: 1 }}
              exit={{ clipPath: 'circle(0% at calc(100% - 44px) 36px)', opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              className="fixed top-4 left-1/2 -translate-x-1/2 w-[94vw] max-w-[480px] h-fit max-h-[calc(100dvh-2rem)] z-50 flex flex-col bg-white backdrop-blur-xl rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <img
                    src={Logo}
                    alt="Lifton Logo"
                    loading="lazy"
                    onError={handleImageError}
                    data-image-fallback={brandFallback}
                    className="w-auto h-16 object-contain ml-2"
                  />
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-11 h-11 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-[#202020] cursor-pointer border-none transition-colors"
                  aria-label="Close menu"
                >
                  <Close style={{ fontSize: 24 }} />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 flex flex-col items-center justify-center gap-1.5 py-4 overflow-y-auto">
                {navLinks.map((link, i) => {
                  const active = isActive(link.href)
                  return (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + i * 0.04 }}
                      className="w-full px-4"
                    >
                      <Link
                        to={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block py-2.5 px-4 text-[19px] font-semibold rounded-xl transition-all no-underline
                          ${active 
                            ? 'text-[#155dfc] bg-[#e8effe] font-bold' 
                            : 'text-[#121212] hover:text-[#155dfc] hover:bg-[#f5f7ff]'
                          }`}
                      >
                        {link.label}
                        {active && (
                          <span className="ml-2 inline-block w-2 h-2 rounded-full bg-[#155dfc]" />
                        )}
                      </Link>
                    </motion.div>
                  )
                })}
              </nav>

              {/* Footer: Social + Brochure */}
              <div className="px-6 pb-6 pt-2 border-t border-gray-100">
                <div className="flex flex-col items-center gap-3">
                  {/* Social Icons */}
                  <div className="flex items-center gap-3">
                    {['F', 'In', 'X', 'Li'].map((icon, i) => (
                      <a
                        key={i}
                        href="#"
                        className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-[#6b7280] hover:text-[#155dfc] hover:border-[#155dfc] transition-all"
                        aria-label={`Social link ${icon}`}
                      >
                        <span className="text-[11px] font-bold">{icon}</span>
                      </a>
                    ))}
                  </div>
                  
                  {/* Brochure Button */}
                  <a
                    href={BROCHURE_URL}
                    target="_blank"
                    download
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 text-center bg-[#155dfc] text-white font-bold text-[16px] py-3 rounded-full no-underline hover:bg-[#003399] transition-colors"
                  >
                    Brochure
                    <Download style={{ fontSize: 18 }} />
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer to prevent content hiding under fixed header */}
      <div className="h-[130px]" />
    </>
  )
}