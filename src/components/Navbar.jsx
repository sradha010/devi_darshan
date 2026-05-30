import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, ChevronDown, User, Radio } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { NAV_LINKS, IMG } from '../data/constants'

/* ─── Dropdown rendered as a fixed-positioned overlay
       to escape any stacking-context traps from backdrop-filter ─── */
function DropdownPortal({ links, triggerRef, onClose }) {
  const [pos, setPos] = useState(null)

  useEffect(() => {
    if (!triggerRef.current) return
    const rect = triggerRef.current.getBoundingClientRect()
    setPos({ top: rect.bottom + 6, left: rect.left })
  }, [triggerRef])

  useEffect(() => {
    const onScroll = () => onClose()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [onClose])

  if (!pos) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: .97 }}
      animate={{ opacity: 1, y: 0,  scale: 1   }}
      exit={{    opacity: 0, y: 10, scale: .97 }}
      transition={{ duration: 0.18, ease: [.4,0,.2,1] }}
      style={{ position: 'fixed', top: pos.top, left: pos.left, zIndex: 99999 }}
      className="min-w-[210px] rounded-2xl overflow-hidden
                 border border-gold/20 shadow-[0_20px_60px_rgba(0,0,0,.55)]"
      onMouseLeave={onClose}>
      {/* Glass bg */}
      <div className="absolute inset-0 bg-[#08142D]/97 backdrop-blur-2xl" />
      <div className="relative p-2">
        {links.map((c, j) => (
          <NavLink key={j} to={c.to} onClick={onClose}
            className={({ isActive }) => `
              flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm transition-all duration-200
              ${isActive
                ? 'text-gold bg-gold/10 font-semibold'
                : 'text-white/75 hover:text-gold hover:bg-gold/8 hover:translate-x-1'}
            `}>
            <span className="w-1 h-1 rounded-full bg-gold/50 flex-shrink-0" />
            {c.label}
          </NavLink>
        ))}
      </div>
      {/* Bottom glow */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
    </motion.div>
  )
}

