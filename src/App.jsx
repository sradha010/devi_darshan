import { useState } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LoginModal from './components/LoginModal'
import ScrollToTop from './components/ScrollToTop'
import BackToTop from './components/BackToTop'

import Home         from './pages/Home'
import AboutUs      from './pages/AboutUs'
import DDM          from './pages/DDM'
import SVM          from './pages/SVM'
import Darshans     from './pages/Darshans'
import Sevas        from './pages/Sevas'
import Accommodations from './pages/Accommodations'
import Gallery      from './pages/Gallery'
import VideoGallery from './pages/VideoGallery'
import PrintMedia   from './pages/PrintMedia'
import FAQs         from './pages/FAQs'
import ContactUs    from './pages/ContactUs'

export default function App() {
  const [loginOpen, setLoginOpen] = useState(false)
  const location = useLocation()

  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <TopBar />
      <Navbar onLoginOpen={() => setLoginOpen(true)} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/"               element={<Home />} />
            <Route path="/about"          element={<AboutUs />} />
            <Route path="/ddm"            element={<DDM />} />
            <Route path="/svm"            element={<SVM />} />
            <Route path="/darshans"       element={<Darshans />} />
            <Route path="/sevas"          element={<Sevas />} />
            <Route path="/accommodations" element={<Accommodations />} />
            <Route path="/gallery"        element={<Gallery />} />
            <Route path="/gallery-video"  element={<VideoGallery />} />
            <Route path="/gallery-media"  element={<PrintMedia />} />
            <Route path="/faqs"           element={<FAQs />} />
            <Route path="/contact"        element={<ContactUs />} />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
      <BackToTop />
    </div>
  )
}
