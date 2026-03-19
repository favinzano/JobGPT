import { Hero } from '@/components/landing/Hero';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { SocialProof } from '@/components/landing/SocialProof';

export default function HomePage() {
  return (
    <main className="max-w-5xl mx-auto">
      <Hero />
      <HowItWorks />
      <SocialProof />
    </main>
  );
}
