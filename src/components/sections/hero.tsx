import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <section className="relative h-[80dvh] w-full flex items-center justify-center text-center text-white">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-primary/70" />
      <div className="relative z-10 px-4 flex flex-col items-center">
        <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight animate-fade-in-up">
          Construyendo el futuro, hoy.
        </h1>
        <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90 animate-fade-in-up animation-delay-300">
          En Construcciones Avanzadas KOH, transformamos ideas en realidades. Calidad, confianza e innovación en cada proyecto.
        </p>
        <Link href="#services" className="mt-8 animate-fade-in-up animation-delay-600">
          <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
            Nuestros Servicios
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
      </div>
    </section>
  );
}
