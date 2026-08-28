import React from 'react';
import { Sparkles, HeartHandshake, ShieldCheck, Star, Users, CheckCircle2 } from 'lucide-react';
import { BRAND_CONFIG } from '../data/landingData';

export const SocialProofBar: React.FC = () => {
  const stats = [
    {
      icon: Sparkles,
      value: `Desde ${BRAND_CONFIG.yearFounded}`,
      label: 'Transformando ideias em afeto real',
      color: 'text-amber-500',
    },
    {
      icon: HeartHandshake,
      value: '+1.200 Pedidos',
      label: 'Momentos especiais eternizados',
      color: 'text-pink-500',
    },
    {
      icon: CheckCircle2,
      value: '100% Personalizado',
      label: 'Você aprova antes de produzir',
      color: 'text-purple-600',
    },
    {
      icon: ShieldCheck,
      value: `${BRAND_CONFIG.warrantyDays} Dias de Garantia`,
      label: 'Satisfação garantida ou seu dinheiro de volta',
      color: 'text-emerald-500',
    },
  ];

  return (
    <section className="bg-white border-y border-slate-200/80 py-8 relative shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex flex-col items-center text-center sm:items-start sm:text-left group"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <div className={`p-2 rounded-xl bg-slate-50 group-hover:bg-purple-50 transition-colors ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-lg sm:text-xl font-heading font-extrabold text-[#1A365D]">
                    {item.value}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
