import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import {
  selectCurrentView,
  navigateTo,
} from './app/comparisonSlice'
import Navbar from './components/common/Navbar'
import Footer from './components/common/Footer'
import Toast from './components/common/Toast'
import HeroSection from './components/home/HeroSection'
import TrendingCategories from './components/home/TrendingCategories'
import TrendingProducts from './components/home/TrendingProducts'
import DealsSection from './components/home/DealsSection'
import PriceIntelligencePreview from './components/home/PriceIntelligencePreview'
import HowItWorks from './components/home/HowItWorks'
import WhyPlatform from './components/home/WhyPlatform'
import AboutMission from './components/home/AboutMission'
import CallToAction from './components/home/CallToAction'
import SearchResultsPage from './components/search/SearchResultsPage'
import ProductDetailPage from './components/product/ProductDetailPage'
import DealsPage from './components/deals/DealsPage'
import UserDashboard from './components/dashboard/UserDashboard'
import AdminDashboard from './components/admin/AdminDashboard'
import FeedbackPage from './components/support/FeedbackPage'
import BusinessQueryPage from './components/support/BusinessQueryPage'
import AuthModal from './components/modals/AuthModal'
import PriceAlertModal from './components/modals/PriceAlertModal'
import ShareModal from './components/modals/ShareModal'

export default function App() {
  const dispatch = useDispatch()
  const currentView = useSelector(selectCurrentView)

  useEffect(() => {
    const parseHash = () => {
      const hash = window.location.hash.replace('#', '').trim()
      if (['home', 'search', 'deals', 'dashboard', 'admin', 'about', 'product', 'feedback', 'business'].includes(hash)) {
        dispatch(navigateTo(hash))
      }
    }

    parseHash()
    window.addEventListener('hashchange', parseHash)
    return () => window.removeEventListener('hashchange', parseHash)
  }, [dispatch])

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F6F2] text-[#0B0B0F] flex flex-col font-sans relative overflow-x-hidden">
        {/* Subtle warm editorial paper ambient washes */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <div className="absolute -top-[280px] right-[-10%] w-[700px] h-[700px] bg-[#5046E5]/[0.04] rounded-full blur-[160px]" />
          <div className="absolute top-[45%] left-[-15%] w-[600px] h-[600px] bg-[#059669]/[0.035] rounded-full blur-[160px]" />
        </div>

        {/* Minimal Floating Navigation */}
        <Navbar />

        {/* Main View Router */}
        <AnimatePresence mode="wait">
          <motion.main
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 relative z-10"
          >
            {currentView === 'home' && (
              <>
                <HeroSection />
                <TrendingCategories />
                <TrendingProducts />
                <DealsSection />
                <PriceIntelligencePreview />
                <WhyPlatform />
                <HowItWorks />
                <AboutMission />
                <CallToAction />
              </>
            )}

            {currentView === 'search' && <SearchResultsPage />}
            {currentView === 'product' && <ProductDetailPage />}
            {currentView === 'deals' && <DealsPage />}
            {currentView === 'dashboard' && <UserDashboard />}
            {currentView === 'admin' && <AdminDashboard />}
            {currentView === 'feedback' && <FeedbackPage />}
            {currentView === 'business' && <BusinessQueryPage />}

            {currentView === 'about' && (
              <div className="pt-20">
                <AboutMission />
                <WhyPlatform />
                <HowItWorks />
                <CallToAction />
              </div>
            )}
          </motion.main>
        </AnimatePresence>

        {/* Footer */}
        <Footer />

        {/* Global Modals & Toast */}
        <AuthModal />
        <PriceAlertModal />
        <ShareModal />
        <Toast />
      </div>
    </MotionConfig>
  )
}
