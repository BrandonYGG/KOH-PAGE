'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { projects } from '@/lib/projects-data';
import { RefreshCw } from 'lucide-react';

export default function Projects() {
  const [visibleImage, setVisibleImage] = useState<{ [key: string]: 'before' | 'after' }>({});

  const handleImageClick = (id: string) => {
    setVisibleImage(prev => ({
      ...prev,
      [id]: prev[id] === 'before' ? 'after' : 'before',
    }));
  };

  return (
    <section id="projects" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-primary">
            Nuestros Proyectos
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Explora nuestro trabajo. Haz clic en una imagen para ver el antes y después.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {projects.map((project) => {
            const currentView = visibleImage[project.id] || 'after';
            const imageUrl = currentView === 'before' ? project.beforeImageUrl : project.afterImageUrl;
            const imageAlt = currentView === 'before' ? `Antes - ${project.title}` : `Después - ${project.title}`;

            return (
              <Card key={project.id} className="overflow-hidden shadow-lg group transform transition-transform duration-300 hover:-translate-y-2">
                <CardHeader>
                  <CardTitle className="font-headline text-lg truncate">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-0 relative">
                  <div 
                    className="relative aspect-video cursor-pointer"
                    onClick={() => handleImageClick(project.id)}
                  >
                    <Image
                      src={imageUrl}
                      alt={imageAlt}
                      width={600}
                      height={400}
                      className="object-cover h-full w-full transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={currentView === 'before' ? project.beforeImageHint : project.afterImageHint}
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <RefreshCw className="h-10 w-10 text-white" />
                    </div>
                    <div className="absolute bottom-2 right-2 bg-background/80 text-foreground text-xs px-2 py-1 rounded-md">
                      {currentView === 'before' ? 'Antes' : 'Después'}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
