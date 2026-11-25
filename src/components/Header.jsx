import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trackContactClick } from '@/lib/analytics';

const WHATSAPP_URL =
  'https://wa.me/5493513488829?text=Hola,%20vi%20la%20p%C3%A1gina%20web%20y%20necesito%20informaci%C3%B3n%20sobre%20la%20reparaci%C3%B3n%20de%20un%20autoelevador.';

function WhatsAppIcon({ className = 'w-4 h-4 mr-2 fill-current' }) {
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

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Inicio' },
    { path: '/servicios', label: 'Servicios' },
    { path: '/contacto', label: 'Contacto' }
  ];

  const isActive = (path) => location.pathname === path;

  const handleWhatsApp = () => {
    trackContactClick('whatsapp');
    window.open(WHATSAPP_URL, '_blank', 'noopener,noreferrer');
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Logo / Marca */}
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-500/15 border border-yellow-500/30 text-yellow-500 transition-transform duration-200 group-hover:scale-105">
              <Wrench className="h-5 w-5" />
            </span>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg md:text-xl font-black tracking-tight text-yellow-500 leading-none select-none">
                Autoelevadores HMC
              </span>
              <span className="text-[11px] sm:text-xs text-muted-foreground mt-1 leading-none">
                Servicio técnico • Córdoba
              </span>
            </div>
          </Link>

          {/* Navegación Desktop */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-1.5 rounded-full bg-muted/60 p-1 border border-border/60"
          >
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-background text-primary shadow-2xs'
                      : 'text-foreground/80 hover:text-foreground hover:bg-background/50'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Acciones Desktop */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:+5493513488829"
              onClick={() => trackContactClick('phone')}
              className="inline-flex items-center gap-2 rounded-xl border border-border/80 bg-muted/40 px-3.5 py-2 text-sm font-medium text-foreground hover:bg-muted hover:text-primary transition-all duration-200"
            >
              <Phone className="w-4 h-4 text-primary" />
              <span>+54 9 3513 48-8829</span>
            </a>

            <Button
              onClick={handleWhatsApp}
              className="rounded-xl bg-[#25D366] text-white hover:bg-[#20BA5A] shadow-xs transition-all duration-200 active:scale-[0.98]"
            >
              <WhatsAppIcon />
              WhatsApp
            </Button>
          </div>

          {/* Botón Menú Mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center rounded-xl border border-border/80 bg-muted/40 p-2.5 text-foreground hover:bg-muted hover:text-primary transition-colors duration-200"
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú desplegable Mobile */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/98 backdrop-blur-md">
          <nav
            aria-label="Navegación móvil"
            className="max-w-7xl mx-auto px-4 py-4 space-y-2"
          >
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between py-2.5 px-4 rounded-xl text-sm font-medium transition-all duration-200 ${
                    active
                      ? 'bg-primary/10 text-primary font-semibold'
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-primary" />
                  )}
                </Link>
              );
            })}

            <div className="pt-2 border-t border-border/70 space-y-2.5">
              <a
                href="tel:+5493513488829"
                onClick={() => {
                  trackContactClick('phone');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2.5 py-2.5 px-4 rounded-xl border border-border/80 bg-muted/40 text-sm font-medium text-foreground hover:bg-muted transition-all duration-200"
              >
                <Phone className="w-4 h-4 text-primary" />
                <span>+54 9 3513 48-8829</span>
              </a>

              <Button
                onClick={handleWhatsApp}
                className="w-full h-11 rounded-xl bg-[#25D366] text-white hover:bg-[#20BA5A] transition-all duration-200 active:scale-[0.98]"
              >
                <WhatsAppIcon />
                Contactar por WhatsApp
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Header;