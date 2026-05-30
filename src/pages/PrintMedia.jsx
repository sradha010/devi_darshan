import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import InnerBanner from '../components/InnerBanner'
import { MEDIA_IMGS, IMG } from '../data/constants'

export default function PrintMedia() {
  const [lb, setLb] = useState(null)

  useEffect(() => {
    const onKey = (e) => {
      if (lb === null) return
      if (e.key === 'Escape') setLb(null)
      if (e.key === 'ArrowLeft') setLb(p => Math.max(0, p-1))
      if (e.key === 'ArrowRight') setLb(p => Math.min(MEDIA_IMGS.length-1, p+1))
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
      <InnerBanner title="Print Media" crumbs={[{ label:'Print Media' }]} />
      <div className="py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-10">
            <span className="section-tag" style={{ color:'#8B0000', borderColor:'rgba(139,0,0,.3)', background:'rgba(139,0,0,.05)' }}>News</span>
            <h2 className="display-font text-text-dk text-2xl md:text-3xl mt-1">
              Glimpse @ <span className="text-maroon">News-paper</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {MEDIA_IMGS.map((name, i) => (
              <motion.div key={name}
                initial={{ opacity:0, scale:.92 }} whileInView={{ opacity:1, scale:1 }}
                viewport={{ once:true }} transition={{ duration:.35, delay:(i%5)*.05 }}
                className="aspect-[3/4] overflow-hidden rounded-xl bg-muted-bg cursor-pointer group relative shadow-[0_2px_12px_rgba(0,0,0,.1)]"
                onClick={() => setLb(i)}>
                <img src={`${IMG}/media/${name}.jpg`} alt={name} loading="lazy"
                     className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-primary/55 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <ZoomIn size={22} className="text-gold" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {lb !== null && (
          <motion.div className="fixed inset-0 z-[99999] bg-black/95 flex items-center justify-center"
            initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            onClick={() => setLb(null)}>
            <button onClick={() => setLb(null)} className="absolute top-4 right-4 w-10 h-10 border border-white/25 rounded-full flex items-center justify-center text-white hover:bg-white/10 z-10"><X size={18}/></button>
            <button onClick={e => { e.stopPropagation(); setLb(p => Math.max(0, p-1)) }} className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold/15 z-10 bg-primary/60"><ChevronLeft size={20}/></button>
            <button onClick={e => { e.stopPropagation(); setLb(p => Math.min(MEDIA_IMGS.length-1, p+1)) }} className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 border border-gold/30 rounded-full flex items-center justify-center text-gold hover:bg-gold/15 z-10 bg-primary/60"><ChevronRight size={20}/></button>
            <motion.img key={lb} initial={{ scale:.9, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ duration:.2 }}
              src={`${IMG}/media/${MEDIA_IMGS[lb]}.jpg`} alt="Media"
              className="max-w-[85vw] max-h-[88vh] object-contain rounded-lg shadow-2xl" onClick={e => e.stopPropagation()} />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/40 text-xs">{lb+1} / {MEDIA_IMGS.length}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
