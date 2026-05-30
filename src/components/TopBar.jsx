import { Facebook, Youtube, Twitter, Instagram, Radio } from 'lucide-react'

const ICON = { facebook: Facebook, youtube: Youtube, twitter: Twitter, instagram: Instagram }

export default function TopBar() {
  return (
    <div className="hidden md:flex items-center justify-between bg-sacred border-b border-gold/15 px-4 lg:px-8 h-10 text-xs">
      {/* Socials */}
      <div className="flex items-center gap-4">
        {[
          { Icon: Facebook, url: 'https://www.facebook.com/DeviDarshanRanchi/' },
          { Icon: Youtube,  url: 'https://www.youtube.com/@devi-darshan' },
          { Icon: Twitter,  url: 'https://twitter.com/DeviDarshan2' },
          { Icon: Instagram,url: 'https://www.instagram.com/devidarshanranchi/' },
        ].map(({ Icon, url }, i) => (
          <a key={i} href={url} target="_blank" rel="noopener noreferrer"
             className="text-white/55 hover:text-gold transition-colors duration-300">
            <Icon size={14} />
          </a>
        ))}
      </div>
      {/* Actions */}
      <div className="flex items-center gap-3">
        <a href="https://bit.ly/DDM20_Reg" target="_blank" rel="noopener noreferrer"
           className="border border-gold/40 text-gold px-3 py-1 rounded font-semibold tracking-wider hover:bg-gold hover:text-primary transition-all duration-300">
          Kalash Booking
        </a>
      </div>
    </div>
  )
}
