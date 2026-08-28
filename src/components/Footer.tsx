import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { BRAND_CONFIG, PRODUCTS_CATALOG } from '../data/landingData';
import { MessageCircle, Heart, ShieldCheck, Clock, MapPin, Instagram, Facebook } from 'lucide-react';

export const Footer: React.FC = () => {
  const [showFloatBtn, setShowFloatBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatBtn(window.scrollY > 300);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <footer className="bg-[#112240] text-slate-300 pt-16 pb-12 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            
            {/* Col 1: Brand story */}
            <div className="space-y-4">
              <Logo size="md" variant="light" />
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {BRAND_CONFIG.tagline}. Ateliê especializado em presentes afetivos e papelaria personalizada para empresas, eventos e momentos especiais.
              </p>
              <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>Garantia de {BRAND_CONFIG.warrantyDays} dias em todos os itens</span>
              </div>
            </div>

            {/* Col 2: Produtos Principais */}
            <div>
              <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">
                Principais Criações
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                {PRODUCTS_CATALOG.slice(0, 6).map((p) => (
                  <li key={p.id}>
                    <a href="#produtos" className="hover:text-purple-300 transition-colors">
                      • {p.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Col 3: Categorias de Atendimento */}
            <div>
              <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">
                Para Quem Criamos
              </h4>
              <ul className="space-y-2 text-xs text-slate-400">
                <li>• Presentes Afetivos (Aniversários e Casais)</li>
                <li>• Cestas de Chocolate & Mimos Gourmet</li>
                <li>• Mercado de Festas & Topos de Bolo 3D</li>
                <li>• Lembrancinhas e Chaveiros Especiais</li>
                <li>• Setor Corporativo & Brindes com Logotipo</li>
                <li>• Agendas, Cadernos e Papelaria Institucional</li>
              </ul>
            </div>

            {/* Col 4: Atendimento & Contato */}
            <div className="space-y-3">
              <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">
                Atendimento Direto
              </h4>
              <div className="flex items-start gap-2 text-xs text-slate-400">
                <Clock className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                <span>Segunda a Sábado: Atendimento e consultoria via WhatsApp</span>
              </div>
              <div className="pt-2">
                <a
                  id="footer-whatsapp-btn"
                  href={BRAND_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Falar com a Roh&Dih no WhatsApp</span>
                </a>
              </div>
            </div>

          </div>

          {/* Bottom Copyright & Disclaimer */}
          <div className="pt-8 border-t border-slate-800 text-center sm:flex sm:justify-between sm:items-center text-xs text-slate-500 space-y-2 sm:space-y-0">
            <div>
              © {new Date().getFullYear()} Roh&Dih Personalizados. Todos os direitos reservados.
            </div>
            <div className="flex items-center justify-center gap-1">
              <span>Feito com</span>
              <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" />
              <span>para eternizar suas melhores memórias.</span>
            </div>
          </div>

        </div>
      </footer>

      {/* Floating WhatsApp Button with Unread Badge */}
      {showFloatBtn && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
          {/* Tooltip callout */}
          <div className="hidden sm:flex items-center bg-white text-slate-800 px-3.5 py-2 rounded-2xl shadow-xl border border-purple-100 text-xs font-semibold animate-in slide-in-from-right duration-300">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping mr-2" />
            <span>Precisa de ajuda com seu presente?</span>
          </div>

          <a
            id="floating-whatsapp-trigger"
            href={BRAND_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-2xl shadow-emerald-700/50 transition-all duration-300 transform hover:scale-110 active:scale-95"
            aria-label="Abrir WhatsApp"
          >
            {/* Notification Badge */}
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-extrabold text-white ring-2 ring-white">
              1
            </span>
            <MessageCircle className="w-8 h-8 fill-white transition-transform group-hover:rotate-12" />
          </a>
        </div>
      )}
    </>
  );
};