function NavItem({ link, index, openDrop, setOpenDrop }) {
  const triggerRef = useRef(null)

  if (!link.children) {
    return (
      <NavLink to={link.to}
        className={({ isActive }) => `
          relative text-sm font-medium px-3.5 py-2 rounded-lg transition-all duration-300 group
          ${isActive ? 'text-gold' : 'text-white/80 hover:text-gold'}
        `}>
        {({ isActive }) => (
          <>
            {link.label}
            <span className={`absolute bottom-0 left-2 right-2 h-0.5 bg-grad-gold rounded-full transition-all duration-300
              ${isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0 group-hover:opacity-100 group-hover:scale-x-100'}`} />
          </>
        )}
      </NavLink>
    )
  }

  return (
    <div className="relative"
         onMouseEnter={() => setOpenDrop(index)}
         onMouseLeave={() => setOpenDrop(null)}>
      <button ref={triggerRef}
        className={`flex items-center gap-1.5 text-sm font-medium px-3.5 py-2 rounded-lg transition-all duration-300
          ${openDrop === index ? 'text-gold bg-gold/8' : 'text-white/80 hover:text-gold hover:bg-gold/8'}`}>
        {link.label}
        <ChevronDown size={12}
          className={`transition-transform duration-250 ${openDrop === index ? 'rotate-180 text-gold' : ''}`} />
      </button>
      <AnimatePresence>
        {openDrop === index && (
          <DropdownPortal
            links={link.children}
            triggerRef={triggerRef}
            onClose={() => setOpenDrop(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Navbar({ onLoginOpen }) {
  const [scrolled,    setScrolled]    = useState(false)
  const [visible,     setVisible]     = useState(true)
  const [mobileOpen,  setMobileOpen]  = useState(false)
  const [openDrop,    setOpenDrop]    = useState(null)
  const [mobileDrop,  setMobileDrop]  = useState(null)
  const lastScrollY = useRef(0)
  const location = useLocation()

  // Close mobile on route change
  useEffect(() => {
    setMobileOpen(false)
    setMobileDrop(null)
  }, [location.pathname])

  useEffect(() => {
    const fn = () => {
      const y = window.scrollY
      if (y < 50) {
        setVisible(true)
      } else if (y > lastScrollY.current + 5) {
        setVisible(false)   // scrolling down
      } else if (y < lastScrollY.current - 5) {
        setVisible(true)    // scrolling up
      }
      setScrolled(y > 30)
      lastScrollY.current = y
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <>
      {/* ── DESKTOP NAV ── */}
      <nav
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 9999,
          transform: visible ? 'translateY(0)' : 'translateY(-110%)',
          transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1), background-color 400ms, box-shadow 400ms',
        }}
        className={`${scrolled
            ? 'bg-[#08142D] shadow-[0_2px_40px_rgba(0,0,0,.6)]'
            : 'bg-[#08142D]/85'}
          border-b border-gold/[.08]`}
        /* NOTE: NO backdrop-filter here — it creates a stacking context
           and traps absolute/fixed children z-index below page content */
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between h-[76px]">

          {/* Logo */}
          <Link to="/" className="flex-shrink-0 relative z-10">
            <img src={`${IMG}/Logo_Devi-Darshan-Vaishno-Dham.png`}
                 alt="Devi Darshan Vaishno Dham" className="h-[52px] w-auto" />
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-0.5">
            {NAV_LINKS.map((link, i) => (
              <li key={i}>
                <NavItem link={link} index={i} openDrop={openDrop} setOpenDrop={setOpenDrop} />
              </li>
            ))}
          </ul>

          {/* Login + Live */}
          <div className="hidden lg:flex items-center gap-3">
            <a href="https://www.facebook.com/DeviDarshanRanchi"
               target="_blank" rel="noopener noreferrer"
               className="flex items-center gap-1.5 bg-red-600/90 hover:bg-red-600
                          text-white text-xs font-bold px-3.5 py-2 rounded-full
                          transition-all duration-300 animate-[liveBlip_2s_infinite]">
              <Radio size={11} className="animate-pulse" /> Live
            </a>
            <button onClick={onLoginOpen}
              className="flex items-center gap-1.5 border border-gold/35 text-gold
                         text-sm font-semibold px-5 py-2 rounded-full
                         hover:bg-gold hover:text-primary hover:border-gold
                         transition-all duration-300">
              <User size={14} /> Login
            </button>
          </div>

          {/* Hamburger */}
          <button className="lg:hidden text-white/80 hover:text-gold p-2 transition-colors"
            onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>
        </div>

        {/* Gold bottom border glow */}
        {scrolled && <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />}
      </nav>

      {/* ── MOBILE DRAWER ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, zIndex: 99999 }}
            className="lg:hidden">

            {/* Backdrop */}
            <div className="absolute inset-0 bg-[#06101E]/99"
                 onClick={() => setMobileOpen(false)} />

            {/* Blur overlay */}
            <div className="absolute inset-0 backdrop-blur-xl" />

            {/* Sacred geometry bg */}
            <div className="absolute inset-0 opacity-[.03] pointer-events-none"
                 style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23E8C547' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='20' fill='none' stroke='%23E8C547' stroke-width='1'/%3E%3Ccircle cx='30' cy='30' r='10' fill='none' stroke='%23E8C547' stroke-width='1'/%3E%3C/g%3E%3C/svg%3E")` }} />

            {/* Content */}
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 280, damping: 30 }}
              className="absolute right-0 top-0 bottom-0 w-full max-w-sm
                         flex flex-col bg-[#08142D]/99 border-l border-gold/10
                         overflow-y-auto">

              {/* Header */}
              <div className="flex items-center justify-between p-5 border-b border-gold/10">
                <Link to="/" onClick={() => setMobileOpen(false)}>
                  <img src={`${IMG}/Logo_Devi-Darshan-Vaishno-Dham.png`} alt="Logo" className="h-10" />
                </Link>
                <button onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 border border-white/15 rounded-full flex items-center justify-center
                             text-white/60 hover:text-gold hover:border-gold/40 transition-all">
                  <X size={17} />
                </button>
              </div>

              {/* Nav items */}
              <nav className="flex-1 px-4 py-5 space-y-1.5">
                {NAV_LINKS.map((link, i) => (
                  <div key={i}>
                    {link.children ? (
                      <>
                        <button
                          onClick={() => setMobileDrop(mobileDrop === i ? null : i)}
                          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl
                            text-sm font-medium transition-all duration-200
                            ${mobileDrop === i ? 'text-gold bg-gold/10 border border-gold/25' : 'text-white/75 border border-white/8 hover:border-gold/25 hover:text-gold'}`}>
                          {link.label}
                          <ChevronDown size={14} className={`transition-transform duration-200 ${mobileDrop === i ? 'rotate-180 text-gold' : ''}`} />
                        </button>
                        <AnimatePresence>
                          {mobileDrop === i && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{    height: 0, opacity: 0 }}
                              transition={{ duration: .25 }}
                              className="overflow-hidden">
                              <div className="ml-4 mt-1.5 space-y-1 border-l border-gold/20 pl-3">
                                {link.children.map((c, j) => (
                                  <NavLink key={j} to={c.to}
                                    onClick={() => setMobileOpen(false)}
                                    className={({ isActive }) => `block px-3 py-2.5 rounded-lg text-sm transition-all
                                      ${isActive ? 'text-gold font-semibold' : 'text-white/60 hover:text-gold'}`}>
                                    {c.label}
                                  </NavLink>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <NavLink to={link.to} onClick={() => setMobileOpen(false)}
                        className={({ isActive }) => `block px-4 py-3 rounded-xl text-sm font-medium transition-all border
                          ${isActive ? 'text-gold bg-gold/10 border-gold/30' : 'text-white/75 border-white/8 hover:border-gold/25 hover:text-gold'}`}>
                        {link.label}
                      </NavLink>
                    )}
                  </div>
                ))}
              </nav>

              {/* Footer actions */}
              <div className="p-5 border-t border-gold/10 space-y-3">
                <a href="https://www.facebook.com/DeviDarshanRanchi" target="_blank" rel="noopener noreferrer"
                   className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-red-600/90 text-white font-bold text-sm">
                  <Radio size={14} /> Watch Live
                </a>
                <button onClick={() => { onLoginOpen(); setMobileOpen(false) }}
                  className="btn-gold w-full justify-center">
                  <User size={14} /> Devotee Login
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
