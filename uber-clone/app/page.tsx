import BookingForm from '@/components/BookingForm';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import RideOptions from '@/components/RideOptions';
import DriverSection from '@/components/DriverSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <Features />
      <RideOptions />
      <DriverSection />
      <Footer />
    </div>
  );
}
