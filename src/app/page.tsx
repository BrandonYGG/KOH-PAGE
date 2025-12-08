'use client';

import dynamic from 'next/dynamic';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Services from '@/components/sections/services';
import WhyChooseUs from '@/components/sections/why-choose-us';
import Standards from '@/components/sections/contact';
import { Skeleton } from '@/components/ui/skeleton';

const Header = dynamic(() => import('@/components/layout/header'), {
  ssr: false,
  loading: () => <Skeleton className="w-full h-20" />,
});

const Projects = dynamic(() => import('@/components/sections/projects'), {
  ssr: false,
  loading: () => (
    <div className="container mx-auto px-4 md:px-6 py-16 md:py-24">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <Skeleton key={i} className="h-64 w-full" />
        ))}
      </div>
    </div>
  ),
});

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Projects />
        <Standards />
      </main>
      <Footer />
    </div>
  );
}
