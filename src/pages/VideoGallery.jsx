import { motion } from 'framer-motion'
import InnerBanner from '../components/InnerBanner'
import { YT_VIDEOS } from '../data/constants'

export default function VideoGallery() {
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="bg-ivory">
      <InnerBanner title="Video Gallery" crumbs={[{ label:'Video Gallery' }]} />
      <div className="py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-10">
            <span className="section-tag" style={{ color:'#8B0000', borderColor:'rgba(139,0,0,.3)', background:'rgba(139,0,0,.05)' }}>Videos</span>
            <h2 className="display-font text-text-dk text-2xl md:text-3xl mt-1">
              Glimpse @ <span className="text-maroon">Devi-Darshan</span>
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {YT_VIDEOS.map((id, i) => (
              <motion.div key={id}
                initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true, margin:'-30px' }} transition={{ duration:.4, delay:(i%4)*.06 }}
                className="rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,.1)] bg-white">
                <div className="relative pb-[56.25%] h-0">
                  <iframe className="absolute inset-0 w-full h-full border-0"
                    src={`https://www.youtube.com/embed/${id}`}
                    title={`Devi Darshan video ${i+1}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen loading="lazy" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
