import { Suspense, lazy, useState } from 'react'
import Loader from './components/Loader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

const BentoGrid = lazy(() => import('./components/BentoGrid'))
const HowItWorks = lazy(() => import('./components/HowItWorks'))
const SocialProof = lazy(() => import('./components/SocialProof'))
const Pricing = lazy(() => import('./components/Pricing'))
const Faq = lazy(() => import('./components/Faq'))
const FinalCta = lazy(() => import('./components/FinalCta'))
const Footer = lazy(() => import('./components/Footer'))

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <Loader onComplete={() => setLoaded(true)} />
      <div
        className="transition-opacity duration-700 ease-out"
        style={{ opacity: loaded ? 1 : 0 }}
        aria-hidden={!loaded}
        inert={!loaded}
      >
        <Navbar />
        <main>
          <Hero />
          <Suspense fallback={null}>
            <BentoGrid />
            <HowItWorks />
            <SocialProof />
            <Pricing />
            <Faq />
            <FinalCta />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </>
  )
}
