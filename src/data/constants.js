export const IMG = 'http://devidarshan.co/assets/images'

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  {
    label: 'Programmes',
    children: [
      { label: 'Devi-Darshan Mahotsav', to: '/ddm' },
      { label: 'Sri Vaishnavi Mahotsav', to: '/svm' },
    ],
  },
  {
    label: 'Services',
    children: [
      { label: 'Darshan', to: '/darshans' },
      { label: 'Sevas', to: '/sevas' },
      { label: 'Accommodations', to: '/accommodations' },
    ],
  },
  {
    label: 'Quick Links',
    children: [
      { label: 'Image Gallery', to: '/gallery' },
      { label: 'Video Gallery', to: '/gallery-video' },
      { label: 'Print Media', to: '/gallery-media' },
      { label: 'Help & FAQ', to: '/faqs' },
    ],
  },
  { label: 'Contact Us', to: '/contact' },
]

export const SOCIALS = [
  { icon: 'facebook', url: 'https://www.facebook.com/DeviDarshanRanchi/' },
  { icon: 'youtube',  url: 'https://www.youtube.com/@devi-darshan' },
  { icon: 'twitter',  url: 'https://twitter.com/DeviDarshan2' },
  { icon: 'instagram',url: 'https://www.instagram.com/devidarshanranchi/' },
]

export const SIDEBAR_NEWS = [
  { img: `${IMG}/blog/vm20.jpg`,  title: 'श्री वैष्णवी महोत्सव 2025',    date: '10 FEB 2025' },
  { img: `${IMG}/blog/ddm19.jpg`, title: 'देवी-दर्शन महोत्सव 2024',       date: '03 OCT - 12 OCT 2024' },
  { img: `${IMG}/blog/vm20.jpg`,  title: 'श्री वैष्णवी महोत्सव 2024',    date: '22 FEB 2024' },
  { img: `${IMG}/blog/ddm19.jpg`, title: 'देवी-दर्शन महोत्सव 2023',       date: '15 OCT - 24 OCT 2023' },
  { img: `${IMG}/blog/ddm19.jpg`, title: 'श्रीमद देवी-भागवत कथा 2023',  date: '03 SEP - 09 SEP 2023' },
]

export const TESTIMONIALS = [
  {
    img: `${IMG}/testimonial/testi-1.jpg`,
    text: 'देवी-दर्शन, राँची का मंदिर परिसर सचमुच अद्भुत है। 1,111 कलश स्थापन महोत्सव का नजारा अविस्मरणीय होता है।',
    name: 'Praveen', city: 'Ranchi',
  },
  {
    img: `${IMG}/testimonial/testi-2.jpg`,
    text: 'I sought blessings from Ma Vaishnavi and sat for an hour for peace of mind. Also enjoyed the beauty of the Mandir premises.',
    name: 'Binay & Shanti', city: 'Ranchi',
  },
  {
    img: `${IMG}/testimonial/testi-3.jpg`,
    text: 'गेतलातु, राँची स्थित देवी-दर्शन में पूजन-व्यवस्था देखकर बहुत प्रभावित हुआ। बेटी के साथ माँ के दर्शन करती हूँ।',
    name: 'Pramod & Aarya', city: 'Ratu Road',
  },
]

export const SEVAS = [
  { img: `${IMG}/features/kals.png`,     title: 'कलश जल शोभा यात्रा' },
  { img: `${IMG}/features/artuiii.png`,  title: 'आरती उत्सव' },
  { img: `${IMG}/features/maavis.png`,   title: 'माँ वैष्णवी उत्सव' },
  { img: `${IMG}/features/maharudra.png`,title: 'महा रुद्राभिषेक' },
  { img: `${IMG}/features/kanya.png`,    title: 'कुंवारी कन्या पूजन' },
  { img: `${IMG}/features/hanumanaa.png`,title: 'हनुमत आराधना' },
  { img: `${IMG}/features/devibhog.png`, title: 'देवी दर्शन भोग' },
  { img: `${IMG}/features/mahaboj.png`,  title: 'माँ वैष्णवी महा भोग' },
  { img: `${IMG}/features/chappan.png`,  title: 'छप्पन भोग' },
  { img: `${IMG}/features/beses.png`,    title: 'माँ वैष्णवी विशेष भोग' },
]

