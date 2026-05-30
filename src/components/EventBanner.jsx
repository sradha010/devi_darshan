import { Phone, Mail, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

export default function EventBanner() {
  return (
    <section className="relative py-20 overflow-hidden text-center"
      style={{ background: 'linear-gradient(135deg,#08142D 0%,#1a0f00 50%,#0d1f3c 100%)' }}>
      {/* Glow */}
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(232,197,71,.12) 0%, transparent 70%)' }} />

      <div className="relative z-10 max-w-3xl mx-auto px-4">
        <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:0.6 }}>

          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="text-accent text-xs">✦</span>
            <span className="divine-font text-xs tracking-[.3em] text-gold uppercase">Up Coming Event</span>
            <span className="text-accent text-xs">✦</span>
          </div>

          <h2 className="hindi text-3xl md:text-4xl text-gold mb-5"
              style={{ textShadow:'0 0 30px rgba(232,197,71,.35)' }}>
            देवी दर्शन महोत्सव 2025
          </h2>

          {/* Dates */}
          <div className="inline-flex items-center gap-4 bg-gold/8 border border-gold/25 px-6 py-3 rounded-full mb-6">
            <div className="text-center">
              <span className="display-font text-2xl font-bold text-gold block leading-none">22</span>
              <span className="text-white/55 text-xs uppercase tracking-wider">September</span>
            </div>
            <span className="text-gold/40 text-xl">→</span>
            <div className="text-center">
              <span className="display-font text-2xl font-bold text-gold block leading-none">02</span>
              <span className="text-white/55 text-xs uppercase tracking-wider">October 2025</span>
            </div>
          </div>

          <p className="hindi text-white/70 text-base leading-loose mb-6 max-w-2xl mx-auto">
            राँची नगर गेतलातु स्थित "देवी-दर्शन वैष्णो धाम" में शारदीय नवरात्र विक्रमी श्रीसंवत्-2082 में 10-दिवसीय देवी-दर्शन महोत्सव का आयोजन किया जा रहा है। आप सभी धर्मानुरागी सज्जनों से प्रेमाग्रह है कि इस महोत्सव में सम्मिलित होकर पुण्य का लाभ प्राप्त करें।
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-7 text-sm">
            <a href="tel:9470590828" className="flex items-center gap-1.5 text-gold hover:text-accent transition-colors">
              <Phone size={14} /> +91 9470590828, 9470590831
            </a>
            <span className="text-white/30 hidden sm:block">|</span>
            <a href="mailto:svsrss@gmail.com" className="flex items-center gap-1.5 text-gold hover:text-accent transition-colors">
              <Mail size={14} /> svsrss@gmail.com
            </a>
          </div>

          <a href="https://forms.gle/K4kLq6jHn2e79tra8" target="_blank" rel="noopener noreferrer"
             className="btn-gold inline-flex">
            Register Now <ArrowRight size={15} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
