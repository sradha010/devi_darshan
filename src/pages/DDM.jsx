import { motion } from 'framer-motion'
import { Play, ArrowRight } from 'lucide-react'
import InnerBanner from '../components/InnerBanner'
import Sidebar from '../components/Sidebar'
import { IMG } from '../data/constants'

const fadeUp = { hidden:{ opacity:0, y:24 }, show:{ opacity:1, y:0, transition:{ duration:.55 } } }

const PROGS = [
  { img:`inner%20service/sks.jpg`, title:'सहस्त्रधिक कलश स्थापन' },
  { img:`inner%20service/mkm.jpg`, title:'माता का महाशृंगार' },
  { img:`inner%20service/cb.jpg`,  title:'छप्पन भोग' },
  { img:`inner%20service/sma.jpg`, title:'सामूहिक महाआरती (1111 दीपों से)' },
  { img:`inner%20service/tku.jpg`, title:'तरंग (आध्यात्मिक कला उत्सव)' },
  { img:`inner%20service/bb.jpg`,  title:'भव्य भंडारा' },
]

export default function DDM() {
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="bg-ivory">
      <InnerBanner title="देवी-दर्शन महोत्सव" crumbs={[{ label:'DDM' }]} />

      <div className="py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_320px] gap-8">
            <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={{ hidden:{}, show:{ transition:{ staggerChildren:.1 } } }}>
              <motion.div variants={fadeUp} className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,.08)] p-7 md:p-9 mb-7">
                <h2 className="display-font text-maroon text-2xl border-b-2 border-gold/40 pb-3 mb-6">सामूहिक सहस्त्राधिक कलश स्थापन</h2>
                <img src={`${IMG}/services/inner%20service/ddm.png`} alt="DDM" className="w-full max-h-80 object-cover rounded-xl mb-6" />
                <p className="hindi text-text-dk/70 text-sm leading-[1.95] mb-4">
                  श्रीवैष्णवी शिव राम सेवा संस्थान के तत्वावधान में देवी-दर्शन महायज्ञ महोत्सव समिति द्वारा विजयादशमी के पावन अवसर पर जन कल्याण हेतु सामुहिक सहस्त्राधिक (1,111) कलश स्थापना का भव्य आयोजन किया जाता है।
                </p>
                <p className="hindi text-text-dk/70 text-sm leading-[1.95] mb-4">
                  इसका निर्माण श्रद्धालुओं की सुविधा एवं कलश के सम्पूर्ण दर्शन/पूजन को ध्यान में रखकर किया जाता है। यह मण्डपम् स्वच्छता एवं सुविधा की दृष्टि से तीन अलग-अलग भागों में निर्मित है। जहाँ प्रथम भाग — सहस्त्र कलश स्थापना हेतु, द्वितीय भाग — आचार्य/पुरोहितगण हेतु तथा तृतीय भाग — संकल्पकर्ताओं के सामूहिक पूजन हेतु।
                </p>
                <p className="hindi text-text-dk/70 text-sm leading-[1.95] mb-5">
                  जिसके अन्तर्गत सविस्तार सामुहिक कलश स्थापना दुर्गा सप्तशती नित्य पाठ, नवाह पाठ, प्रातः संध्या महाआरती, सामुहिक हवन, कुंवारी कन्या पुजन, भव्य भंडारा, जागरण एवं नृत्य नाटिका का आयोजन किया जाता है।
                </p>
                <div className="bg-maroon/5 border border-maroon/15 rounded-xl px-4 py-3 inline-flex items-center gap-2">
                  <span className="hindi text-maroon text-xs font-semibold">देवी-दर्शन महोत्सव &gt; सामूहिक सहस्त्राधिक कलश स्थापन</span>
                </div>
              </motion.div>

              {/* Video */}
              <motion.div variants={fadeUp} className="bg-primary-mid rounded-2xl p-7 mb-7">
                <h3 className="display-font text-gold text-xl mb-5 text-center">Video</h3>
                <div className="relative max-w-2xl mx-auto cursor-pointer rounded-xl overflow-hidden group h-64 bg-gradient-to-br from-primary to-[#1a0f00] flex items-center justify-center"
                  onClick={() => window.open('https://devidarshan.co/assets/images/video/sample_video.mp4','_blank')}>
                  <span className="text-gold/20 text-8xl font-[serif]">ॐ</span>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-grad-gold flex items-center justify-center text-primary shadow-gold group-hover:scale-110 transition-transform pl-1">
                      <Play size={22} />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Top Programmes */}
              <motion.div variants={fadeUp} className="bg-muted-bg rounded-2xl p-7">
                <div className="mb-7">
                  <span className="section-tag" style={{ color:'#8B0000', borderColor:'rgba(139,0,0,.3)', background:'rgba(139,0,0,.05)' }}>Programmes</span>
                  <h2 className="hindi text-primary text-xl font-semibold mt-1 mb-1">Top <span className="text-maroon">Programmes</span></h2>
                  <p className="hindi text-text-dk/60 text-xs leading-relaxed">श्री वैष्णवी शिव राम सेवा संस्थान के तत्वाधान में आयोजित "देवी-दर्शन महोत्सव"</p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {PROGS.map((p, i) => (
                    <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                      <img src={`${IMG}/services/${p.img}`} alt={p.title} className="w-full h-40 object-cover" />
                      <div className="p-4">
                        <h4 className="hindi text-primary text-sm font-semibold mb-2">{p.title}</h4>
                        <p className="hindi text-text-dk/55 text-xs leading-relaxed">प्रतिभावान बच्चों द्वारा नृत्य, गायन, योग, ज्ञान परीक्षण आदि में कौशल दिखाने का पहला चरण</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Mission */}
              <motion.div variants={fadeUp} className="bg-primary rounded-2xl p-7 mt-7">
                <div className="grid md:grid-cols-2 gap-7 items-center">
                  <div className="rounded-xl overflow-hidden ring-2 ring-gold/20">
                    <img src={`${IMG}/about/chairman_message.jpg`} alt="Chairman" className="w-full h-64 object-cover" />
                  </div>
                  <div>
                    <span className="section-tag">Our Mission</span>
                    <h2 className="hindi text-gold text-lg mt-2 mb-3 leading-snug">चुनौतियों में माँ का चमत्कार</h2>
                    <p className="hindi text-white/75 text-sm leading-[1.95]">माँ वैष्णवी की असीम कृपा से यह संस्थान समाज सेवा में सदैव अग्रणी रहा है। माता की कृपा-दृष्टि से ही यह सब संभव हो पाया है। यह स्थान इतना शांति प्रदान करता है कि सम्पूर्ण चित यहाँ स्थिर हो जाते हैं।</p>
                    <a href="#" className="inline-flex items-center gap-2 bg-gold/8 border border-gold/20 px-4 py-2 rounded-full text-gold text-xs mt-4">
                      👤 डाॅ रंजीत कुमार, अध्यक्ष
                    </a>
                  </div>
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
