import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';

export default function About() {
  const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us');

  return (
    <section id="about" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">
              Quiénes Somos
            </h2>
            <p className="text-lg text-muted-foreground">
              Con más de 20 años de experiencia en el sector, Construcciones Avanzadas KOH se ha consolidado como un referente de calidad y compromiso. Nuestra historia está cimentada en la pasión por construir y el deseo de superar las expectativas de nuestros clientes.
            </p>
            <div className="space-y-3">
              <div>
                <h3 className="font-headline font-semibold text-xl">Misión</h3>
                <p className="text-muted-foreground">
                  Ejecutar proyectos de construcción de alta calidad que no solo cumplan con las especificaciones técnicas, sino que también contribuyan positivamente al entorno y a la vida de las personas.
                </p>
              </div>
              <div>
                <h3 className="font-headline font-semibold text-xl">Valores</h3>
                <p className="text-muted-foreground">
                  Integridad, Innovación, Seguridad y Satisfacción del Cliente son los pilares que guían cada una de nuestras acciones y decisiones.
                </p>
              </div>
            </div>
          </div>
          <div className="relative h-80 md:h-full w-full">
            {aboutImage && (
              <Card className="overflow-hidden h-full shadow-lg">
                <CardContent className="p-0 h-full">
                  <Image
                    src={aboutImage.imageUrl}
                    alt={aboutImage.description}
                    width={800}
                    height={600}
                    className="object-cover h-full w-full transform transition-transform duration-500 hover:scale-105"
                    data-ai-hint={aboutImage.imageHint}
                  />
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
