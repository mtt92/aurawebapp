'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useStore } from '../store/useStore';
import { WavyLineSmall } from '../components/WavyLine';

export default function EspaciosSection() {
  const { data, insights, setCurrentSection, setActiveContext, setChatOpen } = useStore();
  const [hoveredCard, setHoveredCard] = useState(null);

  if (!data || !insights) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="w-12 h-12 text-orange mx-auto mb-4 animate-pulse" />
          <p className="text-green">Cargando espacios...</p>
        </div>
      </div>
    );
  }

  const handleCardClick = (serviceId, serviceData) => {
    setActiveContext({ id: serviceId, data: serviceData });
    setCurrentSection('chat');
    setChatOpen(true);
  };

  return (
    <div className="min-h-screen bg-cream p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-5xl lg:text-7xl font-condensed uppercase text-orange mb-4">
            Espacios
          </h1>
          <p className="text-xl text-green/70 font-light">
            Encuentra tu lugar perfecto para crear
          </p>
        </motion.div>

        {/* ES CREATIVIDAD - Coworking */}
        <div className="mb-16 relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <img src="/images/creatividad-bg.png" alt="" className="w-full h-full object-cover blur-sm" />
          </div>
          <div className="relative z-10 p-8 lg:p-12 bg-gradient-to-br from-cream/80 to-transparent">
            <h2 className="text-4xl lg:text-5xl font-condensed uppercase text-orange mb-2">
              ES CREATIVIDAD
            </h2>
            <p className="text-green/70 font-light text-lg mb-8">
              Ideas que aparecen cuando compartes espacio con otras mentes inquietas.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {data.services.coworking.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  insight={insights.services[service.id]}
                  isHovered={hoveredCard === service.id}
                  onHover={setHoveredCard}
                  onClick={handleCardClick}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ES EXPRESIÓN - Spaces */}
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <img src="/images/expresion-bg.png" alt="" className="w-full h-full object-cover blur-sm" />
          </div>
          <div className="relative z-10 p-8 lg:p-12 bg-gradient-to-br from-cream/80 to-transparent">
            <h2 className="text-4xl lg:text-5xl font-condensed uppercase text-orange mb-2">
              ES EXPRESIÓN
            </h2>
            <p className="text-green/70 font-light text-lg mb-8">
              Un espacio donde puedes probar, crear y ser.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {data.services.spaces.map((space) => (
                <ServiceCard
                  key={space.id}
                  service={space}
                  insight={insights.services[space.id]}
                  isHovered={hoveredCard === space.id}
                  onHover={setHoveredCard}
                  onClick={handleCardClick}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceCard({ service, insight, isHovered, onHover, onClick }) {
  const bubbleColor = insight?.color === 'orange' ? 'bg-orange border-orange' : 'bg-pink border-pink';

  return (
    <div
      className="relative"
      onMouseEnter={() => onHover(service.id)}
      onMouseLeave={() => onHover(null)}
    >
      <motion.div
        whileHover={{ scale: 1.02 }}
        onClick={() => onClick(service.id, service)}
        className={`bg-white rounded-3xl p-6 border-2 border-green/10 transition-all cursor-pointer relative overflow-hidden ${
          isHovered ? 'border-orange shadow-2xl' : 'hover:shadow-lg'
        }`}
      >
        {isHovered && <WavyLineSmall className="top-0 right-0 opacity-10" color="#C85826" />}
        
        <div className="flex justify-between items-start mb-4 relative z-10">
          <div>
            <h3 className="text-2xl font-bold text-green">{service.name}</h3>
            <p className="text-sm text-green/60 mt-2 font-light">{service.description}</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-orange">{service.price}</div>
            <div className="text-xs text-green/50 font-light">/{service.period}</div>
          </div>
        </div>

        <ul className="space-y-2 relative z-10">
          {service.features.map((feature, idx) => (
            <li key={idx} className="text-sm text-green/70 flex items-center gap-2 font-light">
              <span className="w-1.5 h-1.5 rounded-full bg-orange"></span>
              {feature}
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Hover Insight Bubble */}
      {isHovered && insight && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden lg:block absolute -top-2 left-1/2 transform -translate-x-1/2 -translate-y-full z-50"
        >
          <div className={`${bubbleColor} text-cream px-5 py-4 rounded-3xl shadow-2xl border-2 max-w-xs relative`}>
            <div className="flex items-start gap-2 mb-2">
              <Sparkles size={18} className="text-cream/90 mt-0.5 flex-shrink-0" />
              <p className="text-sm font-light leading-relaxed">{insight.insight}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onClick(service.id, service);
              }}
              className="text-xs font-bold text-cream/90 hover:text-cream flex items-center gap-1 mt-2 uppercase tracking-wide"
            >
              Pregunta más →
            </button>
            <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full">
              <div className={`w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent ${
                insight.color === 'orange' ? 'border-t-[10px] border-t-orange' : 'border-t-[10px] border-t-pink'
              }`}></div>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
