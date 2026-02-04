'use client';

import { motion } from 'framer-motion';
import { MapPin, Mail, Clock, ExternalLink } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function SobreSection() {
  const { data } = useStore();

  const openWhatsApp = () => {
    const phone = data?.contact?.whatsapp || '+34123456789';
    window.open(`https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=Hola!%20Quiero%20saber%20más%20sobre%20La%20Otra%20Sala`, '_blank');
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <div className="relative bg-gradient-to-br from-orange to-orange/80 text-cream py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src="/images/outro-bg.png" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl lg:text-7xl font-condensed uppercase leading-none mb-6">
              Eso es<br/>La Otra Sala
            </h1>
            <p className="text-2xl font-light mb-3">La otra sala de tu casa.</p>
            <p className="text-2xl font-light">La otra sala de tu cabeza.</p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Philosophy */}
        <div className="mb-16">
          <h2 className="text-4xl font-condensed uppercase text-orange mb-6">Nuestra Filosofía</h2>
          <div className="space-y-6 text-lg text-green/80 leading-relaxed">
            <p>
              <span className="font-bold text-orange text-2xl">ES CREATIVIDAD.</span> Ideas que aparecen cuando compartes espacio con otras mentes inquietas.
            </p>
            <p>
              <span className="font-bold text-orange text-2xl">ES EXPRESIÓN.</span> Un espacio donde puedes probar, crear y ser.
            </p>
            <p>
              <span className="font-bold text-orange text-2xl">ES ARTE.</span> En los talleres, en los detalles, en las personas.
            </p>
            <p>
              <span className="font-bold text-orange text-2xl">ES AMIGXS.</span> Personas con las que compartes tiempo, proyectos y café.
            </p>
            <p>
              <span className="font-bold text-orange text-2xl">ES COMUNIDAD.</span> En los talleres, en los detalles, en las personas.
            </p>
            <p className="font-handwritten text-3xl text-green/60 text-center mt-8">
              més amor si us plau
            </p>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-3xl p-8 border-2 border-green/10">
          <h2 className="text-3xl font-bold text-green mb-8">Encuéntranos</h2>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-orange/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="text-orange" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-green mb-1">Ubicación</h3>
                <p className="text-green/70">{data?.contact?.address || 'Barcelona, Spain'}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-orange/10 flex items-center justify-center flex-shrink-0">
                <Clock className="text-orange" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-green mb-1">Horarios</h3>
                <p className="text-green/70">{data?.contact?.hours || 'Lun-Vie: 9:00-20:00'}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-orange/10 flex items-center justify-center flex-shrink-0">
                <Mail className="text-orange" size={24} />
              </div>
              <div>
                <h3 className="font-bold text-green mb-1">Email</h3>
                <a href={`mailto:${data?.contact?.email}`} className="text-orange hover:underline">
                  {data?.contact?.email || 'hola@laotrasala.com'}
                </a>
              </div>
            </div>
          </div>

          <button
            onClick={openWhatsApp}
            className="w-full mt-8 bg-green text-cream py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
          >
            <ExternalLink size={20} />
            Contáctanos por WhatsApp
          </button>
        </div>

        {/* Image Grid */}
        <div className="mt-16 grid md:grid-cols-3 gap-4">
          <div className="relative rounded-2xl overflow-hidden h-48">
            <div className="absolute inset-0 opacity-40">
              <img src="/images/creatividad-bg.png" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-orange/80 to-transparent flex items-end p-4">
              <p className="text-cream font-condensed text-xl">CREATIVIDAD</p>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden h-48">
            <div className="absolute inset-0 opacity-40">
              <img src="/images/expresion-bg.png" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-orange/80 to-transparent flex items-end p-4">
              <p className="text-cream font-condensed text-xl">EXPRESIÓN</p>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden h-48">
            <div className="absolute inset-0 opacity-40">
              <img src="/images/comunidad-bg.png" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-orange/80 to-transparent flex items-end p-4">
              <p className="text-cream font-condensed text-xl">COMUNIDAD</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
