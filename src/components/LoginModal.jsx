import { X, User, Lock, Eye, EyeOff } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { IMG } from '../data/constants'

export default function LoginModal({ open, onClose }) {
  const [showPwd, setShowPwd] = useState(false)

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={(e) => e.target === e.currentTarget && onClose()}>
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/75 backdrop-blur-md" onClick={onClose} />

          {/* Box */}
          <motion.div
            initial={{ scale: 0.92, y: 24 }} animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.92, y: 24 }} transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="relative bg-primary border border-gold/20 rounded-2xl p-8 w-full max-w-md shadow-[0_20px_80px_rgba(0,0,0,.7)]">

            <button onClick={onClose}
              className="absolute top-4 right-4 w-8 h-8 border border-white/20 rounded-full flex items-center justify-center text-white/55 hover:bg-white/8 hover:text-white transition-all">
              <X size={16} />
            </button>

            <div className="text-center mb-6">
              <img src={`${IMG}/Logo_Devi-Darshan-Vaishno-Dham.png`} alt="Logo"
                   className="h-14 mx-auto mb-4"
                   onError={e => { e.target.style.display='none' }} />
              <h2 className="display-font text-2xl text-gold">Devotee Login</h2>
            </div>

            <form onSubmit={e => e.preventDefault()} className="space-y-4">
              <div>
                <label className="block text-white/65 text-xs mb-1.5">Username / Email</label>
                <div className="relative">
                  <User size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35" />
                  <input type="text" placeholder="Enter username or email"
                    className="w-full bg-white/6 border border-white/12 rounded-lg py-2.5 pl-9 pr-4 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold focus:bg-gold/6 transition-all" />
                </div>
              </div>
              <div>
                <label className="block text-white/65 text-xs mb-1.5">Password</label>
                <div className="relative">
                  <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/35" />
                  <input type={showPwd ? 'text' : 'password'} placeholder="Enter password"
                    className="w-full bg-white/6 border border-white/12 rounded-lg py-2.5 pl-9 pr-9 text-white text-sm placeholder-white/30 focus:outline-none focus:border-gold focus:bg-gold/6 transition-all" />
                  <button type="button" onClick={() => setShowPwd(!showPwd)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-white/35 hover:text-white transition-colors">
                    {showPwd ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" id="rem" className="accent-gold" />
                <label htmlFor="rem" className="text-white/55 text-xs">Remember me</label>
              </div>
              <button type="submit" className="btn-gold w-full justify-center py-3 text-sm font-semibold rounded-lg">
                Login
              </button>
            </form>

            <div className="text-center mt-4 space-y-1.5">
              <p className="text-white/45 text-xs">
                Don't have an account? <a href="#" className="text-gold hover:text-accent transition-colors">Sign Up</a>
              </p>
              <a href="#" className="text-gold text-xs hover:text-accent transition-colors">Forgot your password?</a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
