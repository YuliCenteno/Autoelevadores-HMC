import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { trackContactClick } from '@/lib/analytics';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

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

// Icono de WhatsApp reutilizable
const WhatsAppIcon = ({ className = 'w-5 h-5 mr-2' }) => (
  <svg
    className={`${className} fill-current`}
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.99c-.002 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c-.001 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662a11.87 11.87 0 005.71 1.455h.005c6.554 0 11.89-5.335 11.893-11.893 0-3.177-1.238-6.163-3.486-8.411" />
  </svg>
);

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
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
          Respuesta directa
        </span>
        <h2 className="text-2xl font-bold text-foreground mt-1">
          Armá tu consulta para WhatsApp
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Completá los datos del equipo y se abrirá WhatsApp con el mensaje listo para enviar.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contacto-wa-name"
            className="block text-sm font-medium text-foreground mb-1.5"
          >
            Nombre
          </label>
          <input
            id="contacto-wa-name"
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
            htmlFor="contacto-wa-company"
            className="block text-sm font-medium text-foreground mb-1.5"
          >
            Empresa / Depósito
          </label>
          <input
            id="contacto-wa-company"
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
            htmlFor="contacto-wa-service"
            className="block text-sm font-medium text-foreground mb-1.5"
          >
            Tipo de servicio
          </label>
          <select
            id="contacto-wa-service"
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
            htmlFor="contacto-wa-location"
            className="block text-sm font-medium text-foreground mb-1.5"
          >
            Dónde necesita la atención
          </label>
          <select
            id="contacto-wa-location"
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
          htmlFor="contacto-wa-equipment"
          className="block text-sm font-medium text-foreground mb-1.5"
        >
          Marca, modelo o tipo de equipo
        </label>
        <input
          id="contacto-wa-equipment"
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
          htmlFor="contacto-wa-details"
          className="block text-sm font-medium text-foreground mb-1.5"
        >
          Falla o consulta
        </label>
        <textarea
          id="contacto-wa-details"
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

