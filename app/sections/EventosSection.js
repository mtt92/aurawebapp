'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Sparkles } from 'lucide-react';
import { useStore } from '../store/useStore';
import { WavyLineSmall } from '../components/WavyLine';

export default function EventosSection() {
  const { data, insights, setCurrentSection, setActiveContext } = useStore();
  const [hoveredCard, setHoveredCard] = useState(null);

  if (!data || !insights) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="w-12 h-12 text-orange mx-auto mb-4 animate-pulse" />
          <p className="text-green">Cargando eventos...</p>
        </div>
      </div>
    );
  }

  const handleCardClick = (eventId, eventData) => {
    setActiveContext({ id: eventId, data: eventData });
    setCurrentSection('chat');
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
            Eventos
          </h1>
          <p className="text-xl text-green/70 font-light">
            Únete a nuestra comunidad creativa
          </p>
        </motion.div>

        {/* ES AMIGXS - Weekly Events */}
        <div className="mb-16 relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <img src="/images/amigxs-bg.png" alt="" className="w-full h-full object-cover blur-sm" />
          </div>
          <div className="relative z-10 p-8 lg:p-12 bg-gradient-to-br from-cream/80 to-transparent">
            <h2 className="text-4xl lg:text-5xl font-condensed uppercase text-orange mb-2">
              ES AMIGXS
            </h2>
            <p className="text-green/70 font-light text-lg mb-8">
              Personas con las que compartes tiempo, proyectos y café.
            </p>

            <div className="space-y-4">
              {data.events.weekly.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  insight={insights.events[event.id]}
                  isHovered={hoveredCard === event.id}
                  onHover={setHoveredCard}
                  onClick={handleCardClick}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ES COMUNIDAD - Special Events */}
        <div className="relative rounded-3xl overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <img src="/images/comunidad-bg.png" alt="" className="w-full h-full object-cover blur-sm" />
          </div>
          <div className="relative z-10 p-8 lg:p-12 bg-gradient-to-br from-cream/80 to-transparent">
            <h2 className="text-4xl lg:text-5xl font-condensed uppercase text-orange mb-2">
              ES COMUNIDAD
            </h2>
            <p className="text-green font-light text-lg mb-2">
              En los talleres, en los detalles, en las personas.
            </p>
            <p className="text-green/60 font-handwritten text-2xl mb-8">més amor si us plau</p>

            <div className="space-y-4">
              {data.events.special.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  insight={insights.events[event.id]}
                  isHovered={hoveredCard === event.id}
                  onHover={setHoveredCard}
                  onClick={handleCardClick}
                  variant="special"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EventCard({ event, insight, isHovered, onHover, onClick, variant = 'default' }) {
  const bubbleColor = insight?.color === 'orange' ? 'bg-orange border-orange' : 'bg-pink border-pink';

  return (
    <div
      className="relative"
      onMouseEnter={() => onHover(event.id)}
      onMouseLeave={() => onHover(null)}
    >
      <motion.div
        whileHover={{ scale: 1.02 }}
        onClick={() => onClick(event.id, event)}
        className={`bg-white rounded-3xl p-6 border-2 transition-all cursor-pointer overflow-hidden relative ${
          variant === 'special'
            ? `border-orange/30 ${isHovered ? 'border-orange shadow-2xl' : 'hover:shadow-lg'}`
            : `border-green/10 ${isHovered ? 'border-pink shadow-2xl' : 'hover:shadow-lg'}`
        }`}
      >
        {isHovered && <WavyLineSmall className="top-0 right-0 opacity-10" color={variant === 'special' ? '#C85826' : '#DDBACB'} />}

        <div className="flex justify-between items-start mb-3 relative z-10">
          <h4 className="text-2xl font-bold text-green">{event.name}</h4>
          <span className="text-2xl font-bold text-orange">{event.price}</span>
        </div>

        <p className="text-sm text-green/60 mb-4 font-light relative z-10">{event.description}</p>

        <div className="space-y-2 text-sm text-green/70 relative z-10">
          <div className="flex items-center gap-2 font-light">
            <Calendar size={14} className={variant === 'special' ? 'text-orange' : 'text-pink'} />
            {event.schedule}
          </div>
          <div className="flex items-center gap-2 font-light">
            <Sparkles size={14} className={variant === 'special' ? 'text-orange' : 'text-pink'} />
            {event.duration}
          </div>
        </div>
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
                onClick(event.id, event);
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
