import { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Close, ArrowForward, Menu as MenuIcon } from '@mui/icons-material'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Features', href: '/features' },
  { label: 'Updates', href: '/updates' },
  { label: 'Contact', href: '/contact' },
]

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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'bg-white/90 backdrop-blur-xl shadow-sm' : 'bg-transparent'
        }`}
      >
        <div className="flex items-center justify-between px-6 py-4 lg:px-10 xl:px-20 max-w-[1920px] mx-auto">
          {/* logo */}
          <Link to="/" className="flex items-center gap-2 no-underline select-none">
            <div className="w-7 h-7 rounded bg-[#0040c1] flex items-center justify-center">
              <span className="text-white font-bold text-xs">L</span>
            </div>
            <span className="font-bold text-lg text-[#171717] tracking-tight">Lifton</span>
          </Link>

          {/* desktop links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="inline-flex items-center !px-6 !py-2.5 rounded-full text-[15px] font-medium text-[#171717]/70 hover:text-[#0040c1] hover:bg-[#d1e0ff75] transition-all no-underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact"
              className="hidden lg:flex items-center gap-2 bg-[#0040c1] text-white text-[15px] font-medium px-5 py-3.5 rounded-full no-underline hover:bg-[#003399] transition-colors"
            >
              Contact Us
              {/* <ArrowForward style={{ fontSize: 16 }} /> */}
            </Link>

            {/* mobile hamburger - Hides when menu is open to prevent "double button" */}
            <button
              ref={btnRef}
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden relative w-11 h-11 rounded-full bg-[#0040c1] flex items-center justify-center cursor-pointer border-none p-0 z-[60] transition-opacity duration-300 ${
                mobileOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <MenuIcon className="text-white" style={{ fontSize: 22 }} />
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
<AnimatePresence>
  {mobileOpen && (
    <>
      {/* 1. Transparent Blurry Backdrop (Outside the card) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setMobileOpen(false)}
        className="fixed inset-0 bg-black/10 backdrop-blur-md z-40"
      />

      {/* 2. Floating Menu Card with Expanding Effect */}
      <motion.div
        initial={{ 
          clipPath: 'circle(0% at calc(100% - 44px) 36px)',
          opacity: 0 
        }}
        animate={{ 
          clipPath: 'circle(150% at calc(100% - 44px) 36px)',
          opacity: 1 
        }}
        exit={{ 
          clipPath: 'circle(0% at calc(100% - 44px) 36px)',
          opacity: 0 
        }}
        transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        className="fixed top-4 left-1/2 -translate-x-1/2 w-[94vw] max-w-[85vh] max-h-[75vh] h-full z-50 flex flex-col bg-[#0040c1] rounded-[2.5rem] shadow-2xl overflow-hidden"
      >
        {/* Top bar inside menu */}
        <div className="flex items-center justify-between bg-transparent p-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded bg-white flex items-center justify-center">
              <span className="text-[#0040c1] font-bold text-xs">L</span>
            </div>
            <span className="font-bold text-lg text-white tracking-tight">Lifton</span>
          </div>
          <button
            onClick={() => setMobileOpen(false)}
            className="w-11 h-11 rounded-full bg-transparent flex items-center justify-center text-[#ffff] cursor-pointer border-none"
          >
            <Close style={{ fontSize: 30 }} />
          </button>
        </div>

        {/* Centered links */}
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
                className="block py-1.5 text-[24px] font-semibold text-white no-underline opacity-90"
              >
                {link.label}
              </Link>
            </motion.div>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="px-8 pb-6">
          <div className="border-t border-slate-50/80 pt-6 flex flex-col items-center gap-6">
            <div className="flex items-center gap-4">
              {['F', 'In', 'X', 'Li'].map((icon, i) => (
                <div key={i} className="w-10 h-10 rounded-full border border-slate-50 flex items-center justify-center text-white">
                  <span className="text-[11px] font-bold">{icon}</span>
                </div>
              ))}
            </div>
            <Link
              to="/contact"
              className="w-full text-center bg-white text-[#0040c1] font-bold text-lg py-4 rounded-full no-underline"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </motion.div>
    </>
  )}
</AnimatePresence>

      <div className="h-[72px]" />
    </>
  )
}