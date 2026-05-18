import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Close, Menu as MenuIcon, Download } from '@mui/icons-material' // Added Download
import Logo from '../../assets/logos/Logo.svg'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Products', href: '/products' },
  { label: 'Services', href: '/services' },
  { label: 'Updates', href: '/updates' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Contact', href: '/contact' },
]

// Paste your GitHub link here
const BROCHURE_URL = "https://raw.githubusercontent.com/onetag-it/liftonWebsite_data/3271551b17880e1409bb7830d3e063386bea5a10/Lifton%20Elevators%20-%20E%20Brochure_compressed.pdf";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const btnRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      <header
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 rounded-full
          w-full min-[328px]:w-[94%] max-w-[480px] lg:max-w-none 
          ${scrolled ? 'bg-white/50 backdrop-blur-md shadow-lg px-1' : 'bg-transparent shadow-none'}`}
      >
        <div className="flex items-center justify-between px-4 md:px-10 lg:px-3 xl:px-3 max-w-[1440px] mx-auto">
          <Link to="/" className="flex items-center gap-2 no-underline select-none">
            <img src={Logo} alt="Lifton Logo" className={`w-auto h-20 ml-4 object-contain ${scrolled? 'h-20':'h-28 mt-[-10px]'}`}/>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="inline-flex items-center px-2 py-3 xl:px-7 rounded-full text-[18px] font-medium text-[#121212] hover:text-[#155dfc] hover:bg-[#d1e0ff75] transition-all no-underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {/* UPDATED DESKTOP BUTTON */}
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

            <button
              ref={btnRef}
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden relative w-11 h-11 rounded-full bg-[#155dfc] flex items-center justify-center cursor-pointer border-none p-0 z-[60] transition-opacity duration-300 ${
                mobileOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <MenuIcon className="text-white" style={{ fontSize: 22 }} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/5 backdrop-blur-sm z-40"
            />

            <motion.div
              initial={{ clipPath: 'circle(0% at calc(100% - 44px) 36px)', opacity: 0 }}
              animate={{ clipPath: 'circle(150% at calc(100% - 44px) 36px)', opacity: 1 }}
              exit={{ clipPath: 'circle(0% at calc(100% - 44px) 36px)', opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
              className="fixed top-4 left-1/2 -translate-x-1/2 w-[94vw] max-w-[85vh] max-h-[75vh] h-full z-50 flex flex-col bg-white/5 backdrop-blur-xl rounded-[2.5rem] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between p-4 ">
                <div className="flex items-center gap-2">
                  <img src={Logo} alt="Lifton Logo" className="w-auto h-16 object-contain mb-[-6px] ml-4" />
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-11 h-11 rounded-full bg-transparent flex items-center justify-center text-[#202020] cursor-pointer border-none"
                >
                  <Close style={{ fontSize: 30 }} />
                </button>
              </div>

              <nav className="flex-1 flex flex-col items-center justify-center gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                  >
                    <Link
                      to={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1 text-[24px] font-semibold text-white no-underline opacity-90 drop-shadow-[0_2px_4px_rgba(0,26,77,0.8)] hover:opacity-100 transition-opacity"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="px-8 pb-6">
                <div className="border-t border-[#ffffff] pt-6 flex flex-col items-center gap-6">
                  <div className="flex items-center gap-4">
                    {['F', 'In', 'X', 'Li'].map((icon, i) => (
                      <div key={i} className="w-10 h-10 rounded-full border border-[#ffffff] flex items-center justify-center text-[#ffffff]">
                        <span className="text-[11px] font-bold">{icon}</span>
                      </div>
                    ))}
                  </div>
                  
                  {/* UPDATED MOBILE BUTTON */}
                  <a
                    href={BROCHURE_URL}
                    target="_blank"
                    download
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 text-center bg-[#155dfc] text-white font-bold text-lg py-4 rounded-full no-underline"
                  >
                    Brochure
                    <Download />
                  </a>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="h-[130px] bg-white/70 backdrop-blur-md shadow-none" />
    </>
  )
}