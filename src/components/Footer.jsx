import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Wrench, Clock } from 'lucide-react';
import { trackContactClick } from '@/lib/analytics';

const WHATSAPP_URL =
  'https://wa.me/5493513488829?text=Hola,%20vi%20la%20p%C3%A1gina%20web%20y%20necesito%20informaci%C3%B3n%20sobre%20la%20reparaci%C3%B3n%20de%20un%20autoelevador.';

function WhatsAppIcon({ className = 'w-4 h-4 fill-current' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c-.001 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662a11.87 11.87 0 005.71 1.455h.005c6.554 0 11.89-5.335 11.893-11.893 0-3.177-1.238-6.163-3.486-8.411" />
    </svg>
  );
}

function Footer() {
  const handleWhatsApp = () => {
    trackContactClick('whatsapp');
    window.open(WHATSAPP_URL, '_blank', 'noopener,noreferrer');
  };

  return (
    <footer className="bg-secondary text-secondary-foreground border-t border-secondary-foreground/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-10">
          {/* Marca y resumen */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-500/15 border border-yellow-500/30 text-yellow-500">
                <Wrench className="h-5 w-5" />
              </span>
              <div>
                <span className="block text-xl font-black tracking-tight text-secondary-foreground leading-none">
                  Autoelevadores HMC
                </span>
                <p className="text-xs text-secondary-foreground/70 mt-1">
                  Servicio técnico especializado
                </p>
              </div>
            </div>

            <p className="text-sm text-secondary-foreground/80 leading-relaxed max-w-md">
              Servicio técnico, reparación, mantenimiento preventivo y correctivo, diagnóstico y alquiler de autoelevadores en Córdoba, en taller o en las instalaciones de su empresa.
            </p>

            <div className="inline-flex items-center gap-2 rounded-lg bg-secondary-foreground/5 px-3 py-1.5 text-xs text-secondary-foreground/75">
              <Clock className="w-3.5 h-3.5 text-primary" />
              <span>Lunes a viernes de 8:30 a 17:00 hs</span>
            </div>
          </div>

          {/* Contacto */}
          <div className="lg:col-span-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-secondary-foreground/90 mb-4 block">
              Contacto
            </span>

            <div className="space-y-3.5">
              <a
                href="tel:+5493513488829"
                onClick={() => trackContactClick('phone')}
                className="group flex items-center gap-3 text-sm text-secondary-foreground/80 hover:text-primary transition-colors duration-200"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary-foreground/10 group-hover:bg-primary/15 transition-colors">
                  <Phone className="w-4 h-4" />
                </span>
                <span>+54 9 3513 48-8829</span>
              </a>

              <a
                href="mailto:hmcserviciosg2014@gmail.com"
                onClick={() => trackContactClick('email')}
                className="group flex items-center gap-3 text-sm text-secondary-foreground/80 hover:text-primary transition-colors duration-200"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary-foreground/10 group-hover:bg-primary/15 transition-colors">
                  <Mail className="w-4 h-4" />
                </span>
                <span className="break-all">hmcserviciosg2014@gmail.com</span>
              </a>

              <div className="flex items-start gap-3 text-sm text-secondary-foreground/80">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary-foreground/10 flex-shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </span>
                <span className="leading-snug">
                  C. del Riego &amp; Av. Rancagua, Córdoba, Argentina
                </span>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  aria-label="Contactar por WhatsApp"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25D366]/15 hover:bg-[#25D366]/25 border border-[#25D366]/30 px-3.5 py-2 text-sm font-medium text-[#25D366] transition-all duration-200 cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4 fill-current" />
                  <span>Consultar por WhatsApp</span>
                </button>
              </div>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div className="lg:col-span-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-secondary-foreground/90 mb-4 block">
              Enlaces rápidos
            </span>

            <nav aria-label="Enlaces del pie de página" className="space-y-2.5">
              <Link
                to="/"
                className="block text-sm text-secondary-foreground/80 hover:text-primary hover:translate-x-0.5 transition-all duration-200"
              >
                Inicio
              </Link>
              <Link
                to="/servicios"
                className="block text-sm text-secondary-foreground/80 hover:text-primary hover:translate-x-0.5 transition-all duration-200"
              >
                Servicios
              </Link>
              <Link
                to="/contacto"
                className="block text-sm text-secondary-foreground/80 hover:text-primary hover:translate-x-0.5 transition-all duration-200"
              >
                Contacto
              </Link>
            </nav>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="pt-8 border-t border-secondary-foreground/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-secondary-foreground/60">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} Autoelevadores HMC. Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-2">
            <span>Córdoba, Argentina</span>
            <span aria-hidden="true">·</span>
            <a
              href="https://github.com/YuliCenteno"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors duration-200"
            >
              Desarrollado por ZCS Systems
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;