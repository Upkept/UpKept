import { Hero } from '../../components/Hero';
import { WhoWeAre } from '../../components/WhoWeAre';
import { WhatWeDo } from '../../components/WhatWeDo';
import { WhyUse } from '../../components/WhyUse';
import { ComponentsShowcase } from '../../components/ComponentsShowcase';
import { TestimonialsCTA } from '../../components/TestimonialsCTA';
import { Footer } from '../../components/Footer';
import { Kee } from '../../components/Kee';

export default function Page() {
  return (
    <main className="mx-auto max-w-6xl p-8 space-y-16">
      <Hero />
      <WhoWeAre />
      <WhatWeDo />
      <WhyUse />
      <ComponentsShowcase />
      <TestimonialsCTA />
      <Footer />
      <Kee />
    </main>
  );
}
