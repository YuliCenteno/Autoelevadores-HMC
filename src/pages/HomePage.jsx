import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { trackContactClick } from '@/lib/analytics';
import {
  Wrench,
  Shield,
  Cog,
  Search,
  Droplet,
  Truck,
  MapPin,
  Clock,
  CheckCircle2,
  Phone,
  Mail,
  MapPin as MapPinIcon,
  AlarmClock as ClockIcon,
  X,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Maximize2
} from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ServiceCard from '@/components/ServiceCard.jsx';
import BenefitCard from '@/components/BenefitCard.jsx';
import BrandsCarousel from '@/components/BrandsCarousel.jsx';
import GalleryImage from '@/components/GalleryImage.jsx';

const WHATSAPP_NUMBER = '5493513488829';
const DEFAULT_WHATSAPP_MESSAGE =
  'Hola, vi la página web y necesito información sobre la reparación de un autoelevador.';

function openWhatsAppWithText(message) {
  trackContactClick('whatsapp');
  const encoded = encodeURIComponent(message.trim() || DEFAULT_WHATSAPP_MESSAGE);
  window.open(
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`,
    '_blank',
    'noopener,noreferrer'
  );
}

function getHighResUrl(url) {
  if (!url) return '';
  if (url.includes('/image/upload/')) {
    return url
      .replace('/f_auto,q_auto,w_900/', '/f_auto,q_auto:best,w_1600/')
      .replace('/w_900/', '/w_1600/');
  }
  return url;
}

function WhatsAppIcon({ className = 'w-5 h-5 mr-2 fill-current' }) {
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

function WhatsAppQuoteForm() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    service: 'Reparación de autoelevadores',
    locationType: 'En las instalaciones del cliente',
    equipment: '',
    details: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const lines = [
      'Hola Autoelevadores HMC, quiero consultar desde la web:',
      `• Servicio: ${formData.service}`,
      `• Modalidad: ${formData.locationType}`
    ];

    if (formData.name.trim()) {
      lines.push(`• Nombre: ${formData.name.trim()}`);
    }
    if (formData.company.trim()) {
      lines.push(`• Empresa: ${formData.company.trim()}`);
    }
    if (formData.equipment.trim()) {
      lines.push(`• Equipo / Marca: ${formData.equipment.trim()}`);
    }
    if (formData.details.trim()) {
      lines.push(`• Detalle o falla: ${formData.details.trim()}`);
    }

    openWhatsAppWithText(lines.join('\n'));
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-card border border-border rounded-2xl p-6 sm:p-8 space-y-5"
    >
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          Respuesta directa
        </span>
        <h3 className="text-xl font-semibold text-foreground mt-1">
          Armá tu consulta para WhatsApp
        </h3>
        <p className="text-sm text-muted-foreground mt-1">
          Completá los datos del equipo y se abrirá WhatsApp con el mensaje listo para enviar.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="wa-name"
            className="block text-sm font-medium text-foreground mb-1.5"
          >
            Nombre
          </label>
          <input
            id="wa-name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Ej. Martín Gómez"
            className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        <div>
          <label
            htmlFor="wa-company"
            className="block text-sm font-medium text-foreground mb-1.5"
          >
            Empresa / Depósito
          </label>
          <input
            id="wa-company"
            name="company"
            type="text"
            value={formData.company}
            onChange={handleChange}
            placeholder="Ej. Logística Córdoba"
            className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="wa-service"
            className="block text-sm font-medium text-foreground mb-1.5"
          >
            Tipo de servicio
          </label>
          <select
            id="wa-service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="Reparación de autoelevadores">Reparación de autoelevadores</option>
            <option value="Mantenimiento preventivo">Mantenimiento preventivo</option>
            <option value="Service técnico especializado">Service técnico especializado</option>
            <option value="Diagnóstico de fallas">Diagnóstico de fallas</option>
            <option value="Reparaciones hidráulicas y mecánicas">
              Reparaciones hidráulicas y mecánicas
            </option>
            <option value="Alquiler de autoelevadores">Alquiler de autoelevadores</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="wa-location"
            className="block text-sm font-medium text-foreground mb-1.5"
          >
            Dónde necesita la atención
          </label>
          <select
            id="wa-location"
            name="locationType"
            value={formData.locationType}
            onChange={handleChange}
            className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="En las instalaciones del cliente">En las instalaciones del cliente</option>
            <option value="En el taller de HMC">En el taller de HMC</option>
            <option value="A definir según diagnóstico">A definir según diagnóstico</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="wa-equipment"
          className="block text-sm font-medium text-foreground mb-1.5"
        >
          Marca, modelo o tipo de equipo
        </label>
        <input
          id="wa-equipment"
          name="equipment"
          type="text"
          value={formData.equipment}
          onChange={handleChange}
          placeholder="Ej. Toyota 2.5 tn a gas / hidráulico"
          className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      <div>
        <label
          htmlFor="wa-details"
          className="block text-sm font-medium text-foreground mb-1.5"
        >
          Falla o consulta
        </label>
        <textarea
          id="wa-details"
          name="details"
          rows={3}
          value={formData.details}
          onChange={handleChange}
          placeholder="Contanos brevemente qué falla presenta el equipo o qué necesitás cotizar..."
          className="w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        className="w-full bg-[#25D366] text-white hover:bg-[#20BA5A] transition-all duration-200 active:scale-[0.98]"
      >
        <WhatsAppIcon />
        Enviar consulta por WhatsApp
      </Button>
    </form>
  );
}

function GalleryModal({
  images,
  activeIndex,
  viewMode,
  onClose,
  onSelectIndex,
  onChangeViewMode
}) {
  const isOpen = activeIndex !== null;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (viewMode === 'single' && e.key === 'ArrowRight') {
        onSelectIndex((activeIndex + 1) % images.length);
      } else if (viewMode === 'single' && e.key === 'ArrowLeft') {
        onSelectIndex((activeIndex - 1 + images.length) % images.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, viewMode, images.length, onClose, onSelectIndex]);

  if (!isOpen) return null;

  const currentImage = images[activeIndex] || images[0];

  const handlePrev = () => {
    onSelectIndex((activeIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    onSelectIndex((activeIndex + 1) % images.length);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label="Galería de trabajos de Autoelevadores HMC"
      onClick={onClose}
    >
      {/* Barra superior */}
      <div
        className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-white/10 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="text-sm font-medium text-white/90">
          {viewMode === 'grid'
            ? `Todas las fotos (${images.length})`
            : `Foto ${activeIndex + 1} de ${images.length}`}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              onChangeViewMode(viewMode === 'grid' ? 'single' : 'grid')
            }
            className="inline-flex items-center gap-2 rounded-lg bg-white/10 hover:bg-white/20 px-3 py-2 text-xs sm:text-sm font-medium transition-colors"
          >
            {viewMode === 'grid' ? (
              <>
                <Maximize2 className="w-4 h-4" />
                Ver foto
              </>
            ) : (
              <>
                <LayoutGrid className="w-4 h-4" />
                Ver todas ({images.length})
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar galería"
            className="inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 p-2 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Contenido */}
      <div
        className="flex-1 overflow-y-auto px-4 sm:px-6 py-6"
        onClick={(e) => e.stopPropagation()}
      >
        {viewMode === 'grid' ? (
          <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
            {images.map((img, idx) => (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                onClick={() => {
                  onSelectIndex(idx);
                  onChangeViewMode('single');
                }}
                className={`group relative aspect-square rounded-xl overflow-hidden bg-white/5 border text-left transition-all ${
                  idx === activeIndex
                    ? 'border-primary ring-2 ring-primary'
                    : 'border-white/10 hover:border-white/40'
                }`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </button>
            ))}
          </div>
        ) : (
          <div className="h-full max-w-6xl mx-auto flex flex-col justify-between gap-4">
            <div className="relative flex-1 min-h-[300px] flex items-center justify-center">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Foto anterior"
                className="absolute left-0 sm:left-2 z-10 rounded-full bg-black/60 hover:bg-black/80 text-white p-2.5 sm:p-3 border border-white/15 transition-colors"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>

              <img
                src={getHighResUrl(currentImage.src)}
                alt={currentImage.alt}
                className="max-h-[65dvh] max-w-full rounded-xl object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={handleNext}
                aria-label="Foto siguiente"
                className="absolute right-0 sm:right-2 z-10 rounded-full bg-black/60 hover:bg-black/80 text-white p-2.5 sm:p-3 border border-white/15 transition-colors"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>

            <p className="text-center text-sm text-white/80 px-4">
              {currentImage.alt}
            </p>

            {/* Tira de miniaturas */}
            <div className="flex gap-2 overflow-x-auto pb-2 pt-1">
              {images.map((img, idx) => (
                <button
                  key={`thumb-${img.src}-${idx}`}
                  type="button"
                  onClick={() => onSelectIndex(idx)}
                  aria-label={`Ver foto ${idx + 1}: ${img.alt}`}
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 flex-shrink-0 rounded-lg overflow-hidden border transition-all ${
                    idx === activeIndex
                      ? 'border-white ring-2 ring-white opacity-100'
                      : 'border-white/15 opacity-55 hover:opacity-90'
                  }`}
                >
                  <img
                    src={img.src}
                    alt=""
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function HomePage() {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [lightboxViewMode, setLightboxViewMode] = useState('single');

  const services = [
    {
      icon: Wrench,
      title: 'Reparación de Autoelevadores',
      description:
        'Reparación integral de autoelevadores: evaluamos la falla y coordinamos la atención en taller o en las instalaciones del cliente.'
    },
    {
      icon: Shield,
      title: 'Mantenimiento Preventivo',
      description:
        'Mantenimiento preventivo y correctivo para atender el estado del equipo y las necesidades de operación de cada empresa.'
    },
    {
      icon: Cog,
      title: 'Service Técnico Especializado',
      description:
        'Service técnico para autoelevadores, con revisión de sus componentes y coordinación de los trabajos necesarios.'
    },
    {
      icon: Search,
      title: 'Diagnóstico de Fallas',
      description:
        'Revisión de fallas para identificar el problema del autoelevador y definir los pasos de reparación.'
    },
    {
      icon: Droplet,
      title: 'Reparaciones Hidráulicas y Mecánicas',
      description:
        'Reparación hidráulica y mecánica de autoelevadores, según el diagnóstico y el alcance requerido por el equipo.'
    },
    {
      icon: Truck,
      title: 'Alquiler de Autoelevadores',
      description:
        'Alquiler de autoelevadores para necesidades temporales. Consulte disponibilidad y condiciones para su operación.'
    }
  ];

  const benefits = [
    {
      icon: CheckCircle2,
      title: 'Menos tiempos de parada',
      description:
        'Evaluamos el alcance de la falla para resolver el problema con criterio práctico y mantener su operación activa.'
    },
    {
      icon: MapPin,
      title: 'Cobertura en Córdoba y plantas',
      description:
        'Trabajamos en nuestro taller o nos trasladamos a industrias, depósitos y centros de distribución de Córdoba.'
    },
    {
      icon: Cog,
      title: 'Especialización en el rubro',
      description:
        'Foco directo en autoelevadores: mecánica, hidráulica, torres, mantenimiento y respaldo ante picos de trabajo.'
    },
    {
      icon: Clock,
      title: 'Coordinación clara',
      description:
        'Definimos qué requiere el equipo, dónde conviene intervenir y cómo avanzar antes de iniciar cada tarea.'
    }
  ];

  const galleryImages = [
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942806/WhatsApp_Image_2026-05-20_at_9.02.35_PM_2.jpg',
      alt: 'Mantenimiento de autoelevador en Córdoba'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1795642929/1.jpg',
      alt: 'Trabajo técnico en autoelevador realizado por Autoelevadores HMC'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1795642958/2.jpg',
      alt: 'Revisión y mantenimiento de autoelevador en Córdoba'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1795642988/3.jpg',
      alt: 'Servicio de reparación en autoelevador'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1795642996/4.jpg',
      alt: 'Intervención técnica en equipo de elevación'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1795642997/5.jpg',
      alt: 'Asistencia mecánica e hidráulica de autoelevadores'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1795642997/6.jpg',
      alt: 'Trabajo reciente de Autoelevadores HMC en Córdoba'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942804/WhatsApp_Image_2026-05-20_at_9.02.33_PM_2.jpg',
      alt: 'Reparación de sistema hidráulico de autoelevador'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942806/WhatsApp_Image_2026-05-20_at_9.02.35_PM_1.jpg',
      alt: 'Revisión técnica de autoelevador en domicilio'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942806/WhatsApp_Image_2026-05-20_at_9.02.36_PM_2.jpg',
      alt: 'Service preventivo de autoelevadores en las instalaciones del cliente'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942806/WhatsApp_Image_2026-05-20_at_9.02.34_PM_3.jpg',
      alt: 'Reemplazo de componentes en un autoelevador'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1789323981/pa3.jpg',
      alt: 'Revisión técnica de autoelevador en domicilio'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1789323982/pa2.jpg',
      alt: 'Revisión técnica de autoelevador en domicilio'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1789323981/pa1.jpg',
      alt: 'Revisión técnica de autoelevador en domicilio'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1789323981/pa4.jpg',
      alt: 'Revisión técnica de autoelevador en domicilio'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1789323981/pa5.jpg',
      alt: 'Revisión técnica de autoelevador en domicilio'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942806/WhatsApp_Image_2026-05-20_at_9.02.35_PM.jpg',
      alt: 'Diagnóstico de motor de autoelevador'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942806/WhatsApp_Image_2026-05-20_at_9.02.34_PM.jpg',
      alt: 'Reparación de torre y uñas de elevación'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942805/WhatsApp_Image_2026-05-20_at_9.02.34_PM_2.jpg',
      alt: 'Servicio mecánico para autoelevadores'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942805/WhatsApp_Image_2026-05-20_at_9.02.33_PM.jpg',
      alt: 'Mantenimiento de flota de autoelevadores industriales'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942805/WhatsApp_Image_2026-05-20_at_9.02.33_PM_5.jpg',
      alt: 'Atención técnica de un autoelevador'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942804/WhatsApp_Image_2026-05-20_at_9.02.32_PM.jpg',
      alt: 'Service preventivo'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942804/WhatsApp_Image_2026-05-20_at_9.02.33_PM_9.jpg',
      alt: 'Trabajos de pintura autoelevador'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942805/WhatsApp_Image_2026-05-20_at_9.02.33_PM_7.jpg',
      alt: 'Inspección de componentes de un autoelevador'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942807/WhatsApp_Image_2026-05-20_at_9.02.36_PM.jpg',
      alt: 'Reparación de cilindros hidráulicos en Córdoba'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942806/WhatsApp_Image_2026-05-20_at_9.02.36_PM_1.jpg',
      alt: 'Traslado de un autoelevador en Córdoba'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942806/WhatsApp_Image_2026-05-20_at_9.02.35_PM_3.jpg',
      alt: 'Trabajo técnico en un autoelevador en Córdoba'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942805/WhatsApp_Image_2026-05-20_at_9.02.33_PM_11.jpg',
      alt: 'Ajuste e inspección técnica de un autoelevador'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942805/WhatsApp_Image_2026-05-20_at_9.02.33_PM_3.jpg',
      alt: 'Pintura Autoelevador'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942804/WhatsApp_Image_2026-05-20_at_9.02.33_PM_10.jpg',
      alt: 'Servicio de mantenimiento integral de Autoelevadores HMC'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942804/WhatsApp_Image_2026-05-20_at_9.02.33_PM_4.jpg',
      alt: 'Verificación de componentes mecánicos y lubricación'
    },
    {
      src: 'https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_900/v1786942805/WhatsApp_Image_2026-05-20_at_9.02.33_PM_12.jpg',
      alt: 'Reparación especializada de autoelevadores'
    }
  ];

  const handleGalleryClick = (e) => {
    const clickedImg = e.target.closest('img');
    if (!clickedImg) return;

    const currentSrc = clickedImg.getAttribute('src') || '';
    const foundIndex = galleryImages.findIndex(
      (item) =>
        item.src === currentSrc ||
        (currentSrc && (item.src.includes(currentSrc) || currentSrc.includes(item.src)))
    );

    setLightboxViewMode('single');
    setLightboxIndex(foundIndex >= 0 ? foundIndex : 0);
  };

  const handleWhatsApp = () => {
    openWhatsAppWithText(DEFAULT_WHATSAPP_MESSAGE);
  };

  return (
    <>
      <Helmet>
        <title>Autoelevadores HMC | Servicio Técnico y Mantenimiento en Córdoba</title>
        <meta
          name="description"
          content="Servicio técnico, reparación, mantenimiento y alquiler de autoelevadores en Córdoba. Autoelevadores HMC atiende empresas en taller y en sus instalaciones."
        />
        <link rel="canonical" href="https://autoelevadoreshmc.com.ar/" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://autoelevadoreshmc.com.ar/" />
        <meta
          property="og:title"
          content="Autoelevadores HMC | Servicio Técnico y Mantenimiento en Córdoba"
        />
        <meta
          property="og:description"
          content="Reparación, mantenimiento preventivo y correctivo, diagnóstico y alquiler de autoelevadores en Córdoba. Atención en taller o en sus instalaciones."
        />
        <meta
          property="og:image"
          content="https://res.cloudinary.com/crwsvgt8/image/upload/v1786942806/WhatsApp_Image_2026-05-20_at_9.02.35_PM_2.jpg"
        />
        <meta property="og:locale" content="es_AR" />
        <meta property="og:site_name" content="Autoelevadores HMC" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta
          name="twitter:title"
          content="Autoelevadores HMC | Servicio Técnico y Mantenimiento en Córdoba"
        />
        <meta
          name="twitter:description"
          content="Reparación, mantenimiento preventivo y correctivo, diagnóstico y alquiler de autoelevadores en Córdoba. Atención en taller o en sus instalaciones."
        />
        <meta
          name="twitter:image"
          content="https://res.cloudinary.com/crwsvgt8/image/upload/v1786942806/WhatsApp_Image_2026-05-20_at_9.02.35_PM_2.jpg"
        />
      </Helmet>

      <Header />

      <main className="pt-20">
        {/* Hero */}
        <section className="relative min-h-[92dvh] flex items-center bg-gradient-to-br from-muted via-background to-background">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src="https://res.cloudinary.com/crwsvgt8/image/upload/f_auto,q_auto,w_1600/v1786942806/WhatsApp_Image_2026-05-20_at_9.02.35_PM_2.jpg"
              alt=""
              className="w-full h-full object-cover opacity-10"
              fetchPriority="high"
            />
          </div>
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block text-xs sm:text-sm font-semibold tracking-wider uppercase text-primary mb-3">
                  Taller y atención en planta • Córdoba
                </span>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                  Servicio técnico y reparación de autoelevadores en Córdoba
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                  Autoelevadores HMC atiende a industrias, empresas de logística y transporte, depósitos y centros de distribución de Córdoba. Realizamos reparación, mantenimiento preventivo y correctivo, diagnóstico de fallas y alquiler, en taller o en las instalaciones de su empresa.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 active:scale-[0.98]"
                  >
                    <Link to="/contacto">Solicitar presupuesto</Link>
                  </Button>
                  <Button
                    onClick={handleWhatsApp}
                    size="lg"
                    className="bg-[#25D366] text-white hover:bg-[#20BA5A] transition-all duration-200 active:scale-[0.98]"
                  >
                    <WhatsAppIcon />
                    Contactar por WhatsApp
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Carrusel de Marcas */}
        <BrandsCarousel />

        {/* Servicios */}
        <section id="servicios" className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Nuestros servicios
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Soluciones completas para el mantenimiento y operación de su flota de autoelevadores en Córdoba
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <ServiceCard key={service.title} {...service} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Nosotros */}
        <section id="nosotros" className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Servicio técnico para empresas en Córdoba
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Autoelevadores HMC brinda servicio técnico exclusivo para autoelevadores y atiende a empresas industriales, de logística y transporte, depósitos y centros de distribución.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El trabajo puede coordinarse en el taller de reparación de autoelevadores de HMC en Córdoba o en las instalaciones del cliente. El servicio incluye diagnóstico de fallas, reparación integral y mantenimiento preventivo y correctivo.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  También ofrecemos alquiler de autoelevadores. Para solicitar un presupuesto, indique el tipo de equipo, la falla o tarea requerida y dónde necesita la atención.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="rounded-2xl border border-border bg-card p-6">
                  <Wrench className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Atención en taller</h3>
                  <p className="text-sm text-muted-foreground">
                    Servicio técnico para autoelevadores en el taller de HMC.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6">
                  <MapPin className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Atención en su empresa</h3>
                  <p className="text-sm text-muted-foreground">
                    Coordinación de trabajos en las instalaciones del cliente en Córdoba.
                  </p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-6">
                  <Truck className="w-8 h-8 text-primary mb-4" />
                  <h3 className="font-semibold text-foreground mb-2">Alquiler de autoelevadores</h3>
                  <p className="text-sm text-muted-foreground">
                    Consulte disponibilidad para una necesidad temporal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Video Reel */}
        <section className="py-16 bg-background border-b border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-5 space-y-4">
                <span className="text-primary text-sm font-semibold tracking-wider uppercase">
                  Atención en sus instalaciones
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  Mirá cómo trabajamos
                </h2>
                <p className="text-muted-foreground leading-relaxed">
                  Atención técnica para autoelevadores en las instalaciones de empresas, depósitos y centros de distribución de Córdoba.
                </p>
                <div className="pt-2">
                  <Button
                    onClick={handleWhatsApp}
                    size="lg"
                    className="bg-[#25D366] text-white hover:bg-[#20BA5A] transition-all duration-200 active:scale-[0.98]"
                  >
                    <WhatsAppIcon />
                    Consultar por tu equipo
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-7 flex justify-center">
                <div className="relative w-full max-w-[340px] aspect-[9/16] rounded-2xl overflow-hidden shadow-2xl border-4 border-card bg-black">
                  <video
                    src="https://res.cloudinary.com/crwsvgt8/video/upload/v1788988906/ReparacionDomicilio.mp4"
                    controls
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  >
                    Tu navegador no soporta el formato de video.
                  </video>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Galería */}
        <section id="galeria" className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Galería de trabajos
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
                Tocá cualquier foto para verla en grande o abrir toda la galería
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setLightboxIndex(0);
                  setLightboxViewMode('grid');
                }}
                className="gap-2"
              >
                <LayoutGrid className="w-4 h-4" />
                Ver todas las fotos ({galleryImages.length})
              </Button>
            </div>

            <div
              onClick={handleGalleryClick}
              className="w-full [&_img]:cursor-pointer"
            >
              <GalleryImage images={galleryImages} />
            </div>
          </div>
        </section>

        {/* Beneficios */}
        <section id="beneficios" className="py-20 bg-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                ¿Por qué elegirnos?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Un enfoque directo para el cuidado de su equipo y la continuidad operativa
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {benefits.map((benefit, index) => (
                <BenefitCard key={benefit.title} {...benefit} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* Contacto por WhatsApp */}
        <section id="contacto" className="py-20 bg-muted">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Contáctenos
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Solicite un presupuesto para reparación, mantenimiento, diagnóstico o alquiler de autoelevadores en Córdoba.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <WhatsAppQuoteForm />
              </div>
              <div className="space-y-8">
                <div className="bg-card border border-border rounded-2xl p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4">
                    Información de contacto
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">Teléfono / WhatsApp</p>
                        <a
                          href="tel:+5493513488829"
                          onClick={() => trackContactClick('phone')}
                          className="text-muted-foreground hover:text-primary transition-colors duration-200"
                        >
                          +54 9 3513 48-8829
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">Email</p>
                        <a
                          href="mailto:hmcserviciosg2014@gmail.com"
                          onClick={() => trackContactClick('email')}
                          className="text-muted-foreground hover:text-primary transition-colors duration-200"
                        >
                          hmcserviciosg2014@gmail.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPinIcon className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">Dirección</p>
                        <p className="text-muted-foreground">
                          C. del Riego &amp; Av. Rancagua, Córdoba, Argentina
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <ClockIcon className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-foreground">Horario de atención</p>
                        <p className="text-muted-foreground">
                          Lunes a viernes de 8:30 a 17:00 hs
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="bg-card border border-border rounded-2xl overflow-hidden h-64">
                  <iframe
                    title="Ubicación de Autoelevadores HMC en Córdoba"
                    src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3407.642236502509!2d-64.14692022439556!3d-31.34125207429647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzHCsDIwJzI4LjUiUyA2NMKwMDgnMzkuNiJX!5e0!3m2!1sen!2sar!4v1786998977187!5m2!1sen!2sar"
                    width="600"
                    height="450"
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <GalleryModal
        images={galleryImages}
        activeIndex={lightboxIndex}
        viewMode={lightboxViewMode}
        onClose={() => setLightboxIndex(null)}
        onSelectIndex={setLightboxIndex}
        onChangeViewMode={setLightboxViewMode}
      />

      <Footer />
    </>
  );
}

export default HomePage;