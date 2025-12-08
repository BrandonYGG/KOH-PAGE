import Link from "next/link";
import Image from "next/image";

const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
  );
  
const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>
);

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
);

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M21 8.1a4.9 4.9 0 0 0-4.4-4.7C14.7 3 12 5.1 12 8.1v7.4A4.5 4.5 0 1 1 7.5 11"/>
    </svg>
);

const GmailIcon = (props: React.SVGProps<SVGSVGElement>) => (
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
);


export default function Footer() {
  const year = 2024;

  return (
    <footer className="bg-secondary text-secondary-foreground py-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-start">
            <Link href="#" className="flex items-center gap-2 mb-4" prefetch={false}>
              <Image src="https://scontent.fmex3-2.fna.fbcdn.net/v/t39.30808-6/447004259_122105767034330655_3325127721875964006_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeH24_K3C-cWk834ykM5zvTZ7VgYDBvQ0TPtWBgMG9DRM41jV08WqGl_INP82MI8y-kn2RSrhv-pJnIM9myochOT&_nc_ohc=WLGDznsgwQgQ7kNvwE-95kJ&_nc_oc=Adn0EtnBPTRfZUo8T0hEFHKJEJlkGgp2-4p5i5yWoTzm_UprBNjdR8wvG0bXjpbVKN3OXoo72lzC_qul4CKuO5zC&nc_zt=23&_nc_ht=scontent.fmex3-2.fna&_nc_gid=Ibt_EQQ2S9fMyJwYiC-Tug&oh=00_Aflru3RUgRVl1_AZZttREEapHJaWZpMjpGtro-C6NOaR-Q&oe=693C046F" alt="Construcciones Avanzadas KOH Logo" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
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
              <li><Link href="#standards" className="text-sm hover:text-primary" prefetch={false}>Estándares</Link></li>
            </ul>
          </div>
          <div className="flex flex-col items-start md:items-end">
            <h4 className="font-headline text-lg font-semibold mb-4">Contacto</h4>
            <div className="flex space-x-4">
                <Link href="#" aria-label="Facebook" className="text-muted-foreground transition-transform duration-300 hover:-translate-y-1" prefetch={false}><FacebookIcon className="h-6 w-6 text-[#1877F2]" /></Link>
                <Link href="#" aria-label="Instagram" className="text-muted-foreground transition-transform duration-300 hover:-translate-y-1" prefetch={false}><InstagramIcon className="h-6 w-6 text-[#E1306C]" /></Link>
                <Link href="#" aria-label="WhatsApp" className="text-muted-foreground transition-transform duration-300 hover:-translate-y-1" prefetch={false}><WhatsAppIcon className="h-6 w-6 text-[#25D366]" /></Link>
                <Link href="#" aria-label="TikTok" className="text-muted-foreground transition-transform duration-300 hover:-translate-y-1" prefetch={false}><TikTokIcon className="h-6 w-6 text-black" /></Link>
            </div>
            <div className="flex items-center gap-2 mt-4">
              <Link href="mailto:contacto@koh.com" aria-label="Gmail" className="text-muted-foreground transition-transform duration-300 hover:-translate-y-1" prefetch={false}>
                <GmailIcon className="h-6 w-6 text-[#D44638]" />
              </Link>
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
