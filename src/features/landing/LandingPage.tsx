import { lazy, Suspense } from 'react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from './sections/HeroSection'

const FeaturesSection = lazy(() =>
  import('./sections/FeaturesSection').then((m) => ({ default: m.FeaturesSection })),
)
const ShowcaseSection = lazy(() =>
  import('./sections/ShowcaseSection').then((m) => ({ default: m.ShowcaseSection })),
)
const AIModulesSection = lazy(() =>
  import('./sections/AIModulesSection').then((m) => ({ default: m.AIModulesSection })),
)
const TestimonialsSection = lazy(() =>
  import('./sections/TestimonialsSection').then((m) => ({ default: m.TestimonialsSection })),
)
const PricingSection = lazy(() =>
  import('./sections/PricingSection').then((m) => ({ default: m.PricingSection })),
)
const FAQSection = lazy(() =>
  import('./sections/FAQSection').then((m) => ({ default: m.FAQSection })),
)

function SectionLoader() {
  return <div className="min-h-[40vh] bg-deep-black" aria-hidden />
}

export function LandingPage() {
  return (
    <>
      <Navbar />
      <main className="bg-deep-black">
        <HeroSection />
        <Suspense fallback={<SectionLoader />}>
          <FeaturesSection />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <ShowcaseSection />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <AIModulesSection />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <TestimonialsSection />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <PricingSection />
        </Suspense>
        <Suspense fallback={<SectionLoader />}>
          <FAQSection />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
