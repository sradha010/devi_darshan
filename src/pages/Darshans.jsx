import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import InnerBanner from '../components/InnerBanner'
import Sidebar from '../components/Sidebar'
import { IMG } from '../data/constants'

const fadeUp = { hidden:{ opacity:0, y:24 }, show:{ opacity:1, y:0, transition:{ duration:.55 } } }

const DARSHANS = [
  { badge:'Free', color:'bg-green-50 border-green-200 text-green-800', title:'Sarva Darshan (General Darshan)',
    desc:'Open to all devotees without charge. Available approximately 12 hours on normal days and up to 18 hours on peak festival days. All are welcome to seek the blessings of Maa Vaishnavi, Maa Kali, Maa Lakshmi, and Maa Saraswati.' },
  { badge:'Special', color:'bg-gold/8 border-gold/25 text-gold-dk', title:'Divya Darshan (Special Full-Shringar Darshan)',
    desc:'This exclusive darshan takes place during Navratri, Dussehra, and other major pujas when the deity is adorned in a full and elaborate Shringar. Devotees can witness the majestic divine form of Maa Vaishnavi in her complete resplendent attire.' },
  { badge:'Members', color:'bg-blue-50 border-blue-200 text-blue-800', title:'Special Entry Darshan',
    desc:'Available for registered members and those who have sponsored a puja. A dedicated pujari is available daily to assist with personal prayers and rituals. Offers a more intimate spiritual experience with reduced crowd and personalized attention.' },
  { badge:'Inclusive', color:'bg-purple-50 border-purple-200 text-purple-800', title:'Special Darshan for Physically Disabled and Aged',
    desc:'Devi Darshan is fully committed to barrier-free access. Wheelchair facilities available. Medical aid and first-aid assistance on standby. A dedicated pujari ensures every devotee, regardless of physical ability or age, receives the blessings of the divine mother.' },
]

export default function Darshans() {
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="bg-ivory">
      <InnerBanner title="Darshans" crumbs={[{ label:'Darshan' }]} />
      <div className="py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_320px] gap-8">
            <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={{ hidden:{}, show:{ transition:{ staggerChildren:.1 } } }}>
              <motion.div variants={fadeUp} className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,.08)] p-7 md:p-9 mb-7">
                <h2 className="display-font text-maroon text-2xl border-b-2 border-gold/40 pb-3 mb-6">Darshans at Devi Darshan</h2>
                <p className="text-text-dk/65 text-sm leading-loose mb-7">Experience the divine presence of Maa Vaishnavi through our various darshan options, designed to accommodate every devotee.</p>
                <div className="space-y-5">
                  {DARSHANS.map((d, i) => (
                    <div key={i} className="border-l-4 border-maroon bg-white rounded-xl p-6 shadow-[0_4px_20px_rgba(0,0,0,.07)] hover:translate-x-1 hover:shadow-[0_8px_30px_rgba(0,0,0,.12)] transition-all duration-300">
                      <span className={`inline-block border rounded-full px-3 py-0.5 text-xs font-bold tracking-wider mb-2.5 ${d.color}`}>{d.badge}</span>
                      <h3 className="display-font text-lg text-maroon mb-2.5">{d.title}</h3>
                      <p className="text-text-dk/65 text-sm leading-relaxed">{d.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="bg-primary-mid rounded-2xl p-7 mb-7">
                <h3 className="display-font text-gold text-xl mb-4 text-center">Video</h3>
                <div className="relative max-w-2xl mx-auto cursor-pointer rounded-xl overflow-hidden group h-64 bg-gradient-to-br from-primary to-[#1a0f00] flex items-center justify-center"
                  onClick={() => window.open('https://devidarshan.co/assets/images/video/sample_video.mp4','_blank')}>
                  <span className="text-gold/20 text-8xl font-[serif]">ॐ</span>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <div className="w-16 h-16 rounded-full bg-grad-gold flex items-center justify-center text-primary shadow-gold group-hover:scale-110 transition-transform pl-1"><Play size={22}/></div>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="bg-primary rounded-2xl p-7">
                <div className="grid md:grid-cols-2 gap-7 items-center">
                  <div className="rounded-xl overflow-hidden ring-2 ring-gold/20"><img src={`${IMG}/about/chairman_message.jpg`} alt="Chairman" className="w-full h-64 object-cover" /></div>
                  <div><span className="section-tag">Our Mission</span><h2 className="hindi text-gold text-lg mt-2 mb-3 leading-snug">चुनौतियों में माँ का चमत्कार</h2><p className="hindi text-white/75 text-sm leading-[1.95]">माँ वैष्णवी की असीम कृपा से यह संस्थान समाज सेवा में सदैव अग्रणी रहा है। माता की कृपा से ही यह सब संभव हो पाया है।</p><a href="#" className="inline-flex items-center gap-2 bg-gold/8 border border-gold/20 px-4 py-2 rounded-full text-gold text-xs mt-4">👤 डाॅ रंजीत कुमार, अध्यक्ष</a></div>
                </div>
              </motion.div>
            </motion.div>
            <Sidebar />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
