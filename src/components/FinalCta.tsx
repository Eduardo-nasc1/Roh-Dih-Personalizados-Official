import React from 'react';
import { BRAND_CONFIG } from '../data/landingData';
import { MessageCircle, Sparkles, ShieldCheck, Heart, Clock, Star } from 'lucide-react';
import { Logo } from './Logo';

export const FinalCta: React.FC = () => {
  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-white via-purple-50/50 to-[#1A365D] relative overflow-hidden">
      
      {/* Decorative ambient elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-96 bg-gradient-to-r from-pink-300/30 via-purple-300/30 to-blue-300/30 blur-3xl pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#1A365D] via-[#2A4365] to-[#2E1065] rounded-3xl p-8 sm:p-14 text-white text-center shadow-2xl relative border border-white/20 overflow-hidden">
          
          {/* Background Shimmer & Ornaments */}
          <div className="absolute -top-16 -right-16 w-60 h-60 bg-[#9F7AEA]/30 rounded-full blur-2xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-60 h-60 bg-pink-500/20 rounded-full blur-2xl pointer-events-none" />

          {/* Centered Brand Tag */}
          <div className="flex justify-center mb-6">
            <Logo size="lg" variant="light" />
          </div>

          {/* Headline */}
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-heading font-black tracking-tight text-white mb-6 leading-tight max-w-3xl mx-auto">
            Pronto para transformar sua ideia em um presente inesquecível?
          </h2>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-purple-100 max-w-2xl mx-auto mb-8 leading-relaxed">
            Não deixe para a última hora. Fale conosco agora mesmo no WhatsApp, tire suas dúvidas e receba uma consultoria criativa exclusiva para a sua arte!
          </p>

          {/* Big WhatsApp CTA Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              id="final-whatsapp-cta-button"
              href={BRAND_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-500 text-white font-extrabold text-lg sm:text-xl shadow-2xl shadow-emerald-950/50 transition-all duration-200 transform hover:-translate-y-1 active:translate-y-0"
            >
              <MessageCircle className="w-7 h-7 fill-white" />
              <span>Chamar no WhatsApp Agora</span>
            </a>
          </div>

          {/* Trust Guarantees Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-2xl mx-auto text-xs text-purple-200">
            <div className="flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Garantia de 7 Dias</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Consultoria de Arte Inclusa</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <Clock className="w-4 h-4 text-pink-400 shrink-0" />
              <span>Resposta Rápida no WhatsApp</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
