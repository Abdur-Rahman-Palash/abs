import Hero from '@/src/components/common/Hero';
import Features from '@/src/components/common/Features';
import Services from '@/src/components/common/Services';
import CTASection from '@/src/components/common/CTASection';

export default function Home() {
  return (
    <div>
      <Hero />
      <Features />
      <Services />
      <CTASection />
    </div>
  );
}
