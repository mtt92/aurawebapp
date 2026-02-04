'use client';

import { motion } from 'framer-motion';
import { Sparkles, Briefcase, Calendar, MessageCircle, ArrowRight } from 'lucide-react';
import { useStore } from '../store/useStore';
import { WavyLineHero } from '../components/WavyLine';

export default function HomeSection() {
  const { setCurrentSection, data } = useStore();

  const quickActions = [
    {
      icon: MessageCircle,
      label: 'Chat con Aura',
      description: 'Descubre espacios con IA',
      action: 'chat',
      color: 'orange'
    },
    {
      icon: Briefcase,
      label: 'Ver Espacios',
      description: 'Coworking & Salas',
      action: 'espacios',
      color: 'green'
    },
    {
      icon: Calendar,
      label: 'Próximos Eventos',
      description: 'Yoga, Workshops & más',
      action: 'eventos',
      color: 'pink'
    },
  ];

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-orange to-orange/80 text-cream py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img src="/images/hero-door.png" alt="" className="w-full h-full object-cover" />
        </div>
        <WavyLineHero className="absolute top-0 left-0 opacity-20" />
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl lg:text-7xl font-condensed uppercase leading-none mb-6">
              La Otra Sala<br/>
              no es solo<br/>
              un espacio
            </h1>
            <p className="text-xl lg:text-2xl font-light mb-8 max-w-2xl">
              Es la otra sala de tu casa. La otra sala de tu cabeza. Un lugar donde las ideas cobran vida.
            </p>
            <button
              onClick={() => setCurrentSection('chat')}
              className="inline-flex items-center gap-2 bg-cream text-orange px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-all shadow-xl"
            >
              <Sparkles size={24} />
              Descubre con Aura
              <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold text-green mb-8">Acciones Rápidas</h2>
        
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {quickActions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <motion.button
                key={action.action}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setCurrentSection(action.action)}
                className="bg-white p-6 rounded-2xl border-2 border-green/10 hover:border-orange hover:shadow-xl transition-all text-left"
              >
                <div className={`w-12 h-12 rounded-full bg-${action.color}/10 flex items-center justify-center mb-4`}>
                  <Icon className={`text-${action.color}`} size={24} />
                </div>
                <h3 className="text-xl font-bold text-green mb-2">{action.label}</h3>
                <p className="text-green/60 text-sm">{action.description}</p>
              </motion.button>
            );
          })}
        </div>

        {/* Próximos Eventos Preview */}
        {data?.events && (
          <div className="bg-white rounded-2xl p-8 border-2 border-green/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-green">Próximos Eventos</h2>
              <button
                onClick={() => setCurrentSection('eventos')}
                className="text-orange hover:underline flex items-center gap-2"
              >
                Ver todos
                <ArrowRight size={16} />
              </button>
            </div>
            
            <div className="space-y-4">
              {data.events.weekly.slice(0, 2).map((event) => (
                <div key={event.id} className="flex items-center gap-4 p-4 bg-green/5 rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-orange/20 flex items-center justify-center flex-shrink-0">
                    <Calendar className="text-orange" size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-green">{event.name}</h4>
                    <p className="text-sm text-green/60">{event.schedule}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-orange">{event.price}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ES Sections Preview */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="relative rounded-2xl overflow-hidden h-64">
            <div className="absolute inset-0 opacity-30">
              <img src="/images/creatividad-bg.png" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-orange/80 to-transparent flex items-end p-6">
              <h3 className="text-3xl font-condensed uppercase text-cream">ES CREATIVIDAD</h3>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden h-64">
            <div className="absolute inset-0 opacity-30">
              <img src="/images/expresion-bg.png" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-orange/80 to-transparent flex items-end p-6">
              <h3 className="text-3xl font-condensed uppercase text-cream">ES EXPRESIÓN</h3>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden h-64">
            <div className="absolute inset-0 opacity-30">
              <img src="/images/comunidad-bg.png" alt="" className="w-full h-full object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-orange/80 to-transparent flex items-end p-6">
              <h3 className="text-3xl font-condensed uppercase text-cream">ES COMUNIDAD</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
