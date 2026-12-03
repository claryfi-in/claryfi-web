import { About } from '../sections/About'
import { Blueprint } from '../sections/Blueprint'
import { Booking } from '../sections/Booking'
import { Cities } from '../sections/Cities'
import { Cta } from '../sections/Cta'
import { Faq } from '../sections/Faq'
import { Footer } from '../sections/Footer'
import { Hero } from '../sections/Hero'
import { Metrics } from '../sections/Metrics'
import { Nav } from '../sections/Nav'
import { Pricing } from '../sections/Pricing'
import { Services } from '../sections/Services'
import { Steps } from '../sections/Steps'
import { Testimonials } from '../sections/Testimonials'
import { TrustBar } from '../sections/TrustBar'

export function Home() {
  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Steps />
        <Blueprint />
        <Metrics />
        <Testimonials />
        <Pricing />
        <Cities />
        <Faq />
        <Booking />
        <Cta />
      </main>
      <Footer />
    </>
  )
}
