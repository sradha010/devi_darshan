import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import InnerBanner from '../components/InnerBanner'
import { IMG } from '../data/constants'

const nums = Array.from({ length: 137 }, (_, i) => i + 1)
const base = `${IMG}/svm21/SVM21%20(`

export default function Gallery() {
  const [lb, setLb] = useState(null)

  useEffect(() => {
    const onKey = (e) => {
      if (lb === null) return
      if (e.key === 'Escape') setLb(null)
      if (e.key === 'ArrowLeft') setLb(p => Math.max(0, p-1))
      if (e.key === 'ArrowRight') setLb(p => Math.min(nums.length-1, p+1))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lb])

  useEffect(() => {
    document.body.style.overflow = lb !== null ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lb])

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="bg-ivory">
      <InnerBanner title="Image Gallery" crumbs={[{ label:'Image Gallery' }]} />

      <div className="py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-10">
            <span className="section-tag" style={{ color:'#8B0000', borderColor:'rgba(139,0,0,.3)', background:'rgba(139,0,0,.05)' }}>Gallery</span>
            <h2 className="display-font text-text-dk text-2xl md:text-3xl mt-1 mb-5">
              Glimpse of Shri <span className="text-maroon">Vaishnavi Mahotsav</span>
            </h2>
            <a href="/sevas#bank_details" className="btn-maroon inline-flex">♥ Support Our Mission — Donate</a>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-1.5">
            {nums.map((n, i) => (
              <motion.div key={n}
                initial={{ opacity:0, scale:.9 }} whileInView={{ opacity:1, scale:1 }}
                viewport={{ once:true, margin:'-20px' }} transition={{ duration:.3, delay:(i%7)*.03 }}
                className="aspect-square overflow-hidden rounded-lg bg-muted-bg cursor-pointer group relative"
                onClick={() => setLb(i)}>
                <img src={`${base}${n}).jpg`} alt={`SVM21 ${n}`} loading="lazy"
                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-primary/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <ZoomIn size={20} className="text-gold" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lb !== null && (
          <motion.div className="fixed inset-0 z-[99999] bg-black/95 flex items-center justify-center"
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            onClick={() => setLb(null)}>
            <button onClick={() => setLb(null)}
              className="absolute top-4 right-4 w-10 h-10 border border-white/25 rounded-full flex items-center justify-center text-white hover:bg-white/10 transition-colors z-10">
              <X size={18} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); setLb(p => Math.max(0, p-1)) }}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold/15 transition-colors z-10 bg-primary/60">
              <ChevronLeft size={20} />
            </button>
            <button onClick={(e) => { e.stopPropagation(); setLb(p => Math.min(nums.length-1, p+1)) }}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold/15 transition-colors z-10 bg-primary/60">
              <ChevronRight size={20} />
            </button>
            <motion.img
              key={lb}
              initial={{ scale:.9, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ duration:.2 }}
              src={`${base}${nums[lb]}).jpg`} alt="Gallery"
              className="max-w-[90vw] max-h-[85vh] object-contain rounded-lg shadow-2xl"
              onClick={e => e.stopPropagation()} />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/40 text-xs">
              {lb+1} / {nums.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
