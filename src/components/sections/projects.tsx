'use client';

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { projects } from '@/lib/projects-data';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { ZoomIn } from 'lucide-react';

export default function Projects() {
  return (
    <section id="projects" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">
            Nuestros Proyectos
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Explora una selección de nuestro trabajo. Haz clic en un proyecto para ver la imagen en detalle.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {projects.map((project) => (
            <Dialog key={project.id}>
              <DialogTrigger asChild>
                <div className="block group cursor-pointer">
                  <Card className="overflow-hidden shadow-lg h-full transform transition-transform duration-300 hover:-translate-y-2">
                    <CardHeader>
                      <CardTitle className="font-headline text-lg">{project.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0 relative">
                      <div className="relative aspect-video">
                        <Image
                          src={project.afterImageUrl}
                          alt={`Proyecto terminado - ${project.title}`}
                          width={600}
                          height={400}
                          className="object-cover h-full w-full transition-transform duration-300 group-hover:scale-105"
                          data-ai-hint={project.afterImageHint}
                        />
                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <ZoomIn className="h-10 w-10 text-white" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </DialogTrigger>
              <DialogContent className="max-w-4xl p-2 h-[90vh] flex flex-col">
                <DialogHeader>
                  <DialogTitle>{project.title}</DialogTitle>
                </DialogHeader>
                <div className="flex-1 relative">
                  <Image
                    src={project.dialogImageUrl || project.afterImageUrl}
                    alt={`Proyecto terminado - ${project.title}`}
                    fill
                    className="object-contain rounded-md"
                  />
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
