import Image from 'next/image';
import { Phone, Mail, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Contact() {
  const mapImage = PlaceHolderImages.find(p => p.id === 'contact-map');

  return (
    <section id="contact" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">
            Contacto
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Estamos listos para escuchar sobre tu próximo proyecto. ¡Hablemos!
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="bg-primary text-primary-foreground p-3 rounded-md mt-1">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-headline text-xl font-semibold">Teléfono</h3>
                <p className="text-muted-foreground">Llámanos para una consulta directa.</p>
                <a href="tel:+123456789" className="text-lg text-primary hover:underline">
                  +1 (234) 567-890
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-primary text-primary-foreground p-3 rounded-md mt-1">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-headline text-xl font-semibold">Email</h3>
                <p className="text-muted-foreground">Envíanos los detalles de tu proyecto.</p>
                <a href="mailto:contacto@koh.com" className="text-lg text-primary hover:underline">
                  contacto@koh.com
                </a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="bg-primary text-primary-foreground p-3 rounded-md mt-1">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-headline text-xl font-semibold">Oficina</h3>
                <p className="text-muted-foreground">Visítanos en nuestra sede central.</p>
                <p className="text-lg text-foreground">
                  123 Av. Principal, Ciudad, País
                </p>
              </div>
            </div>
          </div>
          <div className="relative h-96 w-full">
            {mapImage && (
              <Card className="overflow-hidden h-full shadow-lg rounded-lg">
                <CardContent className="p-0 h-full">
                  <Image
                    src={mapImage.imageUrl}
                    alt={mapImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={mapImage.imageHint}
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
