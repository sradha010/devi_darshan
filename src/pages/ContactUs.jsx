import { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import InnerBanner from '../components/InnerBanner'
import Sidebar from '../components/Sidebar'

const fadeUp = { hidden:{ opacity:0, y:24 }, show:{ opacity:1, y:0, transition:{ duration:.55 } } }

const CARDS = [
  { Icon:Phone, title:'Call Us', lines:['0(651) 227-3094', '9570590828'], links:['tel:06512273094', 'tel:9570590828'] },
  { Icon:MapPin, title:'Visit Us', lines:['Getlatu, Ranchi-835217', 'Jharkhand, India'], links:[] },
  { Icon:Mail, title:'Mail Us', lines:['svsrss@gmail.com'], links:['mailto:svsrss@gmail.com'] },
  { Icon:MessageCircle, title:'Live Chat', lines:['Chat with Us 24/7'], links:[] },
]

export default function ContactUs() {
  const [status, setStatus] = useState(null)
  const [form, setForm] = useState({ name:'', email:'', phone:'', subject:'', message:'' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('loading')
    setTimeout(() => {
      setStatus('success')
      setForm({ name:'', email:'', phone:'', subject:'', message:'' })
      setTimeout(() => setStatus(null), 3500)
    }, 1200)
  }

  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="bg-ivory">
      <InnerBanner title="Contact Us" crumbs={[{ label:'Contact Us' }]} />

      <div className="py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_320px] gap-8">
            <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={{ hidden:{}, show:{ transition:{ staggerChildren:.1 } } }}>

              {/* Info Cards */}
              <motion.div variants={fadeUp} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {CARDS.map((c, i) => (
                  <div key={i}
                    className="bg-white rounded-xl p-6 text-center shadow-[0_4px_20px_rgba(0,0,0,.08)] border-t-3 border-transparent hover:border-maroon hover:-translate-y-1.5 hover:shadow-[0_14px_40px_rgba(0,0,0,.12)] transition-all duration-300">
                    <div className="w-12 h-12 bg-maroon/8 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-maroon transition-colors">
                      <c.Icon size={20} className="text-maroon" />
                    </div>
                    <h4 className="display-font text-primary text-sm font-semibold mb-2">{c.title}</h4>
                    {c.lines.map((l, j) => (
                      c.links[j]
                        ? <a key={j} href={c.links[j]} className="block text-xs text-text-dk/60 hover:text-maroon transition-colors leading-relaxed">{l}</a>
                        : <p key={j} className="text-xs text-text-dk/60 leading-relaxed">{l}</p>
                    ))}
                  </div>
                ))}
              </motion.div>

              {/* Form */}
              <motion.div variants={fadeUp} className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,.08)] p-7 md:p-9 mb-7">
                <h2 className="display-font text-primary text-2xl border-b-2 border-gold/40 pb-3 mb-7">Leave a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    {[
                      { name:'name', label:'Your Name *', type:'text', placeholder:'Full Name', required:true },
                      { name:'email', label:'Email Address *', type:'email', placeholder:'your@email.com', required:true },
                    ].map(f => (
                      <div key={f.name}>
                        <label className="block text-text-dk/55 text-xs font-medium mb-1.5">{f.label}</label>
                        <input type={f.type} placeholder={f.placeholder} required={f.required}
                          value={form[f.name]} onChange={e => setForm(p => ({ ...p, [f.name]:e.target.value }))}
                          className="w-full bg-muted-bg border border-black/10 rounded-lg py-3 px-4 text-text-dk text-sm placeholder-text-dk/35 focus:outline-none focus:border-maroon focus:bg-white transition-all" />
                      </div>
                    ))}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    {[
                      { name:'phone', label:'Phone Number', type:'tel', placeholder:'+91 XXXXX XXXXX', required:false },
                      { name:'subject', label:'Subject', type:'text', placeholder:'Subject of your message', required:false },
                    ].map(f => (
                      <div key={f.name}>
                        <label className="block text-text-dk/55 text-xs font-medium mb-1.5">{f.label}</label>
                        <input type={f.type} placeholder={f.placeholder}
                          value={form[f.name]} onChange={e => setForm(p => ({ ...p, [f.name]:e.target.value }))}
                          className="w-full bg-muted-bg border border-black/10 rounded-lg py-3 px-4 text-text-dk text-sm placeholder-text-dk/35 focus:outline-none focus:border-maroon focus:bg-white transition-all" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block text-text-dk/55 text-xs font-medium mb-1.5">Your Message *</label>
                    <textarea rows={5} placeholder="Write your message here..." required
                      value={form.message} onChange={e => setForm(p => ({ ...p, message:e.target.value }))}
                      className="w-full bg-muted-bg border border-black/10 rounded-lg py-3 px-4 text-text-dk text-sm placeholder-text-dk/35 focus:outline-none focus:border-maroon focus:bg-white transition-all resize-y" />
                  </div>
                  <button type="submit" disabled={status === 'loading'}
                    className={`w-full flex items-center justify-center gap-2.5 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300
                      ${status === 'success'
                        ? 'bg-green-600 text-white cursor-default'
                        : 'bg-gradient-to-r from-maroon to-maroon-lt text-white hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(139,0,0,.5)]'}`}>
                    {status === 'loading' ? <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Sending...</>
                     : status === 'success' ? '✓ Message Sent Successfully!'
                     : <><Send size={16} /> Send Message</>}
                  </button>
                </form>
              </motion.div>

              {/* Map */}
              <motion.div variants={fadeUp} className="rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,.12)] h-80">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14642.4!2d85.294!3d23.345!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDIwJzQyLjAiTiA4NcKwMTcnMzguNCJF!5e0!3m2!1sen!2sin!4v1620000000000"
                  width="100%" height="100%" style={{ border:0 }} allowFullScreen loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade" title="Devi Darshan Location" />
              </motion.div>
            </motion.div>

            <Sidebar />
          </div>
        </div>
      </div>
    </motion.div>
  )
}
