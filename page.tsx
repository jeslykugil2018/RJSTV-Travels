import Header from '@/components/header';
import Footer from '@/components/footer';
import Hero from '@/components/sections/hero';
import Services from '@/components/sections/services';
import Fleet from '@/components/sections/fleet';
import Tours from '@/components/sections/tours';
import AiTripPlanner from '@/components/sections/ai-trip-planner';
import Booking from '@/components/sections/booking';
import Testimonials from '@/components/sections/testimonials';
import Faq from '@/components/sections/faq';
import Contact from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Services />
        <Fleet />
        <Tours />
        <AiTripPlanner />
        <Booking />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
