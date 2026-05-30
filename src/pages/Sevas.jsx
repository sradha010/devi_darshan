import { motion } from 'framer-motion'
import InnerBanner from '../components/InnerBanner'
import { IMG } from '../data/constants'

const fadeUp = { hidden:{ opacity:0, y:24 }, show:{ opacity:1, y:0, transition:{ duration:.55 } } }

function DonationTable({ headers, rows }) {
  return (
    <div className="overflow-hidden rounded-xl shadow-[0_4px_16px_rgba(0,0,0,.08)] mb-5">
      <table className="w-full border-collapse">
        <thead className="bg-maroon text-white">
          <tr>{headers.map((h,i) => <th key={i} className="px-4 py-3 text-left text-sm font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className={`${i%2===1 ? 'bg-maroon/3' : ''} hover:bg-maroon/6 transition-colors`}>
              {row.map((cell, j) => (
                <td key={j} className={`px-4 py-3 text-sm border-b border-black/5 ${j===row.length-1 ? 'text-maroon font-bold' : 'text-text-dk'}`}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default function Sevas() {
  return (
    <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}>
      {/* Hero */}
      <div className="relative h-80 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0" style={{ backgroundImage:`url(${IMG}/Slider/Ganesh_Chaturthi_Web.jpg)`, backgroundSize:'cover', backgroundPosition:'center', filter:'brightness(.38)' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/40 to-primary/88" />
        <div className="relative z-10 text-center">
          <h1 className="hindi text-4xl md:text-5xl text-gold" style={{ textShadow:'0 0 30px rgba(232,197,71,.35)' }}>सेवा — Sevas</h1>
          <p className="hindi text-white/65 mt-2 text-sm">माँ वैष्णवी की सेवा में सहयोग करें</p>
        </div>
      </div>

      {/* Anna Daan */}
      <section className="bg-ivory py-16">
        <div className="max-w-5xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={fadeUp} className="rounded-xl overflow-hidden shadow-card">
              <img src={`${IMG}/services/inner%20service/Ann_Daan.jpg`} alt="Anna Daan" className="w-full h-72 object-cover" />
            </motion.div>
            <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={fadeUp}>
              <h2 className="hindi text-maroon text-2xl font-semibold mb-3 leading-snug">अन्नदान सर्वश्रेष्ठ दान</h2>
              <p className="hindi text-text-dk/70 text-sm leading-[1.95] mb-5">दरिद्र नारायण भोग — साप्ताहिक अन्नदान सेवा में सहभागी बनें। प्रति थाली ₹51/- के हिसाब से जरूरतमंदों को भोजन प्रदान करें।</p>
              <DonationTable headers={['Feed People','Amount']}
                rows={[['Feed 51 People','₹2,601/-'],['Feed 101 People','₹5,151/-'],['Feed 201 People','₹10,251/-'],['Feed 501 People','₹25,551/-'],['Feed 1001 People','₹51,051/-'],['Feed 1501 People','₹76,551/-']]} />
              <a href="#bank_details" className="btn-maroon inline-flex">Donate Other Amount ♥</a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Gau Seva */}
      <section className="bg-muted-bg py-16">
        <div className="max-w-5xl mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 items-start">
            <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={fadeUp} className="order-2 md:order-1">
              <h2 className="hindi text-maroon text-2xl font-semibold mb-3 leading-snug">गौ माता सेवा</h2>
              <p className="hindi text-text-dk/70 text-sm leading-[1.95] mb-5">गौ माता की सेवा करना अत्यंत पुण्यदायी है। अपनी श्रद्धानुसार गौ माता के भोजन हेतु सहयोग प्रदान करें।</p>
              <DonationTable headers={['Description','Amount']}
                rows={[['10 Gau Mata, one time feed','₹2,500/-'],['All Gau Mata, one time feed','₹4,500/-'],['All Gau Mata, one day feed','₹9,000/-'],['All Gau Mata, one day green feed','₹11,000/-'],['5 Gau Mata, weekly feed','₹15,000/-'],['10 Gau Mata, weekly feed','₹31,000/-'],['All Gau Mata, weekly feed','₹51,000/-'],['1 Gau Mata, annual support','₹75,000/-']]} />
              <a href="#bank_details" className="btn-maroon inline-flex">Donate Other Amount ♥</a>
            </motion.div>
            <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={fadeUp} className="order-1 md:order-2 rounded-xl overflow-hidden shadow-card">
              <img src={`${IMG}/Slider/Gau_Ann_Daana.jpg`} alt="Gau Seva" className="w-full h-72 object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 80G Tax Banner */}
      <div className="max-w-5xl mx-auto px-4 lg:px-8 py-10">
        <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={fadeUp}
          className="rounded-xl p-8 text-center" style={{ background:'linear-gradient(135deg,#08142D 0%,#1a0f00 100%)', border:'1px solid rgba(232,197,71,.25)' }}>
          <h3 className="divine-font text-gold text-lg tracking-widest mb-2">🏆 AVAIL 80G BENEFITS ON ALL DONATIONS</h3>
          <p className="text-white/65 text-sm">DONATION EXEMPTION UNDER SEC. 80G OF INCOME TAX ACT, 1961</p>
          <p className="text-white/50 text-xs mt-1">VIDE CERTIFICATE NO. CIT(E)/13/19-20/T-498</p>
        </motion.div>
      </div>

      {/* Bank Details */}
      <section className="bg-ivory py-14" id="bank_details">
        <div className="max-w-5xl mx-auto px-4 lg:px-8">
          <div className="text-center mb-8">
            <span className="section-tag" style={{ color:'#8B0000', borderColor:'rgba(139,0,0,.3)', background:'rgba(139,0,0,.05)' }}>Donate</span>
            <h2 className="display-font text-text-dk text-2xl mt-1">Bank &amp; Payment <span className="text-maroon">Details</span></h2>
          </div>
          <motion.div initial="hidden" whileInView="show" viewport={{ once:true }} variants={fadeUp}
            className="bg-white rounded-2xl p-8 shadow-[0_4px_24px_rgba(0,0,0,.08)]">
            <div className="grid md:grid-cols-[1fr_auto] gap-10 items-start">
              <div>
                <table className="w-full">
                  <tbody>
                    {[
                      ['Account Name','SHRI VAISHNAVI SHIV RAM SEWA SANSTHAN'],
                      ['Bank','STATE BANK OF INDIA'],
                      ['Account Number','00000065132431387'],
                      ['IFS Code','SBIN0031675'],
                      ['Branch','Ranchi, Jharkhand'],
                      ['UPI ID','9570193650@upi'],
                    ].map(([k,v], i) => (
                      <tr key={i} className="border-b border-black/6 last:border-0">
                        <td className="py-3 text-text-dk/55 text-sm w-40 font-medium">{k}</td>
                        <td className="py-3 text-primary font-bold text-sm">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="bg-maroon/5 border border-maroon/15 rounded-xl p-4 mt-5 text-sm text-text-dk">
                  <strong className="text-maroon">Cheque / DD:</strong> In favour of "SHRI VAISHNAVI SHIV RAM SEVA SANSTHAN"<br/>
                  <strong className="text-maroon mt-1 block">In-kind donations</strong> are also accepted. Please contact us for details.
                </div>
              </div>
              <div className="text-center">
                <a href={`${IMG}/services/QR_Code_SVSRSS_Payment.jpg`} target="_blank" rel="noopener noreferrer"
                   title="Click to open full-size QR code">
                  <img src={`${IMG}/services/QR_Code_SVSRSS_Payment.jpg`} alt="UPI QR Code"
                       className="w-64 border-2 border-maroon/20 rounded-xl p-2 bg-white shadow-md hover:scale-105 transition-transform duration-300 cursor-zoom-in" />
                </a>
                <p className="text-text-dk/50 text-xs mt-2">Scan to pay via UPI · click to enlarge</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  )
}
