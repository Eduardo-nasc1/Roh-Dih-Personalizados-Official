import React from 'react';
import { TESTIMONIALS } from '../data/landingData';
import { Star, MessageSquareQuote, Heart, Sparkles, AlertCircle } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section id="depoimentos" className="py-20 md:py-28 bg-[#F8F9FA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-100 text-pink-800 text-xs font-bold uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 fill-pink-600 text-pink-600" />
            <span>Histórias & Afeto</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#1A365D] tracking-tight">
            Quem Recebe, Jamais Esquece
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            Veja o que diz quem já confiou na Roh&Dih para transformar datas especiais em momentos mágicos.
          </p>
        </div>

        {/* Informative Note for Owner */}
        <div className="max-w-4xl mx-auto mb-10 bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-xs text-amber-900">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Aviso para o proprietário:</strong> Os depoimentos abaixo são <em>exemplos ilustrativos de alta conversão</em>. Você pode facilmente substituir os textos e fotos pelos prints reais dos elogios que recebe diariamente no seu WhatsApp!
          </div>
        </div>

        {/* Testimonials Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-md hover:shadow-lg transition-all flex flex-col justify-between relative group"
            >
              <div>
                {/* Top Stars & Quote Icon */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-amber-400">
                    {[...Array(t.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <MessageSquareQuote className="w-6 h-6 text-purple-200 group-hover:text-purple-400 transition-colors" />
                </div>

                {/* Product tag */}
                <div className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md mb-3 inline-block">
                  Pediu: {t.productOrdered}
                </div>

                {/* Quote Text */}
                <p className="text-sm text-slate-600 italic leading-relaxed mb-6">
                  "{t.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className={`w-10 h-10 rounded-full ${t.avatarBg} font-bold text-sm flex items-center justify-center shrink-0`}>
                  {t.avatarText}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-[#1A365D]">
                    {t.clientName}
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    {t.roleOrOccasion} • {t.city}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
