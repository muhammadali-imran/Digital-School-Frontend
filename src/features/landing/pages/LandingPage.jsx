import HeroSection from '@features/landing/components/HeroSection';
import SocialProof from '@features/landing/components/SocialProof';
import FeaturesGrid from '@features/landing/components/FeaturesGrid';
import BenefitSimulator from '@features/landing/components/BenefitSimulator';
import Testimonials from '@features/landing/components/Testimonials';
import CTASection from '@features/landing/components/CTASection';
import Footer from '@/shared/components/ui/Footer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import NavBar from '@/shared/components/ui/NavBar';

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {

  return (
    <div className="min-h-screen bg-white text-navy overflow-x-hidden">
      {/* <Navbar /> */}
      <NavBar />
      <HeroSection />
      <SocialProof />
      <FeaturesGrid />
      <BenefitSimulator />
      <Testimonials />
      <CTASection />
      <Footer />
    </div>
  );
}
