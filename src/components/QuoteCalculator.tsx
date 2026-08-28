import React, { useState } from 'react';
import { BRAND_CONFIG } from '../data/landingData';
import { 
  Calculator, 
  MessageCircle, 
  Sparkles, 
  Check, 
  Send,
  HelpCircle,
  Clock,
  HeartHandshake
} from 'lucide-react';

export const QuoteCalculator: React.FC = () => {
  const [occasion, setOccasion] = useState('Aniversário / Presente Especial');
  const [selectedItems, setSelectedItems] = useState<string[]>(['Canecas Personalizadas']);
  const [quantity, setQuantity] = useState('1 a 5 unidades');
  const [specialNote, setSpecialNote] = useState('');

  const occasions = [
    'Aniversário / Presente Especial',
    'Corporativo / Brinde para Empresa',
    'Festa Infantil / Mesversário',
    'Casamento / Noivado / Padrinhos',
    'Dia dos Namorados / Amor',
    'Formatura / Conquista',
    'Maternidade / Chá de Bebê',
  ];

  const availableItems = [
    'Canecas Personalizadas',
    'Topos de Bolo 3D',
    'Cestas de Chocolates',
    'Agendas & Planners',
    'Chaveiros Personalizados',
    'Camisetas Estampadas',
    'Álbuns de Fotos',
    'Cartões de Visita',
    'Cadernos & Blocos',
  ];

  const quantities = [
    '1 unidade (Presente único)',
    '2 a 5 unidades (Família/Amigos)',
    '10 a 30 unidades (Festa/Equipe)',
    '50 a 100+ unidades (Corporativo/Lote)',
  ];

  const toggleItem = (item: string) => {
    if (selectedItems.includes(item)) {
      if (selectedItems.length > 1) {
        setSelectedItems(selectedItems.filter(i => i !== item));
      }
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const generateWhatsAppMessage = () => {
    const text = `*Olá Roh&Dih Personalizados!* 👋
Gostaria de um orçamento e consultoria de arte:

🎉 *Ocasião:* ${occasion}
🎁 *Itens de interesse:* ${selectedItems.join(', ')}
🔢 *Quantidade estimada:* ${quantity}
${specialNote ? `📝 *Observação:* ${specialNote}\n` : ''}
Podemos conversar sobre as opções de arte e prazos?`;

    return `${BRAND_CONFIG.whatsappUrl}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section id="simulador" className="py-20 bg-gradient-to-b from-white via-purple-50/40 to-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Box Container */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-purple-100 relative overflow-hidden">
          
          {/* Decorative Corner Glow */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-purple-200/50 to-transparent rounded-bl-full pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
              <Calculator className="w-3.5 h-3.5" />
              <span>Simulador Interativo</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold text-[#1A365D]">
              Monte sua Ideia & Receba Atendimento Rápido
            </h2>
            <p className="text-sm text-slate-600">
              Selecione o que você tem em mente e nosso WhatsApp abrirá com tudo pronto para você tirar dúvidas e receber sua prévia de arte!
            </p>
          </div>

          <div className="space-y-6">
            
            {/* Step 1: Ocasião */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1A365D] mb-2">
                1. Qual é a ocasião ou objetivo?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {occasions.map((occ) => (
                  <button
                    key={occ}
                    type="button"
                    onClick={() => setOccasion(occ)}
                    className={`text-left px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all flex items-center justify-between cursor-pointer ${
                      occasion === occ
                        ? 'bg-[#1A365D] text-white font-semibold shadow-xs'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/60'
                    }`}
                  >
                    <span>{occ}</span>
                    {occasion === occ && <Check className="w-4 h-4 text-amber-400 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Produtos */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1A365D] mb-2">
                2. Quais itens você deseja personalizar? (Selecione um ou mais)
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {availableItems.map((item) => {
                  const isSelected = selectedItems.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleItem(item)}
                      className={`px-3 py-2 rounded-xl text-xs font-medium transition-all flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-purple-600 text-white font-semibold shadow-xs'
                          : 'bg-slate-50 text-slate-700 hover:bg-purple-50 border border-slate-200/60'
                      }`}
                    >
                      <span className="truncate">{item}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-white shrink-0 ml-1" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Quantidade */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1A365D] mb-2">
                3. Quantidade aproximada:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {quantities.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQuantity(q)}
                    className={`text-left px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all flex items-center justify-between cursor-pointer ${
                      quantity === q
                        ? 'bg-emerald-700 text-white font-semibold shadow-xs'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/60'
                    }`}
                  >
                    <span>{q}</span>
                    {quantity === q && <Check className="w-4 h-4 text-white shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Observações adicionais */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#1A365D] mb-1.5">
                4. Algum detalhe especial? (Opcional)
              </label>
              <input
                type="text"
                value={specialNote}
                onChange={(e) => setSpecialNote(e.target.value)}
                placeholder="Ex: Quero colocar a foto do meu pai com a frase que ele mais gosta..."
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#9F7AEA]"
              />
            </div>

            {/* Preview Box & Submit */}
            <div className="bg-purple-50 rounded-2xl p-5 border border-purple-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left space-y-1">
                <div className="text-xs font-bold text-purple-900 uppercase flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Pronto para enviar para a Roh&Dih!
                </div>
                <div className="text-xs text-slate-600">
                  Ao clicar, você será direcionado para o WhatsApp com seu resumo preenchido.
                </div>
              </div>

              <a
                id="simulator-send-whatsapp"
                href={generateWhatsAppMessage()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md hover:shadow-emerald-600/30 transition-all shrink-0"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Enviar Simulação no WhatsApp</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
