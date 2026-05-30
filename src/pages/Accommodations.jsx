import { motion } from 'framer-motion'
import { Play, Home, Heart, Calendar, Stethoscope, ShoppingBag, Shield, Phone } from 'lucide-react'
import InnerBanner from '../components/InnerBanner'
import Sidebar from '../components/Sidebar'
import { IMG } from '../data/constants'

const fadeUp = { hidden:{ opacity:0, y:24 }, show:{ opacity:1, y:0, transition:{ duration:.55 } } }

const CARDS = [
  { Icon:Home, title:'Accommodation at SVSRSS', desc:'Clean and economical accommodation within the campus for pilgrims. Comfortable rooms with basic amenities in a serene environment.' },
  { Icon:Heart, title:'Booking for Marriage', desc:'Beautiful marriage hall available with optional catering and decoration at economical costs. The divine surroundings make it an auspicious venue.' },
  { Icon:Calendar, title:'Booking for Other Events', desc:'Religious and social events including Yagyopavit, Sagai, Vivah, Dharmik Anusthan. Contact us for availability.' },
]

const OTHER = [
  { Icon:Stethoscope, title:'Medical Facility', desc:'24-hour charitable dispensary with emergency care and basic drugs for all visitors.' },
  { Icon:ShoppingBag, title:'Puja Shop & Souvenir Shop', desc:'Chunris, Cholas, Saris, CDs, laminated photos, Jute Bags, Bangle Chura, and more.' },
  { Icon:Shield, title:'Security', desc:'Dedicated security guards and CCTV surveillance throughout the campus.' },
  { Icon:Phone, title:'Booking & Enquiry', desc:'Email: svsrss@gmail.com | Ph: 0651-2273094 | Mob: 9470590828 | WhatsApp: 9304337097' },
]

export default function Accommodations() {
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="bg-ivory">
      <InnerBanner title="Accommodations" crumbs={[{ label:'Accommodations' }]} />
      <div className="py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_320px] gap-8">
            <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={{ hidden:{}, show:{ transition:{ staggerChildren:.1 } } }}>
              <motion.div variants={fadeUp} className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,.08)] p-7 md:p-9 mb-7">
                <h2 className="display-font text-maroon text-2xl border-b-2 border-gold/40 pb-3 mb-6">Accommodations &amp; Facilities</h2>
                <div className="space-y-5 mb-8">
                  {CARDS.map((c, i) => (
                    <div key={i} className="border-l-4 border-maroon bg-white rounded-xl p-6 shadow-[0_4px_16px_rgba(0,0,0,.07)] hover:translate-x-1 transition-transform duration-300">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-maroon/8 rounded-lg flex items-center justify-center flex-shrink-0">
                          <c.Icon size={18} className="text-maroon" />
                        </div>
                        <h3 className="display-font text-maroon text-base font-semibold">{c.title}</h3>
                      </div>
                      <p className="text-text-dk/65 text-sm leading-relaxed">{c.desc}</p>
                    </div>
                  ))}
                </div>

                <h3 className="display-font text-maroon text-base font-semibold border-l-3 border-gold pl-3 mb-4">Other Facilities</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {OTHER.map((o, i) => (
                    <div key={i} className="bg-maroon/3 border border-maroon/12 rounded-xl p-5">
                      <div className="flex items-center gap-2.5 mb-2">
                        <o.Icon size={16} className="text-maroon flex-shrink-0" />
                        <h4 className="display-font text-primary text-sm font-semibold">{o.title}</h4>
                      </div>
                      <p className="text-text-dk/60 text-xs leading-relaxed">{o.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="bg-primary-mid rounded-2xl p-7 mb-7">
                <h3 className="display-font text-gold text-xl mb-4 text-center">Video</h3>
                <div className="relative max-w-2xl mx-auto cursor-pointer rounded-xl overflow-hidden group h-64 bg-gradient-to-br from-primary to-[#1a0f00] flex items-center justify-center"
                  onClick={() => window.open('https://devidarshan.co/assets/images/video/sample_video.mp4','_blank')}>
                  <span className="text-gold/20 text-8xl font-[serif]">ॐ</span>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20"><div className="w-16 h-16 rounded-full bg-grad-gold flex items-center justify-center text-primary shadow-gold group-hover:scale-110 transition-transform pl-1"><Play size={22}/></div></div>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="bg-primary rounded-2xl p-7">
                <div className="grid md:grid-cols-2 gap-7 items-center">
                  <div className="rounded-xl overflow-hidden ring-2 ring-gold/20"><img src={`${IMG}/about/chairman_message.jpg`} alt="Chairman" className="w-full h-64 object-cover" /></div>
                  <div><span className="section-tag">Our Mission</span><h2 className="hindi text-gold text-lg mt-2 mb-3 leading-snug">चुनौतियों में माँ का चमत्कार</h2><p className="hindi text-white/75 text-sm leading-[1.95]">देवी-दर्शन में आयोजित किसी भी कार्यक्रम में लाखों की संख्या में श्रद्धालु भाग लेते हैं। यह स्थान इतना शांति प्रदान करता है।</p><a href="#" className="inline-flex items-center gap-2 bg-gold/8 border border-gold/20 px-4 py-2 rounded-full text-gold text-xs mt-4">👤 डाॅ रंजीत कुमार, अध्यक्ष</a></div>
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
