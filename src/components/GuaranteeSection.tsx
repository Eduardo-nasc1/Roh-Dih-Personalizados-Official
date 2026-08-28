import React from 'react';
import { BRAND_CONFIG } from '../data/landingData';
import { ShieldCheck, CheckCircle2, RotateCcw, HeartHandshake } from 'lucide-react';

export const GuaranteeSection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-[#1A365D] via-[#233857] to-[#1E1B4B] text-white relative overflow-hidden">
      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#9F7AEA]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 sm:p-12 border border-white/15 shadow-2xl flex flex-col md:flex-row items-center gap-8 md:gap-12">
          
          {/* Big Guarantee Seal */}
          <div className="shrink-0 relative text-center">
            <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-gradient-to-tr from-amber-400 via-amber-300 to-amber-500 p-1.5 shadow-2xl shadow-amber-500/30 flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-[#1A365D] border-4 border-amber-300 flex flex-col items-center justify-center text-center p-2">
                <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10 text-amber-400 mb-1" />
                <span className="text-2xl sm:text-3xl font-heading font-black text-amber-300 leading-none">
                  {BRAND_CONFIG.warrantyDays} DIAS
                </span>
                <span className="text-[10px] uppercase tracking-wider font-extrabold text-white mt-1">
                  Garantia Total
                </span>
              </div>
            </div>
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-emerald-500 text-slate-950 font-black text-[10px] uppercase px-3 py-0.5 rounded-full shadow-xs whitespace-nowrap">
              Risco Zero
            </div>
          </div>

          {/* Copy & Assurance */}
          <div className="space-y-4 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold uppercase tracking-wider border border-emerald-500/30">
              <HeartHandshake className="w-3.5 h-3.5" />
              <span>Sua Compra 100% Protegida</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-heading font-black tracking-tight text-white">
              Garantia de Satisfação Roh&Dih
            </h2>

            <p className="text-sm sm:text-base text-purple-100 leading-relaxed">
              Trabalhamos para superar suas expectativas. Se após receber o seu produto você constatar qualquer defeito de fabricação, dano no transporte ou desacordo com a arte que você aprovou, você tem <strong>{BRAND_CONFIG.warrantyDays} dias corridos</strong> para nos avisar.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm text-slate-200">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Refazemos o produto com prioridade</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Ou reembolso do valor integral</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
