import { Phone, Mail, ArrowRight } from 'lucide-react'
import { SIDEBAR_NEWS, TESTIMONIALS, IMG } from '../data/constants'

function Widget({ title, children }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,.08)]">
      <div className="bg-gradient-to-r from-maroon to-maroon-lt px-5 py-3.5 text-white hindi font-semibold text-base">
        {title}
      </div>
      <div className="p-5">{children}</div>
    </div>
  )
}

export default function Sidebar() {
  return (
    <aside className="flex flex-col gap-6">
      {/* Donate */}
      <Widget title="Support Our Mission">
        <p className="text-sm text-text-dk/70 mb-3 leading-relaxed">
          Help us continue our divine seva and charitable activities for the benefit of all.
        </p>
        <a href="/sevas#bank_details"
          className="flex items-center justify-center gap-2 w-full bg-grad-gold text-primary font-bold py-3 rounded-full text-sm shadow-gold hover:shadow-gold-lg hover:-translate-y-0.5 transition-all duration-300">
          Donate Now ♥
        </a>
      </Widget>

      {/* Upcoming Event */}
      <Widget title="Upcoming Event">
        <span className="inline-block bg-maroon/8 border border-maroon/20 text-maroon text-xs font-bold px-3 py-1 rounded mb-2.5">
          22 Sep – 02 Oct 2025
        </span>
        <h4 className="hindi text-maroon font-semibold text-base mb-2 leading-snug">देवी दर्शन महोत्सव 2025</h4>
        <p className="hindi text-xs text-text-dk/65 leading-relaxed mb-3">
          राँची नगर गेतलातु स्थित "देवी-दर्शन वैष्णो धाम" में 10-दिवसीय महोत्सव का आयोजन किया जा रहा है।
        </p>
        <div className="text-xs text-text-dk/70 mb-3 space-y-1">
          <div className="flex items-center gap-1.5"><Phone size={11} className="text-maroon" /><a href="tel:9470590828" className="hover:text-maroon transition-colors">+91 9470590828, 9470590831</a></div>
          <div className="flex items-center gap-1.5"><Mail size={11} className="text-maroon" /><a href="mailto:svsrss@gmail.com" className="hover:text-maroon transition-colors">svsrss@gmail.com</a></div>
        </div>
        <a href="https://forms.gle/K4kLq6jHn2e79tra8" target="_blank" rel="noopener noreferrer"
           className="flex items-center justify-center gap-1.5 w-full bg-gradient-to-r from-maroon to-maroon-lt text-white font-semibold py-2.5 rounded-lg text-xs hover:-translate-y-0.5 transition-all duration-300">
          Register Now <ArrowRight size={12} />
        </a>
      </Widget>

      {/* Testimonials */}
      <Widget title="Testimonials">
        <div className="space-y-4">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className={`${i < TESTIMONIALS.length-1 ? 'pb-4 border-b border-black/7' : ''}`}>
              <div className="flex items-center gap-2.5 mb-2">
                <img src={t.img} alt={t.name}
                     className="w-10 h-10 rounded-full object-cover flex-shrink-0 ring-2 ring-maroon/20" />
                <span className="text-xs font-bold text-maroon">{t.name}, <span className="font-normal text-text-dk/60">{t.city}</span></span>
              </div>
              <p className="hindi text-xs text-text-dk/65 leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>
      </Widget>

      {/* Recent News */}
      <Widget title="Recent News">
        <div className="space-y-3">
          {SIDEBAR_NEWS.map((n, i) => (
            <div key={i} className={`flex gap-3 ${i < SIDEBAR_NEWS.length-1 ? 'pb-3 border-b border-black/7' : ''}`}>
              <img src={n.img} alt="" className="w-14 h-11 object-cover rounded-md flex-shrink-0" />
              <div>
                <p className="hindi text-xs text-text-dk leading-snug line-clamp-2 hover:text-maroon transition-colors cursor-pointer">{n.title}</p>
                <span className="text-text-dk/45 text-xs mt-1 block">{n.date}</span>
              </div>
            </div>
          ))}
        </div>
      </Widget>
    </aside>
  )
}
