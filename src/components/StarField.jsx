import { useMemo } from 'react'

/* Generates a pure-CSS star field — no canvas, no JS per frame */
export default function StarField({ count = 120, gold = 20 }) {
  const stars = useMemo(() => {
    const s = []
    for (let i = 0; i < count; i++) {
      const size = Math.random() * 2.4 + 0.4
      s.push({
        id: i,
        left:  `${Math.random() * 100}%`,
        top:   `${Math.random() * 100}%`,
        size:  `${size}px`,
        dur:   `${2.5 + Math.random() * 4}s`,
        delay: `${Math.random() * 5}s`,
        gold:  i < gold,
      })
    }
    return s
  }, [count, gold])

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {stars.map(s => (
        <span key={s.id}
          className={s.gold ? 'hero-star-dim' : 'hero-star'}
          style={{
            left:   s.left,
            top:    s.top,
            width:  s.size,
            height: s.size,
            '--dur':   s.dur,
            '--delay': s.delay,
          }} />
      ))}
    </div>
  )
}
