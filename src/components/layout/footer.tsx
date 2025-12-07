
'use client';

import { useState, useEffect } from 'react';
import Link from "next/link";
import { HardHat, Twitter, Facebook, Linkedin } from "lucide-react";

export default function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="bg-secondary text-secondary-foreground py-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-start">
            <Link href="#" className="flex items-center gap-2 mb-4" prefetch={false}>
              <HardHat className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline text-primary">
                Construcciones KOH
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Construyendo el futuro con bases sólidas y confianza.
            </p>
          </div>
          <div className="flex flex-col items-start md:items-center">
            <h4 className="font-headline text-lg font-semibold mb-4">Navegación</h4>
            <ul className="space-y-2">
              <li><Link href="#about" className="text-sm hover:text-primary" prefetch={false}>Quiénes Somos</Link></li>
              <li><Link href="#services" className="text-sm hover:text-primary" prefetch={false}>Servicios</Link></li>
              <li><Link href="#projects" className="text-sm hover:text-primary" prefetch={false}>Proyectos</Link></li>
              <li><Link href="#contact" className="text-sm hover:text-primary" prefetch={false}>Contacto</Link></li>
            </ul>
          </div>
          <div className="flex flex-col items-start md:items-end">
            <h4 className="font-headline text-lg font-semibold mb-4">Síguenos</h4>
            <div className="flex space-x-4">
              <Link href="#" className="text-muted-foreground hover:text-primary" prefetch={false}><Twitter className="h-6 w-6" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary" prefetch={false}><Facebook className="h-6 w-6" /></Link>
              <Link href="#" className="text-muted-foreground hover:text-primary" prefetch={false}><Linkedin className="h-6 w-6" /></Link>
            </div>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear || new Date().getFullYear()} Construcciones Avanzadas KOH. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
