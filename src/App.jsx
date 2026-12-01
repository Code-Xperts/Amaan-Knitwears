import { LazyMotion, MotionConfig } from 'framer-motion';
import { BackToTop } from './components/layout/BackToTop.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { Header } from './components/layout/Header.jsx';
import { TopBar } from './components/layout/TopBar.jsx';
import { About } from './components/sections/About.jsx';
import { Clients } from './components/sections/Clients.jsx';
import { Contact } from './components/sections/Contact.jsx';
import { Gallery } from './components/sections/Gallery.jsx';
import { Hero } from './components/sections/Hero.jsx';
import { Industries } from './components/sections/Industries.jsx';
import { ITServices } from './components/sections/ITServices.jsx';
import { Infrastructure } from './components/sections/Infrastructure.jsx';
import { Machinery } from './components/sections/Machinery.jsx';
import { Process } from './components/sections/Process.jsx';
import { Quality } from './components/sections/Quality.jsx';
import { Quote } from './components/sections/Quote.jsx';
import { Services } from './components/sections/Services.jsx';
import { Sustainability } from './components/sections/Sustainability.jsx';
import { WhyUs } from './components/sections/WhyUs.jsx';
import { QuoteProvider } from './lib/quoteContext.jsx';

// Animation features load in a separate chunk, keeping them off the critical path.
const loadFeatures = () => import('./lib/motionFeatures.js').then((r) => r.default);

export default function App() {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">
        <QuoteProvider>
          <a
            href="#main"
            className="sr-only z-[100] rounded-md bg-navy px-4 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            Skip to main content
          </a>
          <TopBar />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            <Hero />
            <Clients />
            <About />
            <Services />
            <Process />
            <Infrastructure />
            <Machinery />
            <Quality />
            <Industries />
            <Sustainability />
            <WhyUs />
            <Gallery />
            <ITServices />
            <Quote />
            <Contact />
          </main>
          <Footer />
          <BackToTop />
        </QuoteProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
