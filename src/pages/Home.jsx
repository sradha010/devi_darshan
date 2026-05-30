import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Play, Heart, Eye } from 'lucide-react'
import { SEVAS, STATS, BLOGS, SPONSORS, IMG } from '../data/constants'
import DarshanJourney from '../components/DarshanJourney'
import StarField from '../components/StarField'

/* ─── Reusable fade-in-up variant ─── */
const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65 } },
}
const stagger = { hidden:{}, show:{ transition:{ staggerChildren:.12 } } }

/* ─── Animated counter ─── */
function Counter({ target }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = Math.ceil(target / 80)
    const timer = setInterval(() => {
      start = Math.min(start + step, target)
      setVal(start)
      if (start >= target) clearInterval(timer)
    }, 20)
    return () => clearInterval(timer)
  }, [inView, target])

  return <span ref={ref}>{val.toLocaleString('en-IN')}</span>
}

/* ─── Particle ─── */
function Particle({ style }) {
  return <span className="absolute w-1 h-1 rounded-full bg-gold opacity-0 animate-[particleFloat_8s_ease-in-out_infinite]" style={style} />
}

export default function Home() {
  const particles = Array.from({ length: 22 }, (_, i) => ({
    left:  `${Math.random()*100}%`,
    top:   `${Math.random()*100}%`,
    animationDelay: `${Math.random()*6}s`,
    animationDuration: `${6+Math.random()*7}s`,
  }))

  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-grad-hero">
        <StarField count={140} gold={25} />
        {/* BG image */}
        <div className="absolute inset-0"
             style={{ backgroundImage:`url(${IMG}/Slider/innner_banner.jpg)`,
                      backgroundSize:'cover', backgroundPosition:'center',
                      opacity:.15, filter:'saturate(.5)' }} />
        {/* Glow */}
        <div className="absolute inset-0 pointer-events-none"
             style={{ background:'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(232,197,71,.18) 0%, transparent 70%)' }} />
        {/* Mandala */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(70vw,580px)] h-[min(70vw,580px)] opacity-[.04] animate-spin-slow pointer-events-none">
          <svg viewBox="0 0 400 400" fill="none" stroke="rgba(232,197,71,.6)" strokeWidth="0.7">
            {[190,160,130,100,70,40].map(r => <circle key={r} cx="200" cy="200" r={r}/>)}
            <line x1="200" y1="10" x2="200" y2="390"/>
            <line x1="10" y1="200" x2="390" y2="200"/>
            <line x1="66" y1="66" x2="334" y2="334"/>
            <line x1="334" y1="66" x2="66" y2="334"/>
            <polygon points="200,30 230,100 310,100 248,146 272,218 200,170 128,218 152,146 90,100 170,100" fill="none"/>
          </svg>
        </div>

        {/* Content */}
        <motion.div className="relative z-10 text-center px-4 max-w-4xl mx-auto"
          initial="hidden" animate="show" variants={stagger}>
          <motion.span variants={fadeUp}
            className="block animate-glow text-[clamp(2.5rem,8vw,5.5rem)] text-gold leading-none mb-3 select-none"
            style={{ fontFamily:'Noto Serif Devanagari' }}>ॐ</motion.span>
          <motion.p variants={fadeUp}
            className="divine-font text-[.7rem] md:text-xs tracking-[.35em] text-gold/70 uppercase mb-5">
            श्री वैष्णवी शिव राम सेवा संस्थान &nbsp;·&nbsp; Getlatu, Ranchi
          </motion.p>
          <motion.h1 variants={fadeUp}
            className="hindi text-[clamp(2rem,6vw,4.2rem)] text-white leading-tight mb-4 drop-shadow-lg">
            देवी-दर्शन <span className="text-gold">वैष्णो धाम</span>
          </motion.h1>
          <motion.p variants={fadeUp}
            className="hindi text-[clamp(.95rem,2vw,1.25rem)] text-white/70 mb-10 leading-relaxed">
            माँ वैष्णवी · माँ काली · माँ लक्ष्मी · माँ सरस्वती
          </motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center">
            <Link to="/darshans" className="btn-gold"><Eye size={16}/> दर्शन करें</Link>
            <Link to="/sevas" className="btn-outline-gold"><Heart size={16}/> सेवा करें</Link>
          </motion.div>
        </motion.div>

        {/* Scroll cue */}
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 animate-bounce-y text-gold/50 text-xl">⌄</div>
      </section>

      {/* ═══ PROGRAMMES ═══ */}
      <section className="bg-ivory py-20">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <motion.div className="text-center mb-14" initial="hidden" whileInView="show"
            viewport={{ once:true, margin:'-60px' }} variants={stagger}>
            <motion.span variants={fadeUp} className="section-tag" style={{ color:'var(--tw-colors-maroon)', borderColor:'rgba(139,0,0,.3)', background:'rgba(139,0,0,.05)' }}>
              कार्यक्रम
            </motion.span>
            <motion.h2 variants={fadeUp} className="hindi text-text-dk text-[clamp(1.7rem,3vw,2.5rem)] mt-1">
              मुख्य <span className="text-maroon">कार्यक्रम</span>
            </motion.h2>
          </motion.div>

          {[
            { img:`${IMG}/services/ddm.png`,  title:'सामूहिक सहस्त्राधिक कलश स्थापन', to:'/ddm',
              text:'श्रीवैष्णवी शिव राम सेवा संस्थान के तत्वावधान में विजयादशमी के पावन अवसर पर सामुहिक सहस्त्राधिक (1,111) कलश स्थापना का भव्य आयोजन किया जाता है।', left:true },
            { img:`${IMG}/services/vm.png`,   title:'श्री वैष्णवी महोत्सव (वार्षिकोत्सव)', to:'/svm',
              text:'माता वैष्णवी का वर्षगांठ हर वर्ष फरवरी माह में मनाया जाता है। कलश-यात्रा, माता महाश्रृंगार, छप्पन भोग, कन्या पूजन, जागरण एवं भव्य भंडारा का आयोजन होता है।', left:false },
            { img:`${IMG}/services/tkv.png`,  title:'"तरंग" आध्यात्मिक कला उत्सव', to:'#',
              text:'देवी-दर्शन महोत्सव में "तरंग" कला उत्सव का आयोजन होता है, जिसमें 25 वर्ष तक के प्रतिभागी नृत्य, गायन, योग, नाटक आदि में अपनी प्रस्तुति देते हैं।', left:true },
            { img:`${IMG}/services/svbd.png`, title:'श्री वैष्णवी भाग्यलक्ष्मी ड्रॉ', to:'#',
              text:'श्रद्धालुओं के लिए निःशुल्क लक्की ड्राॅ का आयोजन किया जा रहा है जिसमें विजेताओं को प्रथम, द्वितीय एवं तृतीय पुरस्कार से सम्मानित किया जायेगा।', left:false },
          ].map((prog, i) => (
            <motion.div key={i} initial="hidden" whileInView="show" viewport={{ once:true, margin:'-60px' }}
              variants={fadeUp} className="mb-8">
              <div className={`bg-white rounded-2xl shadow-[0_6px_30px_rgba(0,0,0,.09)] overflow-hidden hover:-translate-y-1.5 hover:shadow-[0_16px_50px_rgba(0,0,0,.15)] transition-all duration-500 flex flex-col
                ${prog.left ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
                <img src={prog.img} alt={prog.title}
                     className="w-full md:w-72 h-48 md:h-auto object-cover border-b-4 md:border-b-0
                                border-gold flex-shrink-0"
                     style={prog.left ? { borderLeft:'4px solid #E8C547' } : { borderRight:'4px solid #E8C547' }} />
                <div className="p-7 md:p-9 flex flex-col justify-center">
                  <span className="inline-block bg-maroon/8 border border-maroon/20 text-maroon text-xs font-bold tracking-wider px-3 py-1 rounded-full mb-3 w-fit">
                    कार्यक्रम
                  </span>
                  <h3 className="hindi text-primary text-xl font-semibold mb-3 leading-snug">{prog.title}</h3>
                  <p className="hindi text-text-dk/65 text-sm leading-loose mb-5">{prog.text}</p>
                  <Link to={prog.to} className="text-maroon font-semibold text-sm inline-flex items-center gap-1.5 hover:gap-3 hover:text-accent transition-all duration-300">
                    Read More <ArrowRight size={14}/>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section className="bg-primary py-20 relative overflow-hidden">
        <div className="absolute right-[-60px] top-1/2 -translate-y-1/2 text-[320px] text-gold/[.03] font-[serif] select-none pointer-events-none leading-none">ॐ</div>
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={stagger}>
              <motion.span variants={fadeUp} className="section-tag">परिचय</motion.span>
              <motion.h2 variants={fadeUp} className="display-font text-white text-[clamp(1.8rem,3vw,2.6rem)] mt-1 mb-5">
                About <span className="text-gold">Us</span>
              </motion.h2>
              <div className="h-px bg-gradient-to-r from-gold/60 via-gold/30 to-transparent mb-6" />
              <motion.p variants={fadeUp} className="hindi text-white/75 leading-[2] text-[.95rem] mb-4">
                श्री वैष्णवी शिवराम सेवा संस्थान की स्थापना का उद्देश्य <strong className="text-gold">''सर्वभूतहितेरता''</strong> (सबों के हित की रक्षा) को ध्यान में रखकर किया गया है। इस संस्थान के द्वारा विभिन्न प्रकार के सामाजिक कार्यक्रमों का आयोजन होता है।
              </motion.p>
              <motion.p variants={fadeUp} className="hindi text-white/70 leading-[2] text-[.95rem] mb-7">
                माँ वैष्णवी के आशीर्वाद से संस्थान की स्थापना, परिकल्पना से प्रारम्भ होकर चरितार्थ की ओर निकल पड़ी है। गेतलातु-राँची का ''श्रीवैष्णवी शिवराम सेवा संस्थान'' - श्रीवैष्णवी धाम बन गया।
              </motion.p>
              <motion.div variants={fadeUp}>
                <Link to="/about" className="btn-gold">More About Us <ArrowRight size={15}/></Link>
              </motion.div>
            </motion.div>
            <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={stagger}
              className="grid grid-cols-2 gap-3">
              {[
                { icon:'👁', label:'दर्शन', to:'/darshans' },
                { icon:'🙏', label:'सेवा', to:'/sevas' },
                { icon:'🛏', label:'ठहरने की व्यवस्था', to:'/accommodations' },
                { icon:'📸', label:'गैलरी', to:'/gallery' },
              ].map((s,i) => (
                <motion.div key={i} variants={fadeUp}>
                  <Link to={s.to}
                    className="bg-white/5 border border-gold/15 rounded-xl p-5 flex flex-col items-center text-center gap-2 hover:bg-gold/8 hover:border-gold/35 hover:-translate-y-1 transition-all duration-300 block">
                    <span className="text-3xl">{s.icon}</span>
                    <span className="hindi text-white/85 text-sm">{s.label}</span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ SEVA CARDS ═══ */}
      <section className="bg-sacred py-20 relative">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background:'radial-gradient(ellipse 60% 40% at 50% 0%, rgba(232,197,71,.06) 0%, transparent 70%)' }} />
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <motion.div className="text-center mb-12" initial="hidden" whileInView="show"
            viewport={{ once:true }} variants={stagger}>
            <motion.span variants={fadeUp} className="section-tag">सहयोग</motion.span>
            <motion.h2 variants={fadeUp} className="hindi text-[clamp(1.6rem,3vw,2.4rem)] mt-1">
              संकल्प राशि के लिए <span className="text-gold">सहयोग करें</span>
            </motion.h2>
          </motion.div>
          <motion.div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4"
            initial="hidden" whileInView="show" viewport={{ once:true, margin:'-60px' }} variants={stagger}>
            {SEVAS.map((s, i) => (
              <motion.div key={i} variants={fadeUp}
                className="bg-white/4 border border-gold/12 rounded-xl overflow-hidden text-center group hover:border-gold/40 hover:bg-gold/5 hover:-translate-y-1.5 hover:shadow-[0_12px_40px_rgba(232,197,71,.12)] transition-all duration-500">
                <div className="overflow-hidden h-36">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-3.5">
                  <h3 className="hindi text-gold text-xs font-medium leading-snug mb-3">{s.title}</h3>
                  <Link to="/sevas" className="text-gold/70 text-xs font-semibold inline-flex items-center gap-1 hover:text-accent hover:gap-2 transition-all duration-200">
                    Read More <ArrowRight size={11}/>
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ YOUTUBE ═══ */}
      <section className="bg-primary-mid py-20">
        <div className="max-w-4xl mx-auto px-4 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={stagger}>
            <motion.span variants={fadeUp} className="section-tag">Live</motion.span>
            <motion.h2 variants={fadeUp} className="display-font text-[clamp(1.8rem,3vw,2.6rem)] mt-1 mb-8">
              Social Media <span className="text-gold">Handle</span>
            </motion.h2>
            <motion.div variants={fadeUp} className="relative pb-[56.25%] h-0 rounded-2xl overflow-hidden shadow-card border border-gold/15">
              <iframe className="absolute inset-0 w-full h-full"
                src="https://www.youtube.com/embed/8gitvJeE44U"
                title="Devi Darshan" allow="autoplay; encrypted-media" allowFullScreen loading="lazy" />
            </motion.div>
            <motion.div variants={fadeUp} className="mt-5">
              <a href="https://www.facebook.com/DeviDarshanRanchi" target="_blank" rel="noopener noreferrer"
                 className="inline-flex items-center gap-2 bg-red-600 text-white px-5 py-2.5 rounded-full font-bold text-sm animate-live">
                <span className="w-2 h-2 bg-white rounded-full" /> Go Live on Facebook
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ DONATION ═══ */}
      <section className="bg-sacred py-20">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={fadeUp}>
              <img src={`${IMG}/facilites/facilites_laptop_img.jpg`} alt="Payment"
                   className="w-full rounded-xl shadow-card border border-gold/10" />
            </motion.div>
            <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={stagger}>
              <motion.span variants={fadeUp} className="section-tag">दान</motion.span>
              <motion.h2 variants={fadeUp} className="display-font text-2xl md:text-3xl text-gold mt-1 mb-3">
                How &amp; Where to Donate?
              </motion.h2>
              <motion.p variants={fadeUp} className="text-white/65 text-sm leading-loose mb-5">
                Your generous contribution supports our seva programs, free meals, medical camps, and the maintenance of this divine shrine.
              </motion.p>
              <motion.div variants={fadeUp}
                className="bg-white/4 border border-gold/20 rounded-xl p-5 space-y-2.5 mb-5">
                {[
                  ['Account Name','SHRI VAISHNAVI SHIV RAM SEWA SANSTHAN'],
                  ['Bank','STATE BANK OF INDIA'],
                  ['Account No','00000065132431387'],
                  ['IFS Code','SBIN0031675'],
                  ['Branch','Ranchi, Jharkhand'],
                ].map(([k,v],i) => (
                  <div key={i} className="flex gap-3 pb-2.5 border-b border-white/6 last:border-0 last:pb-0">
                    <span className="text-white/45 text-xs min-w-[130px] flex-shrink-0">{k}</span>
                    <span className="text-gold text-xs font-semibold break-all">{v}</span>
                  </div>
                ))}
              </motion.div>
              <motion.div variants={fadeUp} className="flex items-center gap-5 flex-wrap">
                <a href={`${IMG}/services/QR_Code_SVSRSS_Payment.jpg`} target="_blank" rel="noopener noreferrer"
                   title="Click to enlarge QR code">
                  <img src={`${IMG}/services/QR_Code_SVSRSS_Payment.jpg`} alt="UPI QR Code"
                       className="w-40 border-2 border-gold/30 rounded-lg p-1.5 bg-white hover:scale-105 transition-transform duration-300 cursor-zoom-in" />
                </a>
                <div>
                  <p className="text-white/50 text-xs mb-3">Scan QR to pay via UPI</p>
                  <Link to="/sevas#bank_details" className="btn-gold">
                    Donate Now <Heart size={14}/>
                  </Link>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ EVENT BANNER (imported) ═══ */}
      {/* Inline here for simplicity */}
      <section className="relative py-20 overflow-hidden text-center"
        style={{ background:'linear-gradient(135deg,#08142D 0%,#1a0f00 50%,#0d1f3c 100%)' }}>
        <div className="absolute inset-0 pointer-events-none"
          style={{ background:'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(232,197,71,.12) 0%, transparent 70%)' }} />
        <div className="relative z-10 max-w-3xl mx-auto px-4">
          <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={stagger}>
            <motion.div variants={fadeUp} className="flex items-center justify-center gap-2 mb-3 text-xs">
              <span className="text-accent">✦</span>
              <span className="divine-font tracking-[.3em] text-gold uppercase">Up Coming Event</span>
              <span className="text-accent">✦</span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="hindi text-3xl md:text-4xl text-gold mb-5"
              style={{ textShadow:'0 0 30px rgba(232,197,71,.35)' }}>
              देवी दर्शन महोत्सव 2025
            </motion.h2>
            <motion.div variants={fadeUp} className="inline-flex items-center gap-4 bg-gold/8 border border-gold/25 px-6 py-3 rounded-full mb-6">
              <div className="text-center"><span className="display-font text-2xl font-bold text-gold block">22</span><span className="text-white/55 text-xs uppercase tracking-wider">September</span></div>
              <span className="text-gold/40 text-xl">→</span>
              <div className="text-center"><span className="display-font text-2xl font-bold text-gold block">02</span><span className="text-white/55 text-xs uppercase tracking-wider">October 2025</span></div>
            </motion.div>
            <motion.p variants={fadeUp} className="hindi text-white/70 text-sm leading-loose mb-6 max-w-2xl mx-auto">
              राँची नगर गेतलातु स्थित "देवी-दर्शन वैष्णो धाम" में शारदीय नवरात्र में 10-दिवसीय देवी-दर्शन महोत्सव का आयोजन किया जा रहा है। आप सभी से प्रेमाग्रह है कि इसमें सम्मिलित होकर पुण्य का लाभ प्राप्त करें।
            </motion.p>
            <motion.div variants={fadeUp}>
              <a href="https://docs.google.com/forms/d/e/1FAIpQLSfR715jQlc_turVo9uHztw40wQs87QqeQFwbr2KEWP8rHAjcg/viewform" target="_blank" rel="noopener noreferrer" className="btn-gold inline-flex">
                Register Now <ArrowRight size={15}/>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ═══ BLOG ═══ */}
      <section className="bg-muted-bg py-20">
        <div className="max-w-6xl mx-auto px-4 lg:px-8">
          <motion.div className="text-center mb-12" initial="hidden" whileInView="show" viewport={{ once:true }} variants={stagger}>
            <motion.span variants={fadeUp} className="section-tag" style={{ color:'#8B0000', borderColor:'rgba(139,0,0,.3)', background:'rgba(139,0,0,.05)' }}>Blog</motion.span>
            <motion.h2 variants={fadeUp} className="display-font text-text-dk text-[clamp(1.8rem,3vw,2.5rem)] mt-1">
              Latest <span className="text-maroon">Blog</span>
            </motion.h2>
          </motion.div>
          <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" initial="hidden" whileInView="show"
            viewport={{ once:true, margin:'-60px' }} variants={stagger}>
            {BLOGS.map((b, i) => (
              <motion.div key={i} variants={fadeUp}
                className="bg-white rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,.08)] hover:-translate-y-1.5 hover:shadow-[0_14px_40px_rgba(0,0,0,.14)] transition-all duration-500">
                <div className="overflow-hidden h-44">
                  <img src={b.img} alt={b.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className="text-maroon text-xs font-bold mb-2">{b.tag}</div>
                  <h3 className="hindi text-primary text-sm font-semibold mb-2 leading-snug line-clamp-2">{b.title}</h3>
                  <p className="hindi text-text-dk/55 text-xs leading-relaxed line-clamp-3">{b.excerpt}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ STATS ═══ */}
      <section className="py-16 relative overflow-hidden" style={{ background:'linear-gradient(135deg,#8B0000 0%,#6b0000 50%,#8B0000 100%)' }}>
        <div className="max-w-5xl mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((s, i) => (
              <motion.div key={i} className="text-center"
                initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}
                viewport={{ once:true }} transition={{ delay:i*.1, duration:.5 }}>
                <div className="display-font text-[clamp(2.2rem,5vw,3.5rem)] font-bold text-gold leading-none mb-2"
                     style={{ textShadow:'0 0 30px rgba(232,197,71,.35)' }}>
                  <Counter target={s.num} />
                </div>
                <div className="text-white/75 text-xs tracking-widest uppercase">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DARSHAN JOURNEY ═══ */}
      <DarshanJourney />

      {/* ═══ STEPS ═══ */}
      <section className="bg-primary py-20">
        <div className="max-w-5xl mx-auto px-4 lg:px-8">
          <motion.div className="text-center mb-12" initial="hidden" whileInView="show" viewport={{ once:true }} variants={stagger}>
            <motion.span variants={fadeUp} className="section-tag">Process</motion.span>
            <motion.h2 variants={fadeUp} className="display-font text-[clamp(1.8rem,3vw,2.5rem)] mt-1">
              Steps for <span className="text-gold">Processing</span>
            </motion.h2>
          </motion.div>
          <motion.div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5" initial="hidden" whileInView="show"
            viewport={{ once:true }} variants={stagger}>
            {[
              { n:'01', icon:'👤', title:'Register / Login', desc:'Create your devotee account or login to access all seva options online.' },
              { n:'02', icon:'📋', title:'Choose Your Seva', desc:'Browse daily, weekly, monthly or annual seva sponsorship options.' },
              { n:'03', icon:'📅', title:'Select Date & Sankalp', desc:'Pick your preferred date and provide your sankalp (puja intent).' },
              { n:'04', icon:'💳', title:'Make Payment', desc:'Pay securely via UPI, net banking, or bank transfer. 80G receipt provided.' },
            ].map((s, i) => (
              <motion.div key={i} variants={fadeUp}
                className="text-center p-7 bg-white/3 border border-gold/12 rounded-xl hover:bg-gold/5 hover:border-gold/30 hover:-translate-y-1 transition-all duration-300">
                <div className="text-3xl mb-3">{s.icon}</div>
                <div className="display-font text-gold/40 text-xs font-bold tracking-widest mb-2">{s.n}</div>
                <h3 className="text-white font-semibold text-sm mb-2">{s.title}</h3>
                <p className="text-white/50 text-xs leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══ SPONSORS ═══ */}
      <section className="bg-ivory py-16">
        <div className="max-w-5xl mx-auto px-4 lg:px-8">
          <motion.div className="text-center mb-10" initial="hidden" whileInView="show" viewport={{ once:true }} variants={stagger}>
            <motion.span variants={fadeUp} className="section-tag" style={{ color:'#8B0000', borderColor:'rgba(139,0,0,.3)', background:'rgba(139,0,0,.05)' }}>Partners</motion.span>
            <motion.h2 variants={fadeUp} className="display-font text-text-dk text-[clamp(1.8rem,3vw,2.5rem)] mt-1">
              Organizers &amp; <span className="text-maroon">Sponsors</span>
            </motion.h2>
          </motion.div>
          <motion.div className="flex flex-wrap justify-center gap-5" initial="hidden" whileInView="show"
            viewport={{ once:true }} variants={stagger}>
            {SPONSORS.map((s, i) => (
              <motion.a key={i} href="#" variants={fadeUp}
                className="bg-white border border-black/7 rounded-xl p-4 flex items-center justify-center w-28 h-18 shadow-sm hover:border-gold hover:shadow-[0_4px_20px_rgba(232,197,71,.15)] hover:-translate-y-1 transition-all duration-300">
                <img src={s.img} alt={s.alt} className="max-h-10 max-w-full object-contain grayscale hover:grayscale-0 transition-all" />
              </motion.a>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
