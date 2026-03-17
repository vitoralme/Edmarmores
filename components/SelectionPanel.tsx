import React, { useRef, useEffect } from 'react';
import { StepId, TableShape, EdgeFinish, Material, TableSize } from '../types';
import { SHAPES, EDGES, MATERIALS, SIZES } from '../data/carData';
import { CheckCircle2, Circle, ChevronRight, Edit2, ShieldCheck, Truck, MessageCircle, Ruler } from 'lucide-react';

interface SelectionPanelProps {
  currentStep: StepId;
  selectedShape: TableShape;
  selectedEdge: EdgeFinish;
  selectedMaterial: Material;
  selectedSize: TableSize;
  onSelectShape: (s: TableShape) => void;
  onSelectEdge: (e: EdgeFinish) => void;
  onSelectMaterial: (m: Material) => void;
  onSelectSize: (sz: TableSize) => void;
  onNext: () => void;
  onStepChange?: (step: StepId) => void;
  onFinish?: () => void;
}

export const SelectionPanel: React.FC<SelectionPanelProps> = ({
  currentStep,
  selectedShape,
  selectedEdge,
  selectedMaterial,
  selectedSize,
  onSelectShape,
  onSelectEdge,
  onSelectMaterial,
  onSelectSize,
  onNext,
  onStepChange,
  onFinish
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      const selectedEl = scrollContainerRef.current.querySelector('[data-selected="true"]');
      if (selectedEl) {
        setTimeout(() => {
          selectedEl.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        }, 100);
      }
    }
  }, [currentStep, selectedShape.id, selectedEdge.id, selectedMaterial.id, selectedSize.id]);

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  // Helper to calculate dimensions based on shape and capacity
  const getDimensions = (shapeId: string, capacity: number): string => {
    const isRound = shapeId === 'redondo';
    switch (capacity) {
      case 4: return isRound ? 'Ø 1.10m' : '1.40m x 0.80m';
      case 6: return isRound ? 'Ø 1.30m' : '1.80m x 0.90m';
      case 8: return isRound ? 'Ø 1.50m' : '2.20m x 1.10m';
      case 10: return isRound ? 'Ø 1.80m' : '2.60m x 1.20m';
      default: return 'Medida sob consulta';
    }
  };

  const renderContent = () => {
    const containerClass = "flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible pb-8 lg:pb-0 px-4 lg:px-0 snap-x hide-scrollbar";
    const itemBaseClass = "relative cursor-pointer transition-all duration-300 flex-shrink-0 snap-center overflow-hidden group rounded-xl border-2";

    // Softer selection style
    const getSelectionClass = (isSelected: boolean) =>
      isSelected
        ? 'border-[#FE6C23] bg-white shadow-lg shadow-orange-500/5'
        : 'border-transparent bg-white hover:border-gray-200 shadow-sm';

    const cardWidthClass = "w-72 lg:w-full";

    switch (currentStep) {
      case 'material':
        return (
          <div className="h-full flex flex-col">
            <div ref={scrollContainerRef} className={`${containerClass} lg:grid lg:grid-cols-2 lg:gap-3 lg:overflow-visible lg:pb-0`}>
              {MATERIALS.map((m) => {
                const isSelected = selectedMaterial.id === m.id;
                return (
                  <div
                    key={m.id}
                    data-selected={isSelected}
                    onClick={() => onSelectMaterial(m)}
                    className={`${itemBaseClass} w-56 lg:w-auto p-3.5 flex flex-col items-center text-center
                      ${getSelectionClass(isSelected)}
                    `}
                  >
                    <div
                      className="w-full h-24 lg:h-28 rounded-lg mb-3 border border-gray-50 bg-cover bg-center relative overflow-hidden shadow-inner"
                      style={{
                        backgroundColor: m.hex,
                        backgroundImage: `url('${m.previewImage}')`
                      }}
                    >
                      {/* Shine effect */}
                      {m.finish === 'Polido' && (
                        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-40" />
                      )}
                      {isSelected && (
                        <div className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-sm">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#FE6C23]" />
                        </div>
                      )}
                    </div>
                    <div className="w-full flex justify-between items-end">
                      <div className="text-left">
                        <span className="font-bold text-xs uppercase text-gray-900 leading-tight block mb-0.5">{m.name}</span>
                        <span className="text-[9px] text-gray-400 font-black uppercase tracking-wider">{m.finish}</span>
                      </div>
                      <span className="text-xs font-bold text-gray-900">
                        {m.price === 0 ? '---' : `+${formatPrice(m.price)}`}
                      </span>
                    </div>
                  </div>
                );
              })}
              <div className="w-1 lg:hidden flex-shrink-0" />
            </div>
          </div>
        );

      case 'shape':
        return (
          <div className="flex flex-col gap-6">
            <div ref={scrollContainerRef} className={containerClass}>
              {SHAPES.map((s) => {
                const isSelected = selectedShape.id === s.id;
                return (
                  <div
                    key={s.id}
                    data-selected={isSelected}
                    onClick={() => {
                      if (s.id === 'organico' && !selectedShape.subShape) {
                        onSelectShape({ ...s, subShape: 'Oval' });
                      } else {
                        onSelectShape(s);
                      }
                    }}
                    className={`${itemBaseClass} ${cardWidthClass} p-0 ${getSelectionClass(isSelected)}`}
                  >
                    <div className="relative h-36 lg:h-40 overflow-hidden bg-gray-50">
                      <img src={selectedMaterial.images[s.id] || s.image} alt={s.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className={`absolute top-2.5 right-2.5 rounded-full p-1 ${isSelected ? 'bg-white shadow-sm' : 'bg-black/10'}`}>
                        {isSelected ? <CheckCircle2 className="text-[#FE6C23] w-5 h-5" /> : <Circle className="text-white w-5 h-5" />}
                      </div>
                    </div>

                    <div className="p-4 lg:p-5">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-gray-900 text-base lg:text-lg uppercase leading-tight w-2/3">
                          {s.name}
                        </h3>
                        <p className="font-bold text-gray-900 text-base lg:text-lg text-right">
                          {s.basePrice === 0 ? 'INCLUSO' : `+ ${formatPrice(s.basePrice)}`}
                        </p>
                      </div>
                      <p className="text-xs lg:text-sm text-gray-400 line-clamp-2 h-8 lg:h-10 leading-relaxed font-medium">{s.description}</p>
                    </div>
                  </div>
                );
              })}
              <div className="w-1 lg:hidden flex-shrink-0" />
            </div>

            {/* Sub-options for Organic Shape */}
            {selectedShape.id === 'organico' && (
              <div className="px-5 lg:px-0 animate-in fade-in slide-in-from-top-3 duration-500">
                <div className="bg-gray-50/50 p-5 rounded-xl border border-gray-100">
                  <h4 className="text-[9px] font-black uppercase text-gray-400 tracking-[0.2em] mb-3">Variação do Formato</h4>
                  <div className="grid grid-cols-1 gap-2">
                    {['Oval', 'Feijão', 'Personalizada'].map((sub) => {
                      const isSubSelected = selectedShape.subShape === sub;
                      return (
                        <button
                          key={sub}
                          onClick={() => onSelectShape({ ...selectedShape, subShape: sub })}
                          className={`flex items-center justify-between p-3.5 rounded-lg border-2 transition-all duration-300 ${isSubSelected
                            ? 'border-[#FE6C23] bg-white shadow-sm'
                            : 'border-transparent bg-white/40 hover:bg-white hover:border-gray-200'
                            }`}
                        >
                          <span className={`font-bold uppercase text-xs ${isSubSelected ? 'text-gray-900' : 'text-gray-500'}`}>
                            {sub}
                          </span>
                          {isSubSelected ? (
                            <CheckCircle2 className="w-4 h-4 text-[#FE6C23]" />
                          ) : (
                            <Circle className="w-4 h-4 text-gray-100" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 'edge':
        return (
          <div ref={scrollContainerRef} className={containerClass}>
            {EDGES.map((e) => {
              const isSelected = selectedEdge.id === e.id;
              return (
                <div
                  key={e.id}
                  data-selected={isSelected}
                  onClick={() => onSelectEdge(e)}
                  className={`${itemBaseClass} ${cardWidthClass} p-5 flex flex-col justify-between min-h-[140px]
                    ${getSelectionClass(isSelected)}
                  `}
                >
                  <div className="flex justify-between items-start mb-1.5">
                    <h3 className="font-bold text-sm lg:text-base uppercase text-gray-900 w-3/4">{e.name}</h3>
                    {isSelected ? <CheckCircle2 className="w-5 h-5 text-[#FE6C23]" /> : <Circle className="w-5 h-5 text-gray-100" />}
                  </div>
                  <p className="text-[11px] lg:text-xs text-gray-400 leading-relaxed mb-4 flex-grow font-medium">
                    {e.description}
                  </p>
                  <div className="mt-auto pt-3 border-t border-gray-50 flex justify-between items-center">
                    <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest">Adicional</span>
                    <span className="font-bold text-base text-gray-900">
                      {e.price === 0 ? 'Incluso' : `+ ${formatPrice(e.price)}`}
                    </span>
                  </div>
                </div>
              );
            })}
            <div className="w-1 lg:hidden flex-shrink-0" />
          </div>
        );

      case 'size':
        return (
          <div ref={scrollContainerRef} className={containerClass}>
            {SIZES.map((sz) => {
              const isSelected = selectedSize.id === sz.id;
              const dimensions = getDimensions(selectedShape.id, sz.capacity);
              return (
                <div
                  key={sz.id}
                  data-selected={isSelected}
                  onClick={() => onSelectSize(sz)}
                  className={`${itemBaseClass} ${cardWidthClass} p-5 flex items-center justify-between
                    ${getSelectionClass(isSelected)}
                  `}
                >
                  <div className="flex flex-col">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <Ruler className="w-3.5 h-3.5 text-gray-300" />
                      <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">{dimensions}</span>
                    </div>
                    <h3 className="font-bold text-lg lg:text-xl uppercase text-gray-900 leading-tight">{sz.name}</h3>
                  </div>
                  <span className="font-bold text-xs text-gray-900 bg-gray-50 border border-gray-100 px-2.5 py-1 rounded">
                    {sz.priceModifier === 0 ? 'INCLUSO' : `+ ${formatPrice(sz.priceModifier)}`}
                  </span>
                </div>
              );
            })}
            <div className="w-1 lg:hidden flex-shrink-0" />
          </div>
        );

      case 'summary':
        const total = selectedShape.basePrice + selectedEdge.price + selectedMaterial.price + selectedSize.priceModifier;

        // Helper to create summary rows
        const SummaryRow = ({ label, value, subtext, onEdit, price }: { label: string, value: string, subtext?: string, onEdit: () => void, price?: number }) => (
          <div className="flex items-center justify-between py-3.5 border-b border-gray-50 last:border-0 group">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[9px] font-black text-gray-300 uppercase tracking-widest leading-none">{label}</span>
              </div>
              <div className="flex items-center gap-2">
                <h4 className="font-bold text-gray-900 uppercase text-xs lg:text-sm leading-tight">{value}</h4>
                {subtext && <span className="text-[9px] font-bold text-gray-400 bg-gray-50 px-1.5 py-0.5 rounded-sm">{subtext}</span>}
              </div>
            </div>
            <div className="text-right flex flex-col items-end gap-1">
              <button
                onClick={onEdit}
                className="p-1.5 text-gray-200 hover:text-[#FE6C23] hover:bg-orange-50 rounded-full transition-colors"
                title="Editar"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </button>
              {price !== undefined && price > 0 && (
                <span className="text-[10px] font-bold text-gray-400 leading-none">+ {formatPrice(price)}</span>
              )}
            </div>
          </div>
        );

        return (
          <div className="space-y-6 px-1 h-full flex flex-col">
            <div className="bg-white rounded-2xl shadow-[0_2px_20px_rgba(0,0,0,0.04)] border border-gray-100 overflow-hidden">
              <div className="bg-gray-900 p-6 flex justify-between items-center">
                <h2 className="text-white font-black text-lg uppercase tracking-wider">Sua Configuração</h2>
                <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-[#FE6C23]" />
                </div>
              </div>

              <div className="p-6">
                <SummaryRow
                  label="Material"
                  value={selectedMaterial.name}
                  subtext={selectedMaterial.finish}
                  price={selectedMaterial.price > 0 ? selectedMaterial.price : undefined}
                  onEdit={() => onStepChange?.('material')}
                />
                <SummaryRow
                  label="Modelo"
                  value={selectedShape.name}
                  subtext={selectedShape.subShape}
                  price={selectedShape.basePrice > 0 ? selectedShape.basePrice : undefined}
                  onEdit={() => onStepChange?.('shape')}
                />
                <SummaryRow
                  label="Acabamento"
                  value={selectedEdge.name}
                  price={selectedEdge.price > 0 ? selectedEdge.price : undefined}
                  onEdit={() => onStepChange?.('edge')}
                />
                <SummaryRow
                  label="Tamanho"
                  value={selectedSize.name}
                  subtext={getDimensions(selectedShape.id, selectedSize.capacity)}
                  price={selectedSize.priceModifier > 0 ? selectedSize.priceModifier : undefined}
                  onEdit={() => onStepChange?.('size')}
                />
              </div>

              <div className="bg-orange-50/50 p-5 border-t border-orange-100/30">
                <div className="flex justify-between items-end mb-1">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Investimento Total</span>
                  <span className="text-2xl font-black text-gray-900 tracking-tight">{formatPrice(total)}</span>
                </div>
                <div className="text-right mb-5">
                  <span className="text-[10px] font-bold text-[#FE6C23] uppercase tracking-wide">
                    ou 12x de {formatPrice(total / 12)} s/ juros
                  </span>
                </div>

                <button
                  onClick={onFinish}
                  className="w-full bg-[#FE6C23] hover:bg-[#e05e1e] text-white font-bold py-3.5 px-6 rounded-lg shadow-md shadow-orange-500/10 flex items-center justify-center gap-2.5 transition-all active:scale-[0.98]"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span className="uppercase tracking-widest text-[11px]">Enviar Orçamento</span>
                </button>

                <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div className="flex gap-2.5">
                    <Truck className="w-4 h-4 text-[#FE6C23] shrink-0 mt-0.5" />
                    <p className="text-[10px] leading-relaxed text-gray-500 font-medium italic">
                      "Frete grátis para região metropolitana de Belo Horizonte. Consulte frete com o vendedor para outros locais."
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-10 lg:h-0"></div>
          </div>
        );

      default:
        return <div></div>;
    }
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 'material': return "1. Material";
      case 'shape': return "2. Formato";
      case 'edge': return "3. Acabamento";
      case 'size': return "4. Tamanho";
      case 'summary': return "5. Resumo";
    }
  }

  return (
    <div className="w-full lg:w-[440px] bg-[#fdfdfe] flex flex-col h-auto lg:h-full z-10 relative order-2 lg:order-2 pb-24 lg:pb-0 border-l border-gray-100">
      {/* Header of Selection Panel */}
      <div className="px-5 py-6 lg:px-8 lg:py-7 pb-2">
        <h2 className="hidden lg:block text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-1.5">Passo Atual</h2>
        <div className="flex justify-between items-center mb-1 lg:mb-0">
          <h1 className="text-xl lg:text-2xl font-black text-gray-900 uppercase leading-tight tracking-tight">{getStepTitle()}</h1>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 px-0 lg:px-8 lg:pt-2 overflow-y-visible lg:overflow-y-auto custom-scrollbar">
        {renderContent()}
      </div>

      {/* Bottom Action Bar (Mobile Sticky) */}
      {currentStep !== 'summary' && (
        <div className="fixed lg:static bottom-0 left-0 right-0 p-4 lg:px-8 lg:py-5 bg-white border-t border-gray-100 z-50">
          <button
            onClick={onNext}
            className="w-full bg-[#FE6C23] hover:bg-[#e05e1e] text-white font-bold uppercase text-[11px] tracking-[0.2em] py-3.5 px-6 rounded-lg flex items-center justify-between transition-all duration-300 shadow-md shadow-orange-500/10 active:scale-[0.98]"
          >
            <span className="pl-1">Próximo Passo</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};