import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import InnerBanner from '../components/InnerBanner'
import Sidebar from '../components/Sidebar'

const fadeUp = { hidden:{ opacity:0, y:24 }, show:{ opacity:1, y:0, transition:{ duration:.55 } } }

const CATEGORIES = [
  {
    title: '📍 General Information',
    faqs: [
      { q:'Where is Devi Darshan Vaishno Dham located?', a:'Near BITT Campus, Getlatu, P.O. Neori Vikas, Ranchi-835217, Jharkhand, off NH-33. Distances: Booty More 4km, BIT Mesra 3km, Ranchi Railway Station 12km, Birsa Munda Airport 16km.' },
      { q:'What are the temple timings?', a:'Approximately 12 hours on normal days; up to 18 hours on peak festival days (Navratri, Dussehra). Contact us for the most current schedule.' },
    ],
  },
  {
    title: '🙏 Darshan & Seva',
    faqs: [
      { q:'What types of Darshan are available?', a:'Sarva Darshan (free for all), Divya Darshan (special shringar during Navratri/Dussehra), Special Entry Darshan (for members), and Special Darshan for Physically Disabled/Aged (barrier-free access, wheelchair support).' },
      { q:'How can I book a Seva?', a:'Sevas can be booked online through our website or by contacting us directly. Options include daily, weekly, monthly and annual seva sponsorships.' },
    ],
  },
  {
    title: '🏠 Accommodation & Booking',
    faqs: [
      { q:'Is accommodation available at the campus?', a:'Yes — clean, economical accommodation for pilgrims within the campus. The Samaroh Mandapam can also be booked for weddings, religious ceremonies, etc.\n\nContact: svsrss@gmail.com | Ph: 0651-2273094 | Mob: 9470590828 | WhatsApp: 9304337097' },
    ],
  },
  {
    title: '💰 Donations & Offerings',
    faqs: [
      { q:'How can I make a donation?', a:'Bank Transfer: A/C 65132431387, SBI, IFSC: SBIN0031675\nCheque/DD: In favour of "SHRI VAISHNAVI SHIV RAM SEVA SANSTHAN"\nUPI: 9570193650\nEmail: svsrss@gmail.com\n\nAll donations are eligible for 80G tax exemption.' },
    ],
  },
  {
    title: '🎊 Festivals & Events',
    faqs: [
      { q:'What are the major festivals celebrated here?', a:'Devi-Darshan Mahotsav (Ashwin Navratri — 10 days), Varshikotsav / SVM (February — annual birthday), Ram Navami, Janmashtami, Lakshmi Puja, Saraswati Puja, Akhand Ramayan, Rudrabhishek, Chhat Maha Parv, Mundan ceremonies.' },
    ],
  },
  {
    title: '🏥 Medical & Visitor Facilities',
    faqs: [
      { q:'What facilities are available for visitors?', a:'24-hour charitable dispensary with emergency care, Puja shop and souvenir shop (chunris, cholas, saris, CDs, etc.), CCTV surveillance + security guards, Wheelchair access for physically disabled visitors.' },
    ],
  },
  {
    title: '📞 Contact & Enquiry',
    faqs: [
      { q:'How can I contact Devi Darshan?', a:'Address: Shri Vaishnavi Shiv Ram Seva Sansthan, Near BITT campus, Getlatu, P.O. Neori Vikas, Ranchi-835217\nLandline: 0651-2273094\nMobile: 9470590828, 9470590831\nWhatsApp: 9304337097\nEmail: svsrss@gmail.com' },
    ],
  },
  {
    title: 'ℹ️ Visitor Guidance',
    faqs: [
      { q:"What are the Do's and Don'ts?", a:"Do's: Maintain cleanliness, follow Aarti timings and queue systems, dress modestly, cooperate with staff.\n\nDon'ts: No plastic bags, no photography in restricted areas, no loud conversation near the sanctum, no leather items inside the Mandapam, no cameras inside the main deity chamber." },
    ],
  },
]

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="mb-2">
      <button onClick={() => setOpen(!open)}
        className={`w-full flex items-center justify-between px-5 py-4 rounded-xl text-sm font-semibold text-left transition-all duration-300 border
          ${open ? 'bg-maroon text-white border-maroon rounded-b-none' : 'bg-white border-maroon/15 text-primary hover:border-maroon/35'}`}>
        <span>{q}</span>
        {open ? <Minus size={15} className="flex-shrink-0" /> : <Plus size={15} className="flex-shrink-0" />}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height:0, opacity:0 }} animate={{ height:'auto', opacity:1 }}
            exit={{ height:0, opacity:0 }} transition={{ duration:.3 }}
            className="overflow-hidden">
            <div className="bg-white border border-maroon/12 border-t-0 rounded-b-xl px-5 py-4">
              <p className="text-text-dk/70 text-sm leading-relaxed whitespace-pre-line">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FAQs() {
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="bg-ivory">
      <InnerBanner title="Help & FAQs" crumbs={[{ label:'Help & FAQs' }]} />
      <div className="py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_320px] gap-8">
            <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={{ hidden:{}, show:{ transition:{ staggerChildren:.08 } } }}>
              <motion.div variants={fadeUp} className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,.08)] p-7 md:p-9 mb-4">
                <h2 className="display-font text-maroon text-2xl border-b-2 border-gold/40 pb-3 mb-2">Help &amp; FAQs</h2>
                <p className="text-text-dk/55 text-sm mb-6">Find answers to your most common questions about visiting Devi Darshan Vaishno Dham.</p>
              </motion.div>

              {CATEGORIES.map((cat, i) => (
                <motion.div key={i} variants={fadeUp} className="mb-4">
                  <h3 className="display-font text-maroon text-sm font-semibold mb-2 pl-3 border-l-2 border-gold">{cat.title}</h3>
                  {cat.faqs.map((f, j) => <FaqItem key={j} {...f} />)}
                </motion.div>
              ))}
            </motion.div>
            <Sidebar />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