function ContactoPage() {
  const handleWhatsApp = () => {
    openWhatsAppWithText(DEFAULT_WHATSAPP_MESSAGE);
  };

  return (
    <>
      <Helmet>
        <title>
          Contacto y presupuestos | Autoelevadores HMC Córdoba
        </title>

        <meta
          name="description"
          content="Solicite presupuesto a Autoelevadores HMC para reparación, mantenimiento o alquiler de autoelevadores en Córdoba. Atención en taller y en su empresa."
        />

        <link
          rel="canonical"
          href="https://autoelevadoreshmc.com.ar/contacto"
        />

        <meta property="og:type" content="website" />

        <meta
          property="og:url"
          content="https://autoelevadoreshmc.com.ar/contacto"
        />

        <meta
          property="og:title"
          content="Contacto y presupuestos | Autoelevadores HMC Córdoba"
        />

        <meta
          property="og:description"
          content="Solicite presupuesto para reparación, mantenimiento o alquiler de autoelevadores en Córdoba. Atención en taller y en las instalaciones del cliente."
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
          content="Contacto y presupuestos | Autoelevadores HMC Córdoba"
        />

        <meta
          name="twitter:description"
          content="Solicite presupuesto para reparación, mantenimiento o alquiler de autoelevadores en Córdoba."
        />

        <meta
          name="twitter:image"
          content="https://res.cloudinary.com/crwsvgt8/image/upload/v1786942806/WhatsApp_Image_2026-05-20_at_9.02.35_PM_2.jpg"
        />
      </Helmet>

      <Header />

      <main className="pt-20">
        <section className="py-20 bg-gradient-to-br from-muted via-background to-background">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            {/* ENCABEZADO */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Contacto para reparación y mantenimiento de autoelevadores en Córdoba
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Solicite un presupuesto e indique el tipo de autoelevador, la tarea requerida y si necesita atención en el taller o en las instalaciones de su empresa.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">

              {/* FORMULARIO DE CONSULTA WHATSAPP */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
                  <WhatsAppQuoteForm />
                </div>
              </motion.div>

              {/* DETALLES DE CONTACTO Y MAPA */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="space-y-6"
              >

                {/* INFORMACIÓN DE CONTACTO */}
                <div className="bg-card border border-border rounded-2xl p-8 shadow-sm">
                  <h2 className="text-2xl font-bold text-foreground mb-6">
                    Información de contacto
                  </h2>

                  <div className="space-y-6">

                    {/* TELÉFONO */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>

                      <div>
                        <p className="font-semibold text-foreground mb-1">
                          Teléfono
                        </p>

                        <a
                          href="tel:+5493513488829"
                          onClick={() => trackContactClick('phone')}
                          className="text-muted-foreground hover:text-primary transition-colors duration-200"
                        >
                          +54 9 3513 48-8829
                        </a>

                        <p className="text-sm text-muted-foreground mt-1">
                          Lunes a viernes de 8:30 a 17:00 hs
                        </p>
                      </div>
                    </div>

                    {/* WHATSAPP */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <MessageCircle className="w-6 h-6 text-primary" />
                      </div>

                      <div>
                        <p className="font-semibold text-foreground mb-1">
                          WhatsApp
                        </p>

                        <Button
                          onClick={handleWhatsApp}
                          className="p-0 h-auto bg-[#25D366] text-white hover:bg-[#20BA5A] px-4 py-2 rounded-lg transition-all duration-200 active:scale-[0.98]"
                        >
                          <WhatsAppIcon />
                          WhatsApp
                        </Button>

                        <p className="text-sm text-muted-foreground mt-1">
                          Comuníquese directamente con nosotros
                        </p>
                      </div>
                    </div>

                    {/* EMAIL */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-6 h-6 text-primary" />
                      </div>

                      <div>
                        <p className="font-semibold text-foreground mb-1">
                          Email
                        </p>

                        <a
                          href="mailto:hmcserviciosg2014@gmail.com"
                          onClick={() => trackContactClick('email')}
                          className="text-muted-foreground hover:text-primary transition-colors duration-200"
                        >
                          hmcserviciosg2014@gmail.com
                        </a>

                        <p className="text-sm text-muted-foreground mt-1">
                          Envíenos su consulta o solicitud de presupuesto
                        </p>
                      </div>
                    </div>

                    {/* DIRECCIÓN */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-primary" />
                      </div>

                      <div>
                        <p className="font-semibold text-foreground mb-1">
                          Dirección
                        </p>

                        <p className="text-muted-foreground">
                          C. del Riego &amp; Av. Rancagua, Córdoba, Argentina
                        </p>
                      </div>
                    </div>

                    {/* HORARIO */}
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-primary" />
                      </div>

                      <div>
                        <p className="font-semibold text-foreground mb-1">
                          Horario de atención
                        </p>

                        <p className="text-muted-foreground">
                          Lunes a viernes de 8:30 a 17:00 hs
                        </p>
                      </div>
                    </div>

                  </div>
                </div>

                {/* MAPA */}
                <div className="bg-card border border-border rounded-2xl overflow-hidden h-80 shadow-sm">
                  <iframe
                    title="Ubicación de Autoelevadores HMC en Córdoba"
                    src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3407.642236502509!2d-64.14692022439556!3d-31.34125207429647!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzHCsDIwJzI4LjUiUyA2NMKwMDgnMzkuNicJX!5e0!3m2!1sen!2sar!4v1786998977187!5m2!1sen!2sar"
                    className="w-full h-full border-0"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                </div>

              </motion.div>
            </div>

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl p-8 md:p-12 text-center border border-primary/20"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                ¿Necesita atención para su autoelevador?
              </h2>

              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto leading-relaxed">
                Comuníquese con Autoelevadores HMC y coordinamos la atención
                de su equipo.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">

                {/* LLAMAR */}
                <Button
                  asChild
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 active:scale-[0.98]"
                >
                  <a
                    href="tel:+5493513488829"
                    onClick={() => trackContactClick('phone')}
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Llamar ahora
                  </a>
                </Button>

                {/* WHATSAPP */}
                <Button
                  onClick={handleWhatsApp}
                  size="lg"
                  className="bg-[#25D366] text-white hover:bg-[#20BA5A] transition-all duration-200 active:scale-[0.98]"
                >
                  <WhatsAppIcon />
                  WhatsApp
                </Button>

              </div>
            </motion.div>

          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default ContactoPage;