export const STATS = [
  { num: 61321, label: 'Satisfied Devotees' },
  { num: 451,   label: 'Swayamsevakas' },
  { num: 154,   label: 'Aayojans Done' },
  { num: 15,    label: 'Years Experience' },
]

export const BLOGS = [
  { img:`${IMG}/blog/blog-1.jpg`, tag:'#ShriVaishnaviMahotsav #2023', title:'श्री वैष्णवी महोत्सव (वार्षिकोत्सव)', excerpt:'विद्या-बुद्धि समृद्धि दात्री मनोवांछित फल प्रदायिनी माता वैष्णवी का वर्षगांठ..' },
  { img:`${IMG}/blog/blog-2.jpg`, tag:'#DeviDarshanMohotsav #2022',   title:'देवी-दर्शन महोत्सव',                   excerpt:'विजयादशमी के पावन अवसर पर जन कल्याण हेतु 1,111 कलश स्थापना का भव्य आयोजन..' },
  { img:`${IMG}/blog/blog-1.jpg`, tag:'#ShriVaishnaviMahotsav #2022', title:'श्री वैष्णवी महोत्सव',                 excerpt:'माता वैष्णवी का वर्षगांठ हर वर्ष फरवरी माह में मनाया जाता है..' },
  { img:`${IMG}/blog/blog-3.jpg`, tag:'#DeviDarshanMohotsav #2021',   title:'देवी-दर्शन महोत्सव',                   excerpt:'विजयादशमी के पावन अवसर पर 1,111 कलश स्थापना का भव्य आयोजन..' },
  { img:`${IMG}/blog/blog-1.jpg`, tag:'#ShriVaishnaviMahotsav #2021', title:'श्री वैष्णवी महोत्सव',                 excerpt:'माता वैष्णवी का वर्षगांठ फरवरी में मनाया जाता है..' },
  { img:`${IMG}/blog/blog-3.jpg`, tag:'#DeviDarshanMohotsav #2020',   title:'देवी-दर्शन महोत्सव',                   excerpt:'विजयादशमी के पावन अवसर पर भव्य कलश स्थापना..' },
]

export const SPONSORS = [
  { img:`${IMG}/client/VVCT.png`,  alt:'VVCT' },
  { img:`${IMG}/client/VVYS.png`,  alt:'VVYS' },
  { img:`${IMG}/client/BITT.png`,  alt:'BITT' },
  { img:`${IMG}/client/BITTP.png`, alt:'BITTP' },
  { img:`${IMG}/client/BPS.png`,   alt:'BPS' },
  { img:`${IMG}/client/BBPS.png`,  alt:'BBPS' },
  { img:`${IMG}/client/MFPL.png`,  alt:'MFPL' },
  { img:`${IMG}/client/VGE.png`,   alt:'VGE' },
]

export const YT_VIDEOS = [
  'oscSm5AsdaQ','uBLJq2FoaAM','8gitvJeE44U','pGwK79gZQiA',
  'Aqawj-cTU80','I4w-EEZ7plU','y3Eux08Zxv4','Cp4Svo7sHbk',
  'T66XBriAtaM','Yc_n9UcLbew','0ndtEuJThL8','6rqTE0joW28',
  '-jjBCsUzfBk','7Q_9l2nguSk','cRzcp8Dno3Q','VfVsKYC9q7o',
  'eAOww0edvoc','DNU5RICxfuk','JuaTlPQF8a4','JUIwfs2oH6I',
  'Tt9eHrsfCJE','J_S79pCs4Eo','zBqmZ_yNxeI','tiZeBt6zjEw',
  'k1_SEjYGJ1U','y423PNr4FmA','7buHEaMg_4M','O9XLJcYlxg0',
  'VCKyyq5wGvw','Pd6qw1J6C8k','yFCb3ucbLts','g5KIg_jMmTk',
]

export const MEDIA_IMGS = [
  'PK_SVSRSS_072722','AS_021522','DB_021522','PK_021522',
  'DJ_101421','PK_101421','AS_101021','Aaj_100821',
  'AS_100821','DB_100821','DJ_100821','HIN_100821',
  'PK_100821','SNM_100821','HIN_092321','IN_092321',
  'KM_092321','AS_092121','DJ_100720','DJ_102320','PK_101620',
]

export const FOOTER_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Seva', to: '/sevas' },
  { label: 'Gallery', to: '/gallery-video' },
  { label: 'Help & FAQs', to: '/faqs' },
  { label: 'Contact', to: '/contact' },
]
