import React, { useState, useEffect } from 'react';
import { TableShape, EdgeFinish, Material, TableSize } from '../types';
import { RefreshCw } from 'lucide-react';

interface PreviewPanelProps {
  shape: TableShape;
  edge: EdgeFinish;
  material: Material;
  size: TableSize;
  totalPrice: number;
  onFinish?: () => void; // Added onFinish prop
}

export const PreviewPanel: React.FC<PreviewPanelProps> = ({ shape, edge, material, size, totalPrice, onFinish }) => {
  const [animKey, setAnimKey] = useState(0);
  const [isImageLoading, setIsImageLoading] = useState(false);

  // Trigger animation when material or shape changes
  useEffect(() => {
    setAnimKey(prev => prev + 1);
    setIsImageLoading(true);
  }, [shape.id, material.id, shape.subShape]);

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  return (
    <div className="flex-1 bg-gray-100 relative flex flex-col h-auto lg:h-full lg:overflow-hidden order-1 lg:order-3 group">

      {/* Visual Area - Full Bleed Image */}
      <div className="flex-1 relative min-h-[400px] lg:min-h-0 w-full h-full overflow-hidden">

        {/* Image Container */}
        <div key={animKey} className="absolute inset-0 w-full h-full animate-in fade-in duration-700">
          <img
            src={material.images[shape.id] || shape.image}
            alt="Mesa Visual"
            onLoad={() => setIsImageLoading(false)}
            className={`
                    w-full h-full object-cover
                    transition-all duration-700 ease-out hover:scale-105
                    ${isImageLoading ? 'opacity-0' : 'opacity-100'}
                `}
          />

          {/* Material Tint Overlay */}
          {/* We apply a subtle overlay to simulate the material 'vibe' on the whole room/image */}
          <div
            className="absolute inset-0 mix-blend-color pointer-events-none transition-colors duration-700 opacity-20"
            style={{ backgroundColor: material.hex }}
          />
          <div
            className="absolute inset-0 mix-blend-multiply pointer-events-none transition-colors duration-700 opacity-10"
            style={{ backgroundColor: material.hex }}
          />
        </div>

        {/* Loading State */}
        {isImageLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 z-20">
            <div className="w-8 h-8 border-4 border-[#FE6C23] border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
      </div>

      {/* Footer Price Sticky - Desktop Only - Clean White style */}
      <div className="hidden lg:flex bg-white/80 backdrop-blur-md border-t border-gray-100 px-8 py-5 justify-between items-center z-20 shadow-[0_-4px_20px_rgba(0,0,0,0.02)]">
        <div>
          <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-0.5">Total Estimado</p>
          <div className="flex items-baseline gap-2">
            <p className="text-3xl font-black text-gray-900 tracking-tight leading-none">
              {formatPrice(totalPrice)}
            </p>
            <span className="text-[9px] font-bold text-[#FE6C23] bg-[#FE6C23]/5 px-1.5 py-0.5 rounded-sm uppercase tracking-wide">12x s/ juros</span>
          </div>
        </div>
        <button
          onClick={onFinish}
          className="bg-[#FE6C23] hover:bg-[#e05e1e] text-white font-bold text-sm py-3 px-10 rounded-lg uppercase tracking-widest transition-all duration-300 transform active:scale-[0.98] shadow-md shadow-orange-500/10"
        >
          Finalizar
        </button>
      </div>

      <style>{`
        @keyframes fade-in-slow {
          0% { opacity: 0; transform: scale(1.02); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in-slow {
          animation: fade-in-slow 0.8s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }
      `}</style>
    </div>
  );
};