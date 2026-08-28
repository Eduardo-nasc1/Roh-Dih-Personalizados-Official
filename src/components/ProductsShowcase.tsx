import React, { useState } from 'react';
import { PRODUCTS_CATALOG, BRAND_CONFIG } from '../data/landingData';
import { ProductItem, ProductCategory } from '../types';
import { 
  Coffee, 
  Sparkles, 
  Gift, 
  BookMarked, 
  KeyRound, 
  Shirt, 
  Camera, 
  CreditCard, 
  FileText,
  MessageCircle,
  CheckCircle2,
  Tag,
  ArrowRight,
  Info
} from 'lucide-react';

export const ProductsShowcase: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('todos');
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const getProductIcon = (iconName: string) => {
    switch (iconName) {
      case 'Coffee': return Coffee;
      case 'Sparkles': return Sparkles;
      case 'Gift': return Gift;
      case 'BookMarked': return BookMarked;
      case 'KeyRound': return KeyRound;
      case 'Shirt': return Shirt;
      case 'Camera': return Camera;
      case 'CreditCard': return CreditCard;
      case 'FileText': return FileText;
      default: return Gift;
    }
  };

  const categoriesList: { id: ProductCategory; label: string; desc: string }[] = [
    { id: 'todos', label: 'Todos os Produtos', desc: 'Catálogo completo de 10 linhas' },
    { id: 'presentes', label: 'Presentes & Afeto', desc: 'Canecas, cestas de chocolate e álbuns' },
    { id: 'festas', label: 'Mercado de Festas', desc: 'Topos 3D, chaveiros e lembranças' },
    { id: 'corporativo', label: 'Setor Corporativo', desc: 'Agendas, camisetas, cartões e blocos' },
  ];

  const filteredProducts = activeCategory === 'todos' 
    ? PRODUCTS_CATALOG 
    : PRODUCTS_CATALOG.filter(p => p.category === activeCategory);

  const createWhatsAppLinkForProduct = (productName: string) => {
    const text = encodeURIComponent(`Olá Roh&Dih! Vi no site o produto *${productName}* e gostaria de ver opções de arte, preços e prazos.`);
    return `${BRAND_CONFIG.whatsappUrl}?text=${text}`;
  };

  return (
    <section id="produtos" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-[#1A365D] text-xs font-bold uppercase tracking-wider">
            <Tag className="w-3.5 h-3.5 text-[#1A365D]" />
            <span>Nosso Catálogo de Criações</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-[#1A365D] tracking-tight">
            Itens Feitos à Mão para Marcar Época
          </h2>

          <p className="text-base sm:text-lg text-slate-600">
            Cada produto é produzido com materiais nobres, acabamento impecável e arte personalizada para a sua ocasião.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {categoriesList.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-btn-${cat.id}`}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#1A365D] text-white shadow-md shadow-blue-900/20 scale-[1.02]'
                    : 'bg-slate-100 text-slate-700 hover:bg-purple-100 hover:text-[#1A365D]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const IconComponent = getProductIcon(product.iconName);
            return (
              <div
                key={product.id}
                id={`product-card-${product.id}`}
                className="bg-[#F8F9FA] rounded-2xl p-6 border border-slate-200/80 hover:border-[#9F7AEA] hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Badge & Category */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-purple-700 bg-purple-100/80 px-2.5 py-1 rounded-md">
                      {product.category === 'presentes' ? 'Presente Afetivo' : product.category === 'festas' ? 'Festa & Evento' : 'Corporativo'}
                    </span>
                    {product.badge && (
                      <span className="text-[11px] font-bold text-amber-900 bg-amber-200/80 px-2.5 py-1 rounded-md flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-600" />
                        {product.badge}
                      </span>
                    )}
                  </div>

                  {/* Icon + Product Title */}
                  <div className="flex items-start gap-3.5 mb-3">
                    <div className="w-12 h-12 rounded-xl bg-white text-[#1A365D] shadow-xs group-hover:bg-[#9F7AEA] group-hover:text-white transition-colors duration-200 flex items-center justify-center shrink-0 border border-slate-200/60">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-heading font-bold text-[#1A365D]">
                        {product.name}
                      </h3>
                      <div className="text-xs font-semibold text-emerald-700 mt-0.5">
                        {product.startingPrice}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                    {product.shortDesc}
                  </p>

                  {/* Feature Checkpoints */}
                  <div className="space-y-2 mb-5">
                    {product.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Ideal For Note */}
                  <div className="bg-white rounded-xl p-3 border border-slate-200/60 text-xs text-slate-600 mb-5">
                    <strong className="text-slate-800 font-semibold block mb-0.5">Ideal para:</strong>
                    {product.idealFor}
                  </div>
                </div>

                {/* Actions: Direct WhatsApp and Details */}
                <div className="space-y-2 pt-2 border-t border-slate-200/60">
                  <a
                    id={`btn-order-${product.id}`}
                    href={createWhatsAppLinkForProduct(product.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#1A365D] hover:bg-[#2A4365] text-white font-semibold text-sm shadow-sm transition-all group/btn"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>Personalizar no WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSelectedProduct(product)}
                    className="w-full text-center text-xs font-semibold text-purple-700 hover:text-purple-900 py-1.5 transition-colors cursor-pointer"
                  >
                    Ver detalhes completos + fotos
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal for Product Details / Customization tips */}
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-2 text-lg font-bold"
                aria-label="Fechar"
              >
                ✕
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-purple-100 text-[#9F7AEA] flex items-center justify-center">
                  {React.createElement(getProductIcon(selectedProduct.iconName), { className: 'w-6 h-6' })}
                </div>
                <div>
                  <span className="text-xs font-bold text-purple-700 uppercase">{selectedProduct.category}</span>
                  <h3 className="text-xl font-bold font-heading text-[#1A365D]">{selectedProduct.name}</h3>
                </div>
              </div>

              <div className="space-y-4 text-sm text-slate-600 mb-6">
                <p className="leading-relaxed">{selectedProduct.fullDesc}</p>

                <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
                  <h4 className="font-bold text-[#1A365D] mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-500" /> Diferenciais deste item:
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    {selectedProduct.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <span className="text-emerald-600 font-bold">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="text-xs text-slate-500 italic bg-slate-50 p-3 rounded-lg border border-slate-200">
                  💡 <strong>Dica da Roh&Dih:</strong> Você pode enviar suas próprias fotos, logotipo ou frases, e nós criamos uma arte exclusiva para você aprovar antes de produzirmos!
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="flex-1 py-3 px-4 rounded-xl border border-slate-200 text-slate-700 font-semibold text-sm hover:bg-slate-50"
                >
                  Voltar
                </button>
                <a
                  href={createWhatsAppLinkForProduct(selectedProduct.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-2 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Pedir no WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
