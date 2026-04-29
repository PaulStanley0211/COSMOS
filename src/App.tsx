import { BookingProvider } from './components/booking/BookingContext';
import { BookingModal } from './components/booking/BookingModal';
import { Header } from './components/sections/Header';
import { Hero } from './components/sections/Hero';
import { Mission } from './components/sections/Mission';
import { Fleet } from './components/sections/Fleet';
import { Destinations } from './components/sections/Destinations';
import { Experience } from './components/sections/Experience';
import { SafetyTech } from './components/sections/SafetyTech';
import { Pricing } from './components/sections/Pricing';
import { Testimonials } from './components/sections/Testimonials';
import { Footer } from './components/sections/Footer';

export default function App() {
  return (
    <BookingProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-modal focus:px-4 focus:py-2 focus:bg-primary focus:text-on-primary focus:rounded"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Mission />
        <Fleet />
        <Destinations />
        <Experience />
        <SafetyTech />
        <Pricing />
        <Testimonials />
      </main>
      <Footer />
      <BookingModal />
    </BookingProvider>
  );
}
