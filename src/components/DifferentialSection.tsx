import React from 'react';
import { DIFFERENTIALS, BRAND_CONFIG } from '../data/landingData';
import { 
  MessageCircleHeart, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  PackageCheck, 
  Clock,
  Heart,
  HelpCircle,
  Check
} from 'lucide-react';

export const DifferentialSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageCircleHeart': return MessageCircleHeart;
      case 'Sparkle': return Sparkles;
      case 'EyeCheck': return CheckCircle2;
      case 'ShieldCheck': return ShieldCheck;
      case 'PackageCheck': return PackageCheck;
      case 'Clock': return Clock;
      default: return Heart;
    }
  };

  return (
    <section id="diferenciais" className="py-20 md:py-28 bg-[#F8F9FA] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-bold uppercase tracking-wider">
            <Heart className="w-3.5 h-3.5 fill-purple-600 text-purple-600" />
            <span>Por que a Roh&Dih é Diferente?</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#1A365D] tracking-tight">
            Nós não somos uma gráfica que apenas "anota o pedido".{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#DB2777] to-[#9F7AEA]">
              Nós criamos afeto junto com você.
            </span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            A maioria das pessoas sofre para encontrar um presente que seja verdadeiramente marcante. 
            Aqui, você recebe consultoria dedicada para transformar sua intenção no presente perfeito.
          </p>
        </div>

        {/* Comparison Box: Gráfica Tradicional vs Roh&Dih Personalizados */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 max-w-4xl mx-auto">
          
          {/* Box 1: Como é em outros lugares (A dor do cliente) */}
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-rose-100 shadow-sm relative overflow-hidden">
            <div className="flex items-center gap-2 mb-4 text-rose-600 font-bold text-lg">
              <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center text-rose-500 font-bold">
                ✕
              </div>
              <h3>Lojas Comuns & Gráficas Automáticas</h3>
            </div>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold mt-0.5">•</span>
                <span>Atendimento robótico ou atendente que só quer o arquivo pronto.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold mt-0.5">•</span>
                <span>Artes genéricas e repetitivas que todo mundo já viu.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold mt-0.5">•</span>
                <span>Sem prévia confiável: você só descobre o resultado quando abre a caixa.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold mt-0.5">•</span>
                <span>Produtos entregues de qualquer jeito em sacolas plásticas simples.</span>
              </li>
            </ul>
          </div>

          {/* Box 2: Como é na Roh&Dih (O Diferencial de Valor) */}
          <div className="bg-gradient-to-br from-[#1A365D] to-[#2E1065] text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-purple-400/30">
            <div className="absolute top-0 right-0 bg-gradient-to-l from-amber-400 to-amber-500 text-slate-950 font-extrabold text-[11px] uppercase tracking-wider px-3 py-1 rounded-bl-xl shadow-xs">
              Experiência Roh&Dih
            </div>
            <div className="flex items-center gap-2 mb-4 text-emerald-400 font-bold text-lg">
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-300 font-bold">
                ✓
              </div>
              <h3 className="text-white">Na Roh&Dih Personalizados</h3>
            </div>
            <ul className="space-y-3 text-sm text-purple-100">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white font-semibold">Consultoria 1 a 1:</strong> Ajudamos você a definir cores, fontes e estilo ideal.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white font-semibold">Aprovação Prévia:</strong> Você vê a simulação e ajusta até ficar 100% satisfeito.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white font-semibold">Garantia 7 Dias:</strong> Proteção total para compras sem medo.</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span><strong className="text-white font-semibold">Embalagem de Afeto:</strong> Pronto para presentear com elegância e perfume suave.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Grid of 6 Specific Core Differentiators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DIFFERENTIALS.map((item, idx) => {
            const Icon = getIcon(item.icon);
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200 border border-slate-200/80 hover:border-purple-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-50 text-[#9F7AEA] group-hover:bg-[#1A365D] group-hover:text-white transition-colors duration-200 flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-[#1A365D] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
