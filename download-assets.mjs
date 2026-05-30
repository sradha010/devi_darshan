/**
 * download-assets.mjs
 * Downloads every image used by the site from devidarshan.co into public/images/
 * Run once before deploying: node download-assets.mjs
 */
import { createWriteStream, mkdirSync, existsSync, unlinkSync } from 'fs'
import { dirname, join }                                         from 'path'
import https                                                     from 'https'
import { fileURLToPath }                                         from 'url'

const __dirname   = dirname(fileURLToPath(import.meta.url))
const REMOTE_BASE = 'https://devidarshan.co/assets/images'
const LOCAL_BASE  = join(__dirname, 'public', 'images')
const CONCURRENCY = 6

/* ── All image paths (relative to REMOTE_BASE / LOCAL_BASE) ── */
const FILES = [
  /* Logo */
  'Logo_Devi-Darshan-Vaishno-Dham.png',

  /* Sliders */
  'Slider/innner_banner.jpg',
  'Slider/Ganesh_Chaturthi_Web.jpg',
  'Slider/Gau_Ann_Daana.jpg',

  /* Services */
  'services/ddm.png',
  'services/vm.png',
  'services/tkv.png',
  'services/svbd.png',
  'services/QR_Code_SVSRSS_Payment.jpg',
  'services/inner%20service/ddm.png',
  'services/inner%20service/svm.png',
  'services/inner%20service/Ann_Daan.jpg',
  'services/inner%20service/sks.jpg',
  'services/inner%20service/mkm.jpg',
  'services/inner%20service/cb.jpg',
  'services/inner%20service/sma.jpg',
  'services/inner%20service/tku.jpg',
  'services/inner%20service/bb.jpg',
  'services/inner%20service/service_1.jpg',
  'services/inner%20service/service_2.jpg',
  'services/inner%20service/service_3.jpg',
  'services/inner%20service/service_4.jpg',
  'services/inner%20service/service_5.jpg',
  'services/inner%20service/service_6.jpg',

  /* Features / Sevas */
  'features/kals.png',
  'features/artuiii.png',
  'features/maavis.png',
  'features/maharudra.png',
  'features/kanya.png',
  'features/hanumanaa.png',
  'features/devibhog.png',
  'features/mahaboj.png',
  'features/chappan.png',
  'features/beses.png',

  /* Facilities */
  'facilites/facilites_laptop_img.jpg',

  /* About */
  'about/feture-ab.png',
  'about/chairman_message.jpg',

  /* Blog */
  'blog/vm20.jpg',
  'blog/ddm19.jpg',
  'blog/blog-1.jpg',
  'blog/blog-2.jpg',
  'blog/blog-3.jpg',

  /* Testimonials */
  'testimonial/testi-1.jpg',
  'testimonial/testi-2.jpg',
  'testimonial/testi-3.jpg',

  /* Sponsors / Clients */
  'client/VVCT.png',
  'client/VVYS.png',
  'client/BITT.png',
  'client/BITTP.png',
  'client/BPS.png',
  'client/BBPS.png',
  'client/MFPL.png',
  'client/VGE.png',

  /* Image gallery — 137 photos */
  ...Array.from({ length: 137 }, (_, i) => `svm21/SVM21%20(${i + 1}).jpg`),

  /* Print media — 21 clippings */
  'media/PK_SVSRSS_072722.jpg',
  'media/AS_021522.jpg',
  'media/DB_021522.jpg',
  'media/PK_021522.jpg',
  'media/DJ_101421.jpg',
  'media/PK_101421.jpg',
  'media/AS_101021.jpg',
  'media/Aaj_100821.jpg',
  'media/AS_100821.jpg',
  'media/DB_100821.jpg',
  'media/DJ_100821.jpg',
  'media/HIN_100821.jpg',
  'media/PK_100821.jpg',
  'media/SNM_100821.jpg',
  'media/HIN_092321.jpg',
  'media/IN_092321.jpg',
  'media/KM_092321.jpg',
  'media/AS_092121.jpg',
  'media/DJ_100720.jpg',
  'media/DJ_102320.jpg',
  'media/PK_101620.jpg',
]

/* ── Download a single file ── */
function download(urlPath) {
  const url       = `${REMOTE_BASE}/${urlPath}`
  const localFile = join(LOCAL_BASE, decodeURIComponent(urlPath))

  if (existsSync(localFile)) return Promise.resolve('skip')

  mkdirSync(dirname(localFile), { recursive: true })

  return new Promise((resolve, reject) => {
    const file = createWriteStream(localFile)

    const req = https.get(url, res => {
      /* Follow one redirect */
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.destroy()
        const redirectUrl = res.headers.location
        const redirectFile = createWriteStream(localFile)
        https.get(redirectUrl, res2 => {
          if (res2.statusCode !== 200) {
            redirectFile.destroy()
            return reject(new Error(`HTTP ${res2.statusCode} → ${redirectUrl}`))
          }
          res2.pipe(redirectFile)
          redirectFile.on('finish', () => redirectFile.close(() => resolve('ok')))
          redirectFile.on('error', reject)
        }).on('error', reject)
        return
      }

      if (res.statusCode !== 200) {
        file.destroy()
        try { unlinkSync(localFile) } catch {}
        return reject(new Error(`HTTP ${res.statusCode} for ${url}`))
      }

      res.pipe(file)
      file.on('finish', () => file.close(() => resolve('ok')))
      file.on('error', err => { file.destroy(); reject(err) })
    })

    req.on('error', err => { file.destroy(); reject(err) })
    req.setTimeout(15000, () => { req.destroy(); reject(new Error(`Timeout: ${url}`)) })
  })
}

/* ── Worker pool ── */
async function runPool(items, concurrency) {
  let idx = 0, ok = 0, skipped = 0, failed = 0
  const failures = []

  async function worker() {
    while (idx < items.length) {
      const i    = idx++
      const path = items[i]
      try {
        const result = await download(path)
        if (result === 'skip') { skipped++; process.stdout.write('·') }
        else                   { ok++;      process.stdout.write('✓') }
      } catch (e) {
        failed++
        failures.push(`  ✗  ${decodeURIComponent(path)}\n     ${e.message}`)
        process.stdout.write('✗')
      }
      /* Progress line break every 60 */
      if ((ok + skipped + failed) % 60 === 0) process.stdout.write('\n')
    }
  }

  await Promise.all(Array.from({ length: concurrency }, worker))
  return { ok, skipped, failed, failures }
}

/* ── Main ── */
console.log(`\n📥  Downloading ${FILES.length} assets → public/images/\n`)
const { ok, skipped, failed, failures } = await runPool(FILES, CONCURRENCY)
console.log('\n')
console.log(`✅  Downloaded : ${ok}`)
console.log(`⏭   Skipped    : ${skipped}  (already present)`)
if (failed > 0) {
  console.log(`❌  Failed     : ${failed}`)
  failures.forEach(f => console.log(f))
  console.log('\nFailed files were not found on the remote server.')
  console.log('Replace them manually in public/images/ or remove their references.\n')
} else {
  console.log(`\n🎉  All assets downloaded. Run: npm run build\n`)
}
