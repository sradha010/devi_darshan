import { useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const STEPS = [
  {
    id: 1,
    step: '01',
    en: 'Temple Entrance',
    hi: 'प्रवेश द्वार',
    icon: '🏛️',
    desc_hi: 'देवी दर्शन के पवित्र धाम में आपका स्वागत है। यहाँ प्रवेश करते ही मन शांत हो जाता है।',
    desc_en: 'Step through the sacred gate. As you cross the threshold, the world falls silent.',
    color: 'from-amber-950/90 via-stone-950/90 to-zinc-950/90',
    accent: '#D4A017',
    particle: '#E8C547',
  },
  {
    id: 2,
    step: '02',
    en: 'Sacred Path',
    hi: 'पवित्र पथ',
    icon: '🌸',
    desc_hi: 'पुष्पों से सुसज्जित यह पथ आपको माँ के चरणों तक ले जाता है। हर कदम एक प्रार्थना है।',
    desc_en: 'Walk the flower-lined path. Each step brings you closer to the divine presence.',
    color: 'from-rose-950/90 via-pink-950/90 to-amber-950/90',
    accent: '#FF8C88',
    particle: '#FFB8B6',
  },
  {
    id: 3,
    step: '03',
    en: 'Yagna Mandapam',
    hi: 'यज्ञ मण्डपम्',
    icon: '🔥',
    desc_hi: 'जल-झील के मध्य अवस्थित यज्ञ मण्डपम्। पवित्र अग्नि की आँच आत्मा को शुद्ध करती है।',
    desc_en: 'The sacred fire hall, rising from reflective waters. The eternal flame purifies all.',
    color: 'from-orange-950/90 via-red-950/90 to-amber-950/90',
    accent: '#FF6B2B',
    particle: '#FF9933',
  },
  {
    id: 4,
    step: '04',
    en: 'Divine Darshan',
    hi: 'देवी दर्शन',
    icon: '✨',
    desc_hi: 'माँ वैष्णवी, माँ काली, माँ लक्ष्मी और माँ सरस्वती के पावन दर्शन। यही परम लक्ष्य है।',
    desc_en: 'Behold Maa Vaishnavi in her resplendent form. This moment is eternal.',
    color: 'from-violet-950/90 via-purple-950/90 to-indigo-950/90',
    accent: '#E8C547',
    particle: '#E8C547',
  },
  {
    id: 5,
    step: '05',
    en: 'Receive Blessings',
    hi: 'माँ का आशीर्वाद',
    icon: '🙏',
    desc_hi: 'माँ का आशीर्वाद लेकर जीवन की हर परीक्षा में सफलता पाएँ। माँ सदा आपके साथ हैं।',
    desc_en: 'Carry her blessings in your heart. You are never alone on your journey.',
    color: 'from-indigo-950/90 via-teal-950/90 to-emerald-950/90',
    accent: '#4ADE80',
    particle: '#86EFAC',
  },
]

export default function DarshanJourney() {
  const containerRef = useRef(null)
  const [activeStep, setActiveStep] = useState(0)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  return (
    <section ref={containerRef} className="relative" style={{ height: `${STEPS.length * 100}vh` }}>
      {/* Sticky viewer */}
      <div className="sticky top-0 h-screen overflow-hidden flex">

        {/* Step slides — horizontal translation based on scroll */}
        {STEPS.map((step, i) => (
          <StepSlide key={step.id} step={step} index={i} total={STEPS.length}
            scrollYProgress={scrollYProgress} onActive={() => setActiveStep(i)} />
        ))}

        {/* Progress dots — fixed left edge */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-30">
          {STEPS.map((_, i) => (
            <motion.div key={i}
              animate={{ scale: activeStep === i ? 1 : .7, opacity: activeStep === i ? 1 : .4 }}
              className={`rounded-full border transition-all duration-500
                ${activeStep === i ? 'w-3 h-3 bg-gold border-gold/60' : 'w-2 h-2 bg-white/30 border-white/20'}`} />
          ))}
        </div>

        {/* Step counter — bottom right */}
        <div className="absolute bottom-10 right-8 text-white/30 divine-font text-xs tracking-widest z-30">
          {String(activeStep + 1).padStart(2,'0')} / {String(STEPS.length).padStart(2,'0')}
        </div>
      </div>
    </section>
  )
}

function StepSlide({ step, index, total, scrollYProgress, onActive }) {
  const start = index / total
  const end   = (index + 1) / total

  const opacity  = useTransform(scrollYProgress, [start, start + .05, end - .05, end], [0, 1, 1, 0])
  const scale    = useTransform(scrollYProgress, [start, start + .08, end - .08, end], [.94, 1, 1, .94])
  const y        = useTransform(scrollYProgress, [start, start + .08], [30, 0])

  // Trigger active state
  useTransform(scrollYProgress, v => {
    if (v >= start && v < end) onActive()
  })

  const particles = Array.from({ length: 12 }, (_, k) => ({
    x:  `${10 + Math.random() * 80}%`,
    y:  `${10 + Math.random() * 80}%`,
    size: 2 + Math.random() * 3,
    dur: 3 + Math.random() * 5,
    delay: Math.random() * 4,
  }))

  return (
    <motion.div style={{ opacity, scale, y }}
      className={`absolute inset-0 bg-gradient-to-br ${step.color} flex items-center justify-center`}>

      {/* Background particles */}
      {particles.map((p, k) => (
        <span key={k} className="absolute rounded-full pointer-events-none"
          style={{
            left: p.x, top: p.y,
            width: p.size, height: p.size,
            background: step.particle,
            animation: `twinkle ${p.dur}s ease-in-out infinite ${p.delay}s`,
          }} />
      ))}

      {/* Center content */}
      <div className="relative z-10 text-center max-w-2xl px-8">
        {/* Section label */}
        <div className="divine-font text-xs tracking-[.35em] mb-5 uppercase"
             style={{ color: step.accent }}>
          Digital Darshan &nbsp;·&nbsp; {step.step}
        </div>

        {/* Icon */}
        <div className="text-[5rem] mb-4 leading-none" style={{ filter: `drop-shadow(0 0 20px ${step.particle})` }}>
          {step.icon}
        </div>

        {/* Hindi title */}
        <h2 className="hindi text-3xl md:text-5xl text-white mb-2 leading-tight"
            style={{ textShadow: `0 0 40px ${step.accent}50` }}>
          {step.hi}
        </h2>

        {/* English subtitle */}
        <p className="divine-font text-sm md:text-base tracking-widest mb-6" style={{ color: step.accent }}>
          {step.en}
        </p>

        {/* Divider */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="h-px w-16" style={{ background: `linear-gradient(to right, transparent, ${step.accent})` }} />
          <span style={{ color: step.accent }}>✦</span>
          <div className="h-px w-16" style={{ background: `linear-gradient(to left, transparent, ${step.accent})` }} />
        </div>

        {/* Description */}
        <p className="hindi text-white/70 text-base leading-loose mb-3">{step.desc_hi}</p>
        <p className="text-white/45 text-sm leading-relaxed italic">{step.desc_en}</p>
      </div>

      {/* Bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/40 to-transparent pointer-events-none" />
    </motion.div>
  )
}
