import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { IMG } from '../data/constants'

export default function InnerBanner({ title, crumbs = [] }) {
  return (
    <div className="relative h-64 md:h-72 overflow-hidden flex items-end pb-8">
      {/* BG */}
      <div className="absolute inset-0"
           style={{ backgroundImage: `url(${IMG}/Slider/innner_banner.jpg)`,
                    backgroundSize: 'cover', backgroundPosition: 'center top',
                    filter: 'brightness(.38) saturate(.7)' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/30 to-primary/82" />

      {/* Content */}
      <motion.div className="relative z-10 w-full max-w-7xl mx-auto px-4 lg:px-8"
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <h1 className="hindi text-3xl md:text-4xl font-semibold text-white mb-2.5
                        drop-shadow-[0_2px_20px_rgba(0,0,0,.5)]">
          {title}
        </h1>
        <nav className="flex items-center gap-1.5 text-sm text-white/60">
          <Link to="/" className="text-gold hover:text-accent transition-colors">Home</Link>
          {crumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <ChevronRight size={13} className="text-white/30" />
              {c.to ? (
                <Link to={c.to} className="hover:text-gold transition-colors">{c.label}</Link>
              ) : (
                <span className="text-white/45">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
      </motion.div>
    </div>
  )
}
