import React from 'react';
import { HOW_IT_WORKS_STEPS, BRAND_CONFIG } from '../data/landingData';
import { MessageCircle, Palette, Sparkles, PackageCheck, ArrowRight } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const stepIcons = [MessageCircle, Palette, Sparkles, PackageCheck];

  return (
    <section id="como-funciona" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider">
            <span>Passo a Passo Simples</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#1A365D] tracking-tight">
            Como Funciona a Sua Encomenda
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            Sem complicações: do primeiro "olá" até a entrega nas suas mãos, cuidamos de cada detalhe com total transparência.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {HOW_IT_WORKS_STEPS.map((step, idx) => {
            const Icon = stepIcons[idx];
            return (
              <div
                key={idx}
                className="bg-[#F8F9FA] rounded-2xl p-6 border border-slate-200/80 flex flex-col justify-between relative hover:border-[#9F7AEA] hover:shadow-lg transition-all duration-300 group"
              >
                {/* Step Number Bubble */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-heading font-black text-purple-300 group-hover:text-[#9F7AEA] transition-colors">
                    {step.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-white shadow-xs text-[#1A365D] flex items-center justify-center group-hover:bg-[#1A365D] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div>
                  <span className="inline-block text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md mb-2">
                    {step.badge}
                  </span>
                  <h3 className="text-lg font-heading font-bold text-[#1A365D] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Fast CTA Box */}
        <div className="mt-14 bg-gradient-to-r from-[#1A365D] to-[#2E1065] rounded-3xl p-6 sm:p-8 text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-1 max-w-xl">
            <h3 className="text-xl sm:text-2xl font-bold font-heading">
              Tem alguma data comemorativa próxima?
            </h3>
            <p className="text-sm text-purple-200">
              Garanta sua vaga na agenda de produção agora mesmo e não deixe para a última hora.
            </p>
          </div>

          <a
            id="how-it-works-cta"
            href={BRAND_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-base shadow-lg transition-all transform hover:-translate-y-0.5 shrink-0"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Chamar no WhatsApp</span>
          </a>
        </div>

      </div>
    </section>
  );
};
