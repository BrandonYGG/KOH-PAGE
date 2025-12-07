
import Link from "next/link";
import { HardHat, Instagram, Facebook, Linkedin, Mail } from "lucide-react";

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="0"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.05-4.84-.95-6.43-2.8-1.59-1.87-2.32-4.2-1.86-6.33.32-1.45 1.11-2.69 2.22-3.51 1.22-.91 2.69-1.39 4.18-1.36.11 2.09.08 4.18.01 6.27a2.5 2.5 0 0 1-2.48 2.51c-1.36.03-2.62-.96-2.96-2.23-.23-.84-.18-1.73.08-2.54.38-1.21 1.24-2.15 2.4-2.6.45-.17.92-.3 1.4-.38.11-2.17.07-4.34.02-6.51-.01-.2-.02-.4-.03-.6 0-1.89.01-3.78.02-5.67Z" />
  </svg>
);

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 12c0 1.75.45 3.49 1.32 5l-1.2 4.38 4.5-1.18c1.45.78 3.08 1.2 4.79 1.2h.01c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zM17.17 15.4c-.2-.11-1.18-.58-1.36-.65-.18-.07-.31-.11-.44.11-.13.22-.51.65-.63.78-.12.13-.24.15-.44.05-.2-.1-1-1-1.89-1.88-1.36-1.36-1.52-1.52-2-2.5-1.52-2-1.52-2-1.52-2-1.52-2-.5-1.13-.5-1.13.24-.28.48-.46.6-.6.12-.14.16-.24.24-.4.08-.15.04-.28-.02-.4-.07-.12-.44-1.07-.6-1.47-.16-.4-.32-.34-.44-.34h-.4c-.13 0-.31.04-.48.22-.17.17-.65.64-.65 1.56 0 .92.67 1.81.76 1.94.1.13 1.39 2.18 3.37 2.99 1.98.81 1.98.54 2.33.51.35-.03 1.18-.48 1.35-.95.17-.46.17-.86.12-.95z" />
  </svg>
);


export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground py-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-start">
            <Link href="#" className="flex items-center gap-2 mb-4" prefetch={false}>
              <HardHat className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline text-primary">
                Construcciones Avanzadas KOH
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
              <Link href="#" aria-label="Facebook" className="text-muted-foreground hover:text-primary" prefetch={false}><Facebook className="h-6 w-6" /></Link>
              <Link href="#" aria-label="Instagram" className="text-muted-foreground hover:text-primary" prefetch={false}><Instagram className="h-6 w-6" /></Link>
              <Link href="#" aria-label="WhatsApp" className="text-muted-foreground hover:text-primary" prefetch={false}><WhatsAppIcon className="h-6 w-6" /></Link>
              <Link href="#" aria-label="TikTok" className="text-muted-foreground hover:text-primary" prefetch={false}><TikTokIcon className="h-6 w-6" /></Link>
              <Link href="mailto:contacto@koh.com" aria-label="Email" className="text-muted-foreground hover:text-primary" prefetch={false}><Mail className="h-6 w-6" /></Link>
              <Link href="#" aria-label="LinkedIn" className="text-muted-foreground hover:text-primary" prefetch={false}><Linkedin className="h-6 w-6" /></Link>
            </div>
          </div>
        </div>
        <div className="border-t mt-8 pt-6 text-center text-sm text-muted-foreground">
           <p>&copy; {year} Construcciones Avanzadas KOH. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
