'use client';

import { motion } from 'framer-motion';
import { User, Calendar, CreditCard, Settings, Bell } from 'lucide-react';

export default function CuentaSection() {
  return (
    <div className="min-h-screen bg-cream p-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl lg:text-7xl font-condensed uppercase text-orange mb-4">
            Mi Cuenta
          </h1>
          <p className="text-xl text-green/70 font-light mb-12">
            Gestiona tu experiencia en La Otra Sala
          </p>
        </motion.div>

        {/* Coming Soon Message */}
        <div className="bg-white rounded-3xl p-12 text-center border-2 border-green/10">
          <div className="w-24 h-24 bg-orange/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <User size={48} className="text-orange" />
          </div>
          <h2 className="text-3xl font-bold text-green mb-4">Próximamente</h2>
          <p className="text-green/70 mb-8 max-w-md mx-auto">
            Estamos trabajando en tu área personal donde podrás gestionar tu membresía, reservas y preferencias.
          </p>

          {/* Preview Features */}
          <div className="grid md:grid-cols-2 gap-4 mt-8">
            <div className="bg-green/5 rounded-2xl p-6">
              <Calendar className="text-orange mb-3" size={32} />
              <h3 className="font-bold text-green mb-2">Mis Reservas</h3>
              <p className="text-sm text-green/60">Gestiona tus espacios y eventos</p>
            </div>

            <div className="bg-green/5 rounded-2xl p-6">
              <CreditCard className="text-orange mb-3" size={32} />
              <h3 className="font-bold text-green mb-2">Facturación</h3>
              <p className="text-sm text-green/60">Historial y pagos</p>
            </div>

            <div className="bg-green/5 rounded-2xl p-6">
              <Settings className="text-orange mb-3" size={32} />
              <h3 className="font-bold text-green mb-2">Preferencias</h3>
              <p className="text-sm text-green/60">Personaliza tu experiencia</p>
            </div>

            <div className="bg-green/5 rounded-2xl p-6">
              <Bell className="text-orange mb-3" size={32} />
              <h3 className="font-bold text-green mb-2">Notificaciones</h3>
              <p className="text-sm text-green/60">Mantente al día con eventos</p>
            </div>
          </div>

          <p className="text-sm text-green/50 mt-8">
            Por ahora, puedes gestionar todo directamente con nosotros vía WhatsApp 💬
          </p>
        </div>
      </div>
    </div>
  );
}
