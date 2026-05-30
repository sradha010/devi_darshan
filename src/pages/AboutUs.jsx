import { useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Play } from 'lucide-react'
import InnerBanner from '../components/InnerBanner'
import Sidebar from '../components/Sidebar'
import EventBanner from '../components/EventBanner'
import { IMG } from '../data/constants'

const fadeUp = { hidden:{ opacity:0, y:24 }, show:{ opacity:1, y:0, transition:{ duration:.55 } } }

function Accordion({ title, children, defaultOpen=false }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="mb-2">
      <button onClick={() => setOpen(!open)}
        className={`w-full flex items-center justify-between px-5 py-4 rounded-xl text-sm font-semibold text-left transition-all duration-300
          ${open ? 'bg-maroon text-white rounded-b-none' : 'bg-maroon/5 border border-maroon/15 text-maroon hover:bg-maroon/10'}`}>
        <span className="hindi">{title}</span>
        <ChevronDown size={16} className={`flex-shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="bg-white border border-maroon/12 border-t-0 rounded-b-xl p-5">
          <p className="hindi text-text-dk/70 text-sm leading-[1.95] ">{children}</p>
        </div>
      )}
    </div>
  )
}

export default function AboutUs() {
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="bg-muted-bg">
      <InnerBanner title="About Us" crumbs={[{ label:'About Us' }]} />

      <div className="bg-ivory py-14">
        <div className="max-w-7xl mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_320px] gap-8">
            {/* MAIN */}
            <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={{ hidden:{}, show:{ transition:{ staggerChildren:.08 } } }}>
              {/* Card */}
              <motion.div variants={fadeUp} className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,.08)] p-7 md:p-9 mb-7">
                <h2 className="display-font text-maroon text-2xl border-b-2 border-gold/40 pb-3 mb-6">About Us</h2>

                <Accordion title="देवी-दर्शन भवन" defaultOpen>
                  श्वेत संगमरमर द्वारा निर्मित इस पावन स्थल में माँ वैष्णवी की त्रिमूर्ति - माँ काली-माँ लक्ष्मी-माँ सरस्वती के रूप में विराजमान हैं। पूजन/दर्शन हेतु मंदिर परिसर में व्यवस्थित पूजा सामग्री केन्द्र से प्रसाद लेकर देवी-दर्शन मण्डपम् के प्रवेश द्वार (दक्षिण द्वार) से प्रवेश करना है। देवी-दर्शन मण्डपम् में चमड़े से बने वस्तु/कैमरा लेकर जाना निषेध है।
                </Accordion>
                <Accordion title="यज्ञ मण्डपम्">
                  यह यज्ञ स्थल अपने आप में अतुल्नीय है, जो चारों तरफ से बने जल-झील के बीचों-बीच अवस्थित है, जहाँ मछलियाँ क्रीड़ा करती नजर आती है, वहीं पानी के रंगीन फब्बारे मन मोह लेते हैं। इस यज्ञ मण्डपम् में प्रवेश वर्जित है।
                </Accordion>
                <Accordion title="ठहरने व भोजन की उत्तम व्यवस्था">
                  देवी-दर्शन प्रांगण के अंतर्गत श्रद्धालुओं की सुविधा के लिए समारोह मण्डपम् का निर्माण किया गया है, जिसमें श्रद्धालुओं के रहने, भोजन बनाने इत्यादि की समुचित व्यवस्था की गई है। जहां श्रद्धालु विवाह, धार्मिक अनुष्ठान आदि के लिए इस स्थान का उपयोग कर सकते हैं।
                </Accordion>

                <img src={`${IMG}/about/feture-ab.png`} alt="About Devi Darshan"
                     className="w-full max-h-80 object-cover rounded-xl mt-6" />

                <h3 className="hindi text-primary text-lg font-semibold mt-8 mb-3 border-l-4 border-gold pl-3">देवी दर्शन एक परिचय</h3>
                <p className="hindi text-text-dk/70 text-sm leading-[1.95] mb-4">
                  वैष्णवी वंदना चैरिटेबल ट्रस्ट - व्ही.व्ही.सी.टी. की स्थापना का उद्देश्य <strong className="text-maroon">''सर्वभूतहितेरता''</strong> (सबों के हित की रक्षा) को ध्यान में रखकर किया गया है। इस संस्थान के द्वारा विभिन्न प्रकार के सामाजिक कार्यक्रमों का आयोजन होता है।
                </p>
                <p className="hindi text-text-dk/70 text-sm leading-[1.95] mb-4">
                  इन्हीं अनन्त-अमूल्य-मातृशक्ति-सद्भावना-प्रेरणा से प्रेरित होकर श्रीयुत डाॅ रंजीत कुमार जी ने भगवती-श्रीवैष्णवी माता की सुदिव्य-मूर्ति की संस्थापना का सुदृढ़-शुभ संकल्प लिया और 'राँची' नगरी-निवासी-भक्तों के लिए दुर्गम "देवी-दर्शन" को सुगम कर दिया।
                </p>
                <p className="hindi text-primary font-semibold text-sm leading-[1.95] bg-gold/10 border border-gold/25 rounded-xl p-4">
                  विद्या-बुद्धि-समृद्धि दात्री तथा मनोबांछित फल प्रदायिनी गेतलातु स्थित माता वैष्णवी आपकी समस्त मनोकामनाएँ पूर्ण करनेवाली हैं। जम्मू-कटरा स्थित माता के भवन से प्राप्त अमूल्य दिव्यांश से निर्मित यह देवी स्थल अतुल्यनीय है।
                </p>
              </motion.div>

              {/* Video */}
              <motion.div variants={fadeUp} className="bg-primary-mid rounded-2xl p-8 mb-7">
                <h3 className="display-font text-gold text-xl mb-5 text-center">Video</h3>
                <div className="relative max-w-2xl mx-auto cursor-pointer rounded-xl overflow-hidden group"
                  onClick={() => window.open('https://devidarshan.co/assets/images/video/sample_video.mp4', '_blank')}>
                  <div className="w-full h-72 bg-gradient-to-br from-primary to-[#1a0f00] flex items-center justify-center text-gold/25 text-[5rem] font-[serif]">ॐ</div>
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-grad-gold flex items-center justify-center text-primary shadow-gold group-hover:scale-110 transition-transform duration-300 pl-1">
                      <Play size={22} />
                    </div>
                  </div>
                  <p className="text-center text-white/45 text-xs italic mt-3 pb-1">See How we Work with touch of experience</p>
                </div>
              </motion.div>

              {/* Mission */}
              <motion.div variants={fadeUp} className="bg-primary rounded-2xl p-8">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="rounded-xl overflow-hidden shadow-[0_12px_50px_rgba(0,0,0,.4)] ring-2 ring-gold/20">
                    <img src={`${IMG}/about/chairman_message.jpg`} alt="Chairman" className="w-full h-72 object-cover" />
                  </div>
                  <div>
                    <span className="section-tag">Our Mission</span>
                    <h2 className="hindi text-gold text-xl mt-2 mb-4 leading-snug">चुनौतियों में माँ का चमत्कार</h2>
                    <p className="hindi text-white/75 text-sm leading-[1.95] mb-3">
                      आज भी यह कल्पना ही लगती है कि कैसे देवी-दर्शन की स्थापना हुई? माँ के चमत्कार और गुरु एवं माता-पिता के आशिष तथा आप सबों की दुआओं ने इसे साकार रूप दे दिया।
                    </p>
                    <p className="hindi text-white/70 text-sm leading-[1.95] mb-4">
                      यह स्थान इतना शांति प्रदान करता है कि सम्पूर्ण चित यहाँ स्थिर हो जाते हैं। माता वैष्णवी की कृपा-दृष्टि प्राप्त कर अनेकानेक भक्तजन कृतार्थ हुए हैं।
                    </p>
                    <a href="#" className="inline-flex items-center gap-2 bg-gold/8 border border-gold/25 px-4 py-2 rounded-full text-gold text-xs font-semibold hover:bg-gold/15 transition-colors">
                      👤 डाॅ रंजीत कुमार, अध्यक्ष देवी-दर्शन महायज्ञ महोत्सव समिति
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* SIDEBAR */}
            <div>
              <Sidebar />
            </div>
          </div>
        </div>
      </div>

      <EventBanner />
    </motion.div>
  )
}
