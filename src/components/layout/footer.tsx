import Link from "next/link";
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { MdOutlineMail } from "react-icons/md";
import Image from "next/image";

const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 288 512"
    {...props}
  >
    <path d="M288 80.2v83.5c-16.1-2.4-32.9-3.7-50.1-3.7-65.4 0-118.5 53.1-118.5 118.5v233.5H1.4V80.2h117.1v233.5c0-21.3 17.3-38.6 38.6-38.6 21.3 0 38.6 17.3 38.6 38.6V80.2H288z" />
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
              <Image src="https://scontent-lax3-2.xx.fbcdn.net/v/t39.30808-6/447004259_122105767034330655_3325127721875964006_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeH24_K3C-cWk834ykM5zvTZ7VgYDBvQ0TPtWBgMG9DRM41jV08WqGl_INP82MI8y-kn2RSrhv-pJnIM9myochOT&_nc_ohc=WLGDznsgwQgQ7kNvwHEw_NP&_nc_oc=Adl8rNM3Ji-p9k05_q14I6KPMxwXBSZS82CuU-qvpO_EOmSTEs2pzzk_rDqtJwViEjA&_nc_zt=23&_nc_ht=scontent-lax3-2.xx&_nc_gid=_t9O-B1HkllFPZlJ0CMawQ&oh=00_AfmKIebpK5ILmv_A9ux6-wGGlekwE-uvGQ9NojtpIs1dVg&oe=693AEB2F" alt="Construcciones Avanzadas KOH Logo" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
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
              <Link href="#" aria-label="Facebook" className="text-muted-foreground transition-transform duration-300 hover:-translate-y-1" prefetch={false}><FaFacebookF className="h-6 w-6 text-[#1877F2]" /></Link>
              <Link href="#" aria-label="Instagram" className="text-muted-foreground transition-transform duration-300 hover:-translate-y-1" prefetch={false}><FaInstagram className="h-6 w-6 text-[#E1306C]" /></Link>
              <Link href="#" aria-label="WhatsApp" className="text-muted-foreground transition-transform duration-300 hover:-translate-y-1" prefetch={false}><FaWhatsapp className="h-6 w-6 text-[#25D366]" /></Link>
              <Link href="#" aria-label="TikTok" className="text-muted-foreground transition-transform duration-300 hover:-translate-y-1" prefetch={false}><TikTokIcon className="h-6 w-6 text-black" /></Link>
              <Link href="mailto:contacto@koh.com" aria-label="Email" className="text-muted-foreground transition-transform duration-300 hover:-translate-y-1" prefetch={false}><MdOutlineMail className="h-6 w-6 text-[#D44638]" /></Link>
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
