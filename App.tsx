import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { MobileNav } from './components/MobileNav';
import { SelectionPanel } from './components/SelectionPanel';
import { PreviewPanel } from './components/PreviewPanel';
import { Step, StepId, TableShape, EdgeFinish, Material, TableSize } from './types';
import { SHAPES, EDGES, MATERIALS, SIZES } from './data/carData';

// Steps Definition based on user image
const STEPS: Step[] = [
  { id: 'material', label: 'Material', number: 1 },
  { id: 'shape', label: 'Formato', number: 2 },
  { id: 'edge', label: 'Acabamento', number: 3 },
  { id: 'size', label: 'Tamanhos', number: 4 },
  { id: 'summary', label: 'Resumo', number: 5 },
];

const App: React.FC = () => {
  // Application State
  const [currentStep, setCurrentStep] = useState<StepId>('material');

  // Selection State (Initialized with defaults)
  const [selectedShape, setSelectedShape] = useState<TableShape>(SHAPES[0]);
  const [selectedEdge, setSelectedEdge] = useState<EdgeFinish>(EDGES[0]);
  const [selectedMaterial, setSelectedMaterial] = useState<Material>(MATERIALS[0]);
  const [selectedSize, setSelectedSize] = useState<TableSize>(SIZES[1]); // Default to 6 people

  // Navigation Logic
  const handleStepChange = (stepId: StepId) => {
    setCurrentStep(stepId);
  };

  const handleNextStep = () => {
    const currentIndex = STEPS.findIndex(s => s.id === currentStep);
    if (currentIndex < STEPS.length - 1) {
      setCurrentStep(STEPS[currentIndex + 1].id);
    }
  };

  const calculateTotal = () => {
    return selectedShape.basePrice + selectedEdge.price + selectedMaterial.price + selectedSize.priceModifier;
  };

  const totalPrice = calculateTotal();

  const formatPrice = (val: number) => {
    return val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  };

  // WhatsApp Integration
  const handleFinish = () => {
    // Removed emojis to prevent encoding issues
    const shapeDisplay = selectedShape.subShape
      ? `${selectedShape.name} (${selectedShape.subShape})`
      : selectedShape.name;

    const message = `Olá! Montei uma mesa no configurador da Edmármores e gostaria de confirmar o orçamento:

*Material:* ${selectedMaterial.name} (${selectedMaterial.finish})
*Modelo:* ${shapeDisplay}
*Acabamento:* ${selectedEdge.name}
*Tamanho:* ${selectedSize.name}

*Valor Estimado:* ${formatPrice(totalPrice)}

Gostaria de saber mais detalhes sobre prazo e entrega.`;

    // Encode for URL
    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = "5513997538159";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="flex flex-col lg:flex-row h-screen w-full overflow-hidden bg-white">

      {/* Mobile Header */}
      <div className="bg-white text-gray-900 px-4 py-2 flex justify-between items-center lg:hidden sticky top-0 z-50 border-b border-gray-100 shadow-sm">
        <img src="imagens/logo.png" alt="Logo" className="w-32 h-12 object-contain object-left" />
        <div className="text-right flex flex-col justify-center">
          <p className="text-[9px] font-bold tracking-widest uppercase text-gray-400 leading-none mb-1">Total Estimado</p>
          <p className="text-sm font-black text-[#FE6C23] leading-none tracking-tight">
            {formatPrice(totalPrice)}
          </p>
        </div>
      </div>

      {/* 1. Navigation Sidebar (Desktop) */}
      <Sidebar
        currentStep={currentStep}
        steps={STEPS}
        onStepChange={handleStepChange}
      />

      {/* 1b. Navigation Tabs (Mobile) */}
      <MobileNav
        currentStep={currentStep}
        steps={STEPS}
        onStepChange={handleStepChange}
      />

      {/* Main Content Area: Stacked on Mobile, Row on Desktop */}
      <div className="flex flex-1 flex-col lg:flex-row overflow-y-auto lg:overflow-hidden scroll-smooth">

        {/* 3. Visual Preview Panel (Top on Mobile, Right on Desktop) */}
        <PreviewPanel
          shape={selectedShape}
          edge={selectedEdge}
          material={selectedMaterial}
          size={selectedSize}
          totalPrice={totalPrice}
          onFinish={handleFinish}
        />

        {/* 2. Selection Middle Panel (Bottom on Mobile, Middle on Desktop) */}
        <SelectionPanel
          currentStep={currentStep}
          selectedShape={selectedShape}
          selectedEdge={selectedEdge}
          selectedMaterial={selectedMaterial}
          selectedSize={selectedSize}
          onSelectShape={setSelectedShape}
          onSelectEdge={setSelectedEdge}
          onSelectMaterial={setSelectedMaterial}
          onSelectSize={setSelectedSize}
          onNext={handleNextStep}
          onStepChange={handleStepChange}
          onFinish={handleFinish}
        />

      </div>
    </div>
  );
};

export default App;