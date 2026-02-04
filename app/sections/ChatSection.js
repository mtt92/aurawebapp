'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles, ExternalLink, X } from 'lucide-react';
import { useStore } from '../store/useStore';
import { WavyLineSmall } from '../components/WavyLine';

export default function ChatSection() {
  const { messages, addMessage, isLoading, setLoading, activeContext, data } = useStore();
  const [inputMessage, setInputMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = inputMessage.trim();
    setInputMessage('');
    addMessage({ role: 'user', content: userMessage });
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage,
          conversationHistory: messages,
          context: activeContext
        })
      });

      const responseData = await response.json();
      addMessage({
        role: 'assistant',
        content: responseData.reply || 'Estoy aquí para ayudarte con La Otra Sala!'
      });
    } catch (error) {
      console.error('Error:', error);
      addMessage({
        role: 'assistant',
        content: 'Prueba a preguntar por WhatsApp! 💬'
      });
    } finally {
      setLoading(false);
    }
  };

  const openWhatsApp = () => {
    const phone = data?.contact?.whatsapp || '+34123456789';
    window.open(`https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=Hola!%20Encontré%20La%20Otra%20Sala%20🌟`, '_blank');
  };

  return (
    <div className="h-screen flex flex-col bg-cream">
      {/* Chat Header */}
      <div className="bg-gradient-to-r from-orange to-orange/90 text-cream p-6 relative overflow-hidden">
        <WavyLineSmall className="top-0 right-0 opacity-20" color="#F3E9D4" />
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-16 h-16 bg-cream/20 rounded-full flex items-center justify-center animate-float">
            <Sparkles size={28} className="text-cream" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Aura</h1>
            <p className="text-cream/80">Tu guía en La Otra Sala</p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 bg-white">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((message, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-2xl ${
                  message.role === 'user'
                    ? 'bg-orange text-cream rounded-br-sm'
                    : 'bg-green/10 text-green rounded-bl-sm'
                }`}
              >
                <p className="text-sm whitespace-pre-line leading-relaxed">{message.content}</p>
              </div>
            </motion.div>
          ))}

          {isLoading && (
            <div className="flex justify-start">
              <div className="max-w-[80%] p-4 rounded-2xl bg-green/10 text-green rounded-bl-sm">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-green/40 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-green/40 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-green/40 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="border-t-2 border-green/10 bg-white p-6">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSendMessage} className="flex gap-3 mb-4">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Pregúntale a Aura..."
              disabled={isLoading}
              className="flex-1 px-6 py-4 bg-cream rounded-full border-2 border-green/20 focus:border-orange focus:outline-none text-green placeholder-green/40 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !inputMessage.trim()}
              className="bg-orange text-cream p-4 rounded-full hover:bg-orange/90 transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={24} />
            </button>
          </form>

          <button
            onClick={openWhatsApp}
            className="w-full bg-green text-cream py-4 rounded-full font-bold shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
          >
            <ExternalLink size={20} />
            Hablemos por WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
}
