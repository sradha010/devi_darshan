import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import InnerBanner from '../components/InnerBanner'
import Sidebar from '../components/Sidebar'
import { IMG } from '../data/constants'

const fadeUp = { hidden:{ opacity:0, y:24 }, show:{ opacity:1, y:0, transition:{ duration:.55 } } }

const PROGS = [
  { img:'inner%20service/service_1.jpg', title:'देवी दर्शन कला उत्सव' },
  { img:'inner%20service/service_2.jpg', title:'श्री वैष्णवी शिव राम संकीर्तन' },
  { img:'inner%20service/service_3.jpg', title:'श्री हनुमत आराधना' },
  { img:'inner%20service/service_4.jpg', title:'सामूहिक कलश जल शोभा यात्रा' },
  { img:'inner%20service/service_5.jpg', title:'गरबा नृत्य' },
  { img:'inner%20service/service_6.jpg', title:'महा रुद्राभिषेक' },
]

export default function SVM() {
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="bg-ivory">
      <InnerBanner title="श्री वैष्णवी महोत्सव" crumbs={[{ label:'SVM' }]} />
      <div className="py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_320px] gap-8">
            <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={{ hidden:{}, show:{ transition:{ staggerChildren:.1 } } }}>
              <motion.div variants={fadeUp} className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,.08)] p-7 md:p-9 mb-7">
                <h2 className="display-font text-maroon text-2xl border-b-2 border-gold/40 pb-3 mb-6">श्री वैष्णवी महोत्सव (वार्षिकोत्सव)</h2>
                <img src={`${IMG}/services/inner%20service/svm.png`} alt="SVM" className="w-full max-h-80 object-cover rounded-xl mb-6" />
                <p className="hindi text-text-dk/70 text-sm leading-[1.95] mb-4">
                  विद्या-बुद्धि समृद्धि दात्री मनोवांछित फल प्रदायिनी माता वैष्णवी का वर्षगांठ हर वर्ष फरवरी माह में हिन्दी तिथि के अनुसार मनाया जाता है। विद्वानों एवं आचार्यों का मानना है कि किसी दैविक स्थान में वार्षिकोत्सव का आयोजन सर्व शुद्धि एवं पूनः स्थापन हेतु किया जाता है।
                </p>
                <p className="hindi text-text-dk/70 text-sm leading-[1.95] mb-4">
                  क्योंकि प्राण-प्रतिष्ठा के समय देवी-देवताओं का आह्वाहन कर उन्हें जनकल्याण हेतु पदस्थापित किया जाता है और वार्षिकोत्सव द्वारा उन्हें नित्य विराजमान रहने के लिए प्रार्थना की जाती है।
                </p>
                <p className="hindi text-text-dk/70 text-sm leading-[1.95]">
                  माँ वैष्णवी के चरणों में श्रद्धा-सुमन अर्पित कर समग्र कल्याण हेतु माता का आह्वाहन होता है जिसमें <strong className="text-maroon">कलश-यात्रा, माता महाश्रृंगार, छप्पन भोग, कन्या पूजन, सामूहिक दुर्गा पाठ, जागरण, नृत्य नाटिका एवं भव्य भंडारा</strong> का आयोजन किया जाता है।
                </p>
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

              <motion.div variants={fadeUp} className="bg-muted-bg rounded-2xl p-7">
                <div className="mb-6"><span className="section-tag" style={{ color:'#8B0000', borderColor:'rgba(139,0,0,.3)', background:'rgba(139,0,0,.05)' }}>Programmes</span><h2 className="hindi text-primary text-xl font-semibold mt-1">Top <span className="text-maroon">Programmes</span></h2></div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {PROGS.map((p, i) => (
                    <div key={i} className="bg-white rounded-xl overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                      <img src={`${IMG}/services/${p.img}`} alt={p.title} className="w-full h-40 object-cover" />
                      <div className="p-4"><h4 className="hindi text-primary text-sm font-semibold mb-2">{p.title}</h4><p className="hindi text-text-dk/55 text-xs leading-relaxed">माँ वैष्णवी के महोत्सव में आयोजित विशेष कार्यक्रम।</p></div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="bg-primary rounded-2xl p-7 mt-7">
                <div className="grid md:grid-cols-2 gap-7 items-center">
                  <div className="rounded-xl overflow-hidden ring-2 ring-gold/20"><img src={`${IMG}/about/chairman_message.jpg`} alt="Chairman" className="w-full h-64 object-cover" /></div>
                  <div><span className="section-tag">Our Mission</span><h2 className="hindi text-gold text-lg mt-2 mb-3 leading-snug">चुनौतियों में माँ का चमत्कार</h2><p className="hindi text-white/75 text-sm leading-[1.95]">माँ वैष्णवी की असीम कृपा से यह संस्थान समाज सेवा में सदैव अग्रणी रहा है।</p><a href="#" className="inline-flex items-center gap-2 bg-gold/8 border border-gold/20 px-4 py-2 rounded-full text-gold text-xs mt-4">👤 डाॅ रंजीत कुमार, अध्यक्ष</a></div>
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
