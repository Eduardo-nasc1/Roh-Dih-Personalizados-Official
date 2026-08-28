import React from 'react';
import { FOR_WHOM, BRAND_CONFIG } from '../data/landingData';
import { CheckCircle2, XCircle, Users2, ArrowRight, MessageCircle } from 'lucide-react';

export const ForWhomSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#F8F9FA] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider">
            <Users2 className="w-3.5 h-3.5" />
            <span>Transparência Total</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#1A365D]">
            A Roh&Dih é Perfeita Para Você?
          </h2>

          <p className="text-base text-slate-600">
            Acreditamos que o bom atendimento começa pelo alinhamento de expectativas. Veja se nosso trabalho faz sentido para o que você busca:
          </p>
        </div>

        {/* 2-Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          
          {/* SIM: Para Quem É */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-200 shadow-md flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-emerald-100">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-extrabold text-emerald-900">
                    A Roh&Dih É Para Você Se:
                  </h3>
                  <span className="text-xs text-emerald-700 font-medium">Buscando qualidade, carinho e resultado</span>
                </div>
              </div>

              <ul className="space-y-4">
                {FOR_WHOM.isForYou.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100">
              <a
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-sm transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Sim! Quero falar com a Roh&Dih</span>
              </a>
            </div>
          </div>

          {/* NÃO: Para Quem NÃO É */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-rose-200 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-rose-100">
                <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center font-bold">
                  <XCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-heading font-extrabold text-rose-900">
                    A Roh&Dih NÃO É Para Quem:
                  </h3>
                  <span className="text-xs text-rose-700 font-medium">Nossos valores e compromissos</span>
                </div>
              </div>

              <ul className="space-y-4">
                {FOR_WHOM.isNotForYou.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                    <XCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-100 bg-slate-50 p-4 rounded-xl text-xs text-slate-500">
              📌 <strong>Nosso compromisso:</strong> Prezamos por acabamento nobre, tintas duráveis e pontualidade combinada.
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
