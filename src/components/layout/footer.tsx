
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
    stroke="currentColor"
    strokeWidth="0.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16.75 13.96c-.25-.13-1.48-.73-1.71-.81-.23-.08-.39-.13-.56.13-.17.25-.65.81-.79.98-.15.17-.29.18-.54.06-.25-.12-1.06-.39-2.02-1.25-.75-.66-1.25-1.48-1.41-1.73-.16-.25-.02-.38.12-.51.12-.11.27-.29.4-.4.14-.13.18-.22.26-.37.08-.15.04-.28-.02-.4-0.07-.12-.56-1.36-.77-1.87-.2-.5-.41-.43-.56-.43h-.52c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.64.13.2 1.77 2.76 4.31 3.79 2.54 1.03 2.54.69 2.99.63.45-.06 1.48-.6 1.69-._81.21-.2.21-.38.14-.51z" />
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
