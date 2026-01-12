'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Eye, ImageIcon } from 'lucide-react';
import projectsData from '@/lib/projects-data.json';
import { ScrollArea } from '../ui/scroll-area';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

interface Project {
  id: string;
  title: string;
  description: string;
  beforeImageUrl: string;
  gallery: string[];
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const projects: Project[] = projectsData;

  return (
    <section id="projects" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">
            Nuestros Proyectos
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Explora una selección de nuestros trabajos, donde la calidad y la
            innovación se encuentran.
          </p>
        </div>

        <Dialog onOpenChange={(isOpen) => !isOpen && setSelectedProject(null)}>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {projects.map((project) => (
              <DialogTrigger
                asChild
                key={project.id}
                onClick={() => setSelectedProject(project)}
              >
                <div className="block group cursor-pointer">
                  <Card className="overflow-hidden shadow-lg transform transition-transform duration-300 hover:-translate-y-2 h-full flex flex-col">
                    <CardContent className="p-0 relative">
                      <div className="relative aspect-video bg-muted/50">
                        <Image
                          src={project.beforeImageUrl}
                          alt={`Miniatura del proyecto ${project.title}`}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                        <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                          <Eye className="h-10 w-10 text-white" />
                        </div>
                      </div>
                    </CardContent>
                    <CardHeader className="flex-grow">
                      <CardTitle className="font-headline text-lg">
                        {project.title}
                      </CardTitle>
                      <CardDescription className="text-sm pt-2 h-16 overflow-hidden">{project.description}</CardDescription>
                    </CardHeader>
                  </Card>
                </div>
              </DialogTrigger>
            ))}
          </div>

          {selectedProject && (
            <DialogContent className="max-w-4xl w-full h-[90dvh] flex flex-col">
              <DialogHeader>
                <DialogTitle className="text-2xl font-headline">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription>{selectedProject.description}</DialogDescription>
              </DialogHeader>
              <ScrollArea className="flex-grow pr-4 -mr-4">
                {selectedProject.gallery && selectedProject.gallery.length > 0 ? (
                  <Carousel className="w-full relative">
                    <CarouselContent>
                      {selectedProject.gallery.map((imageUrl, index) => (
                        <CarouselItem key={index}>
                          <div className="relative w-full min-h-[70dvh] bg-muted/10 rounded-md flex justify-center items-start py-4">
                            <Image
                              src={imageUrl}
                              alt={`Imagen ${index + 1} del proyecto ${selectedProject.title}`}
                              width={800}
                              height={1200}
                              className="object-contain w-auto h-auto max-w-full max-h-full"
                              unoptimized
                            />
                          </div>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 z-10" />
                    <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 z-10" />
                  </Carousel>
                ) : (
                  <div className="relative w-full min-h-[50dvh] bg-muted/50 rounded-md flex items-center justify-center">
                    <ImageIcon className="h-24 w-24 text-muted-foreground/50" />
                  </div>
                )}
              </ScrollArea>
            </DialogContent>
          )}
        </Dialog>
      </div>
    </section>
  );
}
