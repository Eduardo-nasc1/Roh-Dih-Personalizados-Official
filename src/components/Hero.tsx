import React from 'react';
import { BRAND_CONFIG } from '../data/landingData';
import { 
  MessageCircle, 
  Sparkles, 
  ShieldCheck, 
  Palette, 
  Star, 
  Heart,
  ArrowRight,
  Gift,
  Coffee,
  Crown
} from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-purple-50/50 via-white to-[#F8F9FA]">
      {/* Decorative ambient background glows */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-r from-purple-200/40 via-pink-200/30 to-blue-200/30 blur-3xl -z-10 pointer-events-none" />
      <div className="absolute -top-10 -right-10 w-72 h-72 bg-purple-300/20 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute top-1/2 -left-20 w-80 h-80 bg-blue-300/20 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: High-converting Copy */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 border border-purple-200 text-[#1A365D] text-xs sm:text-sm font-semibold shadow-xs">
              <Sparkles className="w-4 h-4 text-[#9F7AEA]" />
              <span>{BRAND_CONFIG.tagline}</span>
              <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.75rem] font-heading font-black tracking-tight text-[#1A365D] leading-[1.18]">
              Chega de presentes sem graça.{' '}
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-[#DB2777] via-[#9F7AEA] to-[#1A365D]">
                Transforme sua ideia em afeto
              </span>{' '}
              com presentes e brindes feitos sob medida.
            </h1>

            {/* Sub-headline: Differentiator focus */}
            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Aqui na <strong className="text-[#1A365D] font-bold">Roh&Dih Personalizados</strong>, nós não apenas anotamos o pedido. 
              Nós te damos uma <span className="text-purple-700 font-semibold bg-purple-50 px-1.5 py-0.5 rounded">consultoria criativa 1 a 1</span> para escolher a melhor arte, cores e materiais, criando peças que emocionam e eternizam datas especiais.
            </p>

            {/* Bullet Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 max-w-xl mx-auto lg:mx-0 text-left">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-medium">
                <div className="p-1 rounded-full bg-emerald-100 text-emerald-700">
                  <Palette className="w-3.5 h-3.5" />
                </div>
                <span>Você aprova a arte antes de produzir</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-medium">
                <div className="p-1 rounded-full bg-emerald-100 text-emerald-700">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <span>Garantia total de {BRAND_CONFIG.warrantyDays} dias</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-medium">
                <div className="p-1 rounded-full bg-emerald-100 text-emerald-700">
                  <Crown className="w-3.5 h-3.5" />
                </div>
                <span>Materiais nobres de alta durabilidade</span>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 font-medium">
                <div className="p-1 rounded-full bg-emerald-100 text-emerald-700">
                  <Gift className="w-3.5 h-3.5" />
                </div>
                <span>Embalagem pronta para encantar</span>
              </div>
            </div>

            {/* Primary & Secondary Call to Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                id="hero-whatsapp-cta"
                href={BRAND_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-600 text-white font-bold text-base sm:text-lg shadow-lg hover:shadow-emerald-600/30 transition-all duration-200 transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-6 h-6 fill-white" />
                <span>Pedir meu Personalizado Agora</span>
              </a>

              <a
                id="hero-catalog-btn"
                href="#produtos"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white hover:bg-slate-50 text-[#1A365D] font-bold text-base border border-slate-200 shadow-sm transition-all hover:border-purple-300"
              >
                <span>Conhecer os Produtos</span>
                <ArrowRight className="w-4 h-4 text-purple-600" />
              </a>
            </div>

            {/* Micro Social Proof under button */}
            <div className="flex items-center justify-center lg:justify-start gap-3 pt-2 text-xs text-slate-500">
              <div className="flex -space-x-1">
                {['bg-pink-400', 'bg-purple-400', 'bg-blue-400', 'bg-amber-400'].map((color, idx) => (
                  <span key={idx} className={`inline-block w-6 h-6 rounded-full ${color} border-2 border-white text-[9px] font-bold text-white flex items-center justify-center`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-1">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <span className="font-semibold text-slate-700">4.9/5</span>
                <span>(Mais de 1.200 clientes encantados)</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Brand Card Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Visual Box */}
              <div className="relative rounded-3xl bg-gradient-to-br from-[#1A365D] via-[#2A4365] to-[#4C1D95] p-6 sm:p-8 text-white shadow-2xl overflow-hidden border border-white/10">
                
                {/* Background glow circle inside card */}
                <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#9F7AEA]/30 rounded-full blur-2xl" />
                <div className="absolute -left-12 -bottom-12 w-48 h-48 bg-pink-500/20 rounded-full blur-2xl" />

                {/* Card Top Pill */}
                <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-5">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-xs font-semibold text-purple-200 uppercase tracking-wider">Ateliê Roh&Dih Ativo</span>
                  </div>
                  <span className="text-xs bg-white/10 px-2.5 py-1 rounded-full text-amber-300 font-medium flex items-center gap-1">
                    <Sparkles className="w-3 h-3" /> Feito com Amor
                  </span>
                </div>

                {/* Headline within Showcase */}
                <div className="space-y-2 mb-6">
                  <h3 className="text-xl sm:text-2xl font-bold font-heading text-white">
                    Seu Presente Exclusivo em 4 Categorias:
                  </h3>
                  <p className="text-xs sm:text-sm text-purple-200">
                    Do presente de 1 unidade até grandes lotes corporativos e festas.
                  </p>
                </div>

                {/* Grid of highlight items */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3.5 border border-white/10 hover:bg-white/15 transition-colors">
                    <Coffee className="w-5 h-5 text-amber-300 mb-2" />
                    <div className="font-bold text-sm text-white">Canecas & Copos</div>
                    <div className="text-[11px] text-purple-200">Cerâmica nobre, mágicas e personalização total.</div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3.5 border border-white/10 hover:bg-white/15 transition-colors">
                    <Sparkles className="w-5 h-5 text-pink-300 mb-2" />
                    <div className="font-bold text-sm text-white">Topos de Bolo 3D</div>
                    <div className="text-[11px] text-purple-200">Camadas luxo, glitter e temas personalizados.</div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3.5 border border-white/10 hover:bg-white/15 transition-colors">
                    <Gift className="w-5 h-5 text-purple-300 mb-2" />
                    <div className="font-bold text-sm text-white">Cestas & Mimos</div>
                    <div className="text-[11px] text-purple-200">Chocolates finos + itens personalizados.</div>
                  </div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3.5 border border-white/10 hover:bg-white/15 transition-colors">
                    <Crown className="w-5 h-5 text-emerald-300 mb-2" />
                    <div className="font-bold text-sm text-white">Linha Corporativa</div>
                    <div className="text-[11px] text-purple-200">Agendas, camisetas, cartões e blocos.</div>
                  </div>
                </div>

                {/* Floating Artisan Assurance Badge */}
                <div className="bg-white text-slate-800 rounded-2xl p-4 shadow-lg border border-purple-100 flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#9F7AEA] to-[#EC4899] flex items-center justify-center text-white shrink-0 shadow-md">
                    <Heart className="w-6 h-6 fill-white" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#1A365D] uppercase tracking-wide">
                      Consultoria Exclusiva
                    </div>
                    <div className="text-xs text-slate-600 leading-snug">
                      "Você traz a história, nós criamos a arte perfeita para emocionar."
                    </div>
                  </div>
                </div>

              </div>

              {/* Decorative mini floating pills around card */}
              <div className="absolute -bottom-4 -right-4 bg-emerald-600 text-white text-xs font-bold px-3.5 py-2 rounded-full shadow-lg flex items-center gap-1.5 border-2 border-white">
                <ShieldCheck className="w-4 h-4" />
                <span>Garantia 7 Dias</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
