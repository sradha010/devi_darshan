import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Facebook, Youtube, Twitter, Instagram, ArrowRight } from 'lucide-react'
import { FOOTER_LINKS, SIDEBAR_NEWS, IMG } from '../data/constants'

export default function Footer() {
  return (
    <footer className="bg-[#060c1a] border-t border-gold/10 relative overflow-hidden">
      {/* Gold top line */}
      <div className="h-0.5 bg-grad-gold" />

      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/6">

          {/* Col 1 */}
          <div>
            <Link to="/"><img src={`${IMG}/Logo_Devi-Darshan-Vaishno-Dham.png`} alt="Logo" className="h-12 mb-5" /></Link>
            <p className="text-white/50 text-sm leading-loose mb-4">
              Shri Vaishnavi Shiv Ram Seva Sansthan, a unit of Vaishnavi Vandana Charitable Trust (VVCT), welcomes you to the Holy Shrine of Devi-Darshan Vaishno Dham, Getlatu, Ranchi.
            </p>
            <Link to="/about" className="text-gold text-xs font-semibold inline-flex items-center gap-1.5 hover:gap-3 transition-all duration-300">
              Read More <ArrowRight size={12} />
            </Link>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="display-font text-gold text-sm tracking-widest uppercase mb-5 pb-2.5 border-b-2 border-gold/20 relative">
              Our Services
              <span className="absolute bottom-0 left-0 w-9 h-0.5 bg-grad-gold" />
            </h4>
            <nav className="flex flex-col gap-2">
              {FOOTER_LINKS.map((l, i) => (
                <Link key={i} to={l.to}
                  className="text-white/55 text-sm flex items-center gap-2 hover:text-gold hover:pl-1 transition-all duration-200">
                  <span className="text-gold">›</span> {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="display-font text-gold text-sm tracking-widest uppercase mb-5 pb-2.5 border-b-2 border-gold/20 relative">
              Recent News
              <span className="absolute bottom-0 left-0 w-9 h-0.5 bg-grad-gold" />
            </h4>
            <div className="flex flex-col gap-3.5">
              {SIDEBAR_NEWS.slice(0,4).map((n, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <img src={n.img} alt="" className="w-14 h-11 object-cover rounded-md flex-shrink-0" />
                  <div>
                    <p className="hindi text-white/70 text-xs leading-snug line-clamp-2 hover:text-gold transition-colors cursor-pointer">{n.title}</p>
                    <span className="text-white/35 text-xs mt-1 block">{n.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="display-font text-gold text-sm tracking-widest uppercase mb-5 pb-2.5 border-b-2 border-gold/20 relative">
              Get In Touch
              <span className="absolute bottom-0 left-0 w-9 h-0.5 bg-grad-gold" />
            </h4>
            <div className="flex flex-col gap-3.5">
              <div className="flex gap-3 text-white/55 text-xs leading-relaxed">
                <MapPin size={14} className="text-gold mt-0.5 flex-shrink-0" />
                <span>Shri Vaishnavi Shiv Ram Seva Sansthan, Near BITT campus, Getlatu, P.O. Neori Vikas, Ranchi-835217</span>
              </div>
              <div className="flex gap-3 items-center text-white/55 text-xs">
                <Phone size={14} className="text-gold flex-shrink-0" />
                <a href="tel:06512273094" className="hover:text-gold transition-colors">0651-2273094</a>
              </div>
              <div className="flex gap-3 items-center text-white/55 text-xs">
                <Mail size={14} className="text-gold flex-shrink-0" />
                <a href="mailto:svsrss@gmail.com" className="hover:text-gold transition-colors">svsrss@gmail.com</a>
              </div>
            </div>
            <div className="flex gap-2.5 mt-5">
              {[
                { Icon: Facebook,  url: 'https://www.facebook.com/DeviDarshanRanchi/' },
                { Icon: Twitter,   url: 'https://twitter.com/DeviDarshan2' },
                { Icon: Youtube,   url: 'https://www.youtube.com/@devi-darshan' },
                { Icon: Instagram, url: 'https://www.instagram.com/devidarshanranchi/' },
              ].map(({ Icon, url }, i) => (
                <a key={i} href={url} target="_blank" rel="noopener noreferrer"
                   className="w-9 h-9 border border-white/15 rounded-lg flex items-center justify-center text-white/55 hover:border-gold hover:text-gold hover:bg-gold/8 hover:-translate-y-0.5 transition-all duration-300">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-5 text-center text-white/30 text-xs">
          © 2025{' '}
          <a href="https://devidarshan.co/" className="text-gold hover:text-accent transition-colors">
            Devi-Darshan Vaishno Dham
          </a>
          , All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
