import React from 'react';
import { POPULAR_KITS, BRAND_CONFIG } from '../data/landingData';
import { 
  Sparkles, 
  Check, 
  Gift, 
  MessageCircle, 
  ShieldCheck, 
  Crown,
  Heart
} from 'lucide-react';

export const KitsAndOffers: React.FC = () => {
  return (
    <section id="ofertas" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Kits Promocionais Mais Pedidos</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#1A365D] tracking-tight">
            Combos Prontos para Economizar & Encantar
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            Juntamos os itens favoritos dos nossos clientes em kits completos com consultoria e embalagem inclusas.
          </p>
        </div>

        {/* Kits Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {POPULAR_KITS.map((kit) => {
            const isHighlighted = kit.popular;
            const whatsappUrlWithMsg = `${BRAND_CONFIG.whatsappUrl}?text=${encodeURIComponent(kit.whatsappMessage)}`;

            return (
              <div
                key={kit.id}
                id={`offer-kit-${kit.id}`}
                className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative transition-all duration-300 ${
                  isHighlighted
                    ? 'bg-gradient-to-b from-[#1A365D] to-[#2E1065] text-white shadow-2xl scale-[1.03] lg:-translate-y-2 border-2 border-[#9F7AEA]'
                    : 'bg-[#F8F9FA] text-slate-800 border border-slate-200/90 hover:border-purple-300 shadow-md'
                }`}
              >
                {/* Popular Pill */}
                {kit.tag && (
                  <div
                    className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-extrabold tracking-wide uppercase shadow-sm ${
                      isHighlighted
                        ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950'
                        : 'bg-purple-100 text-purple-800 border border-purple-200'
                    }`}
                  >
                    {kit.tag}
                  </div>
                )}

                <div>
                  {/* Title & Audience */}
                  <div className="text-center pb-6 border-b border-slate-200/40 mb-6">
                    <h3
                      className={`text-2xl font-heading font-extrabold mb-1.5 ${
                        isHighlighted ? 'text-white' : 'text-[#1A365D]'
                      }`}
                    >
                      {kit.name}
                    </h3>
                    <p
                      className={`text-xs font-medium ${
                        isHighlighted ? 'text-purple-200' : 'text-slate-500'
                      }`}
                    >
                      {kit.targetAudience}
                    </p>

                    {/* Price Block */}
                    <div className="mt-4 pt-3">
                      <div
                        className={`text-xs line-through ${
                          isHighlighted ? 'text-purple-300' : 'text-slate-400'
                        }`}
                      >
                        {kit.priceAnchor}
                      </div>
                      <div
                        className={`text-3xl sm:text-4xl font-heading font-black tracking-tight ${
                          isHighlighted ? 'text-amber-300' : 'text-emerald-700'
                        }`}
                      >
                        {kit.specialPrice}
                      </div>
                      <div
                        className={`text-[11px] mt-0.5 ${
                          isHighlighted ? 'text-purple-200' : 'text-slate-500'
                        }`}
                      >
                        {kit.priceCondition}
                      </div>
                    </div>
                  </div>

                  {/* Included Items */}
                  <div className="space-y-4 mb-6">
                    <div
                      className={`text-xs font-bold uppercase tracking-wider ${
                        isHighlighted ? 'text-purple-200' : 'text-[#1A365D]'
                      }`}
                    >
                      O que está incluso no kit:
                    </div>
                    <ul className="space-y-2.5">
                      {kit.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm">
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isHighlighted ? 'text-emerald-400 font-bold' : 'text-emerald-600 font-bold'
                            }`}
                          />
                          <span className={isHighlighted ? 'text-purple-100' : 'text-slate-700'}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Free Bonuses */}
                  <div
                    className={`rounded-2xl p-4 mb-6 text-xs ${
                      isHighlighted
                        ? 'bg-white/10 border border-white/10 text-purple-100'
                        : 'bg-purple-50 border border-purple-100 text-purple-900'
                    }`}
                  >
                    <div className="font-bold flex items-center gap-1 mb-2">
                      <Gift className="w-3.5 h-3.5 text-amber-400" /> Bônus Roh&Dih Inclusos:
                    </div>
                    <ul className="space-y-1">
                      {kit.bonuses.map((bonus, bIdx) => (
                        <li key={bIdx} className="flex items-center gap-1.5">
                          <span className="text-amber-400">★</span> {bonus}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <div className="pt-2">
                  <a
                    id={`btn-kit-${kit.id}`}
                    href={whatsappUrlWithMsg}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl font-bold text-sm sm:text-base shadow-lg transition-all transform hover:-translate-y-0.5 ${
                      isHighlighted
                        ? 'bg-gradient-to-r from-emerald-500 to-emerald-400 hover:from-emerald-400 hover:to-emerald-500 text-white shadow-emerald-900/40'
                        : 'bg-[#1A365D] hover:bg-[#2A4365] text-white'
                    }`}
                  >
                    <MessageCircle className="w-5 h-5 fill-white" />
                    <span>Garantir Este Combo</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Combination Notice */}
        <div className="mt-12 text-center text-sm text-slate-600 max-w-xl mx-auto bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
          💡 <strong>Quer montar um kit personalizado com outros itens?</strong> Sem problemas! Fale conosco no WhatsApp que criamos a combinação exata para a sua necessidade.
        </div>

      </div>
    </section>
  );
};
