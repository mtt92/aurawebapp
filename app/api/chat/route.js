import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { message, conversationHistory, context } = await request.json();

    // Mock AI responses for demo
    // When ready to activate real AI, replace this with OpenAI API call
    
    await new Promise(resolve => setTimeout(resolve, 500)); // Simulate delay

    let reply = '';

    // Check for keywords and provide relevant responses
    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes('resident') || lowerMessage.includes('residente')) {
      reply = `¡El plan Residents es perfecto para ti! 🌟

Es tu espacio creativo 24/7 con:
• Escritorio dedicado
• Acceso completo a eventos
• WiFi de alta velocidad
• Impresión incluida

Solo 200€/mes. ¿Quieres que te cuente más detalles?`;
    }
    else if (lowerMessage.includes('flex')) {
      reply = `El plan Flex te da toda la flexibilidad que necesitas! 💫

• Hot desk cuando lo necesites
• Horarios flexibles
• Acceso a eventos de la comunidad
• WiFi y café incluidos

170€/mes. ¿Te interesa probarlo?`;
    }
    else if (lowerMessage.includes('yoga')) {
      reply = `¡Nuestras sesiones de yoga son increíbles! 🧘‍♀️

Cada lunes y miércoles a las 8:30 AM
• 1 hora de práctica mindful
• Instructores certificados
• Perfecto para empezar el día

10-15€ por sesión. ¿Quieres reservar?`;
    }
    else if (lowerMessage.includes('workshop') || lowerMessage.includes('taller')) {
      reply = `¡Los talleres creativos son súper divertidos! 🎨

Cada jueves a las 18:00
• 2-3 horas de aprendizaje
• Diferentes temas cada semana
• Comunidad creativa

25-30€. ¿Te gustaría saber qué talleres vienen?`;
    }
    else if (lowerMessage.includes('precio') || lowerMessage.includes('cost') || lowerMessage.includes('cuanto')) {
      reply = `Te cuento los precios:

**Coworking:**
• Residents: 200€/mes
• Flex: 170€/mes
• Daily Pass: 17€/día
• 10-Day Pass: 120€

**Espacios:**
• Meeting Room: 15-20€/hora
• Photo/Video Studio: 80-120€/sesión

**Eventos:**
• Yoga: 10-15€
• Workshops: 25-30€

¿Quieres más info sobre alguno?`;
    }
    else if (lowerMessage.includes('donde') || lowerMessage.includes('ubicación') || lowerMessage.includes('location')) {
      reply = `📍 Estamos en Barcelona!

**Dirección:** Barcelona, Spain
**Horarios:** Lun-Vie 9:00-20:00

¿Quieres que te mande la ubicación por WhatsApp?`;
    }
    else if (lowerMessage.includes('hola') || lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      reply = `¡Hola! 👋 Soy Aura, tu guía en La Otra Sala.

Puedo ayudarte con:
• Espacios de coworking
• Salas para reuniones/foto/video
• Eventos y talleres
• Información general

¿Qué te gustaría saber?`;
    }
    else if (context?.id) {
      // Contextual response based on what they clicked
      const insights = {
        'residents': 'El plan Residents te da acceso 24/7 con escritorio dedicado. ¡Es como tu oficina en casa!',
        'flex': 'Flex es perfecto si necesitas flexibilidad. Ven cuando quieras, trabaja donde quieras.',
        'daily': 'El Daily Pass es ideal para probar La Otra Sala. ¡Ven un día y descubre la comunidad!',
        '10day': '10 días de creatividad sin compromisos. Perfecto para proyectos cortos.',
        'meeting': 'Nuestra sala de reuniones tiene todo: proyector, pizarra, café... ¡Y privacidad!',
        'photovideo': 'El estudio tiene luz natural perfecta y ciclorama blanco. ¡Ideal para tus proyectos!',
        'yoga': 'Las sesiones de yoga son con instructores certificados. ¡Empieza el día con energía!',
        'workshops': 'Cada semana un tema nuevo. De diseño a negocios, ¡siempre aprendiendo!',
        'market': 'El Artist Market es el primer sábado del mes. ¡Muestra tu arte a la comunidad!'
      };

      reply = insights[context.id] || 'Dime, ¿qué te gustaría saber sobre esto?';
    }
    else {
      reply = `Estoy aquí para ayudarte con La Otra Sala! 🌟

Puedo contarte sobre:
• Planes de coworking (Residents, Flex, Daily...)
• Espacios para reuniones o shooting
• Eventos como yoga y workshops
• La comunidad y filosofía

¿Qué te interesa?`;
    }

    return NextResponse.json({ reply });

  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: 'Error processing message' },
      { status: 500 }
    );
  }
}
