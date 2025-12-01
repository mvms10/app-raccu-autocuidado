"use client";

import { useState } from 'react';
import { Shirt, Crown, Star, Package, Heart, Zap, ArrowLeft } from 'lucide-react';

export default function StoreScreen({ onBack }) {
  const [activeTab, setActiveTab] = useState('clothes');

  const tabs = [
    { id: 'clothes', label: 'Roupas', icon: Shirt },
    { id: 'accessories', label: 'Acessórios', icon: Crown },
    { id: 'items', label: 'Itens', icon: Package },
    { id: 'premium', label: 'Premium', icon: Star },
  ];

  const items = {
    clothes: [
      { id: 1, name: 'Chapéu de Explorador', description: 'Para aventuras!', priceNuts: 50, priceBRL: 4.99, premium: false, category: 'Chapéus' },
      { id: 2, name: 'Jaqueta Estilosa', description: 'Mantenha-se aquecido', priceNuts: 100, priceBRL: 9.99, premium: false, category: 'Roupas' },
      { id: 3, name: 'Tênis Esportivos', description: 'Para corridas rápidas', priceNuts: 80, priceBRL: 7.99, premium: false, category: 'Calçados' },
      { id: 4, name: 'Roupa de Super-Herói', description: 'Salve o dia!', priceNuts: 150, priceBRL: 14.99, premium: true, category: 'Temáticas' },
    ],
    accessories: [
      { id: 5, name: 'Colar Brilhante', description: 'Para se sentir especial', priceNuts: 30, priceBRL: 2.99, premium: false, category: 'Jóias' },
      { id: 6, name: 'Óculos de Sol', description: 'Proteção UV', priceNuts: 40, priceBRL: 3.99, premium: false, category: 'Óculos' },
      { id: 7, name: 'Sensor de Glicose', description: 'Acompanhamento médico', priceNuts: 200, priceBRL: 19.99, premium: true, category: 'Médicos' },
      { id: 8, name: 'Aparelho Auditivo', description: 'Audição aprimorada', priceNuts: 250, priceBRL: 24.99, premium: true, category: 'Médicos' },
    ],
    items: [
      { id: 9, name: 'Skate Elétrico', description: 'Mobilidade rápida', priceNuts: 300, priceBRL: 29.99, premium: false, category: 'Mobilidade' },
      { id: 10, name: 'Microfone Profissional', description: 'Para shows!', priceNuts: 180, priceBRL: 17.99, premium: false, category: 'Entretenimento' },
      { id: 11, name: 'Mochila Aventura', description: 'Para carregar itens', priceNuts: 120, priceBRL: 11.99, premium: false, category: 'Utilitários' },
      { id: 12, name: 'Bola Colorida', description: 'Para brincar', priceNuts: 25, priceBRL: 1.99, premium: false, category: 'Brinquedos' },
    ],
    premium: [
      { id: 13, name: 'Roupa Real', description: 'Para ocasiões especiais', priceNuts: 500, priceBRL: 49.99, premium: true, category: 'Exclusivas' },
      { id: 14, name: 'Acessório Mágico', description: 'Poderes especiais', priceNuts: 400, priceBRL: 39.99, premium: true, category: 'Exclusivas' },
      { id: 15, name: 'Tema Especial', description: 'Visual único', priceNuts: 600, priceBRL: 59.99, premium: true, category: 'Temas' },
      { id: 16, name: 'Coleção Limitada', description: 'Edição rara', priceNuts: 800, priceBRL: 79.99, premium: true, category: 'Coleções' },
    ],
  };

  const handlePurchase = (item: any) => {
    // Lógica de compra
    console.log('Comprando:', item.name);
  };

  const currentItems = items[activeTab as keyof typeof items];

  return (
    <div className="p-4 space-y-6">
      {/* Cabeçalho com botão de voltar */}
      <div className="flex items-center space-x-4">
        <button onClick={onBack} className="p-2 rounded-full bg-white shadow hover:shadow-md transition-shadow">
          <ArrowLeft className="w-5 h-5 text-[#4B4B4B]" />
        </button>
        <h1 className="text-2xl font-bold text-[#4B4B4B]">Loja</h1>
        <div className="flex items-center space-x-2">
          <div className="bg-[#F7E7A0] px-3 py-1 rounded-full">
            <span className="text-[#4B4B4B] font-semibold">⭐ 150 Nuts</span>
          </div>
        </div>
      </div>

      {/* Abas */}
      <div className="flex space-x-2 overflow-x-auto">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
              activeTab === tab.id
                ? 'bg-[#9CC8A4] text-white'
                : 'bg-[#F7F7F4] text-[#4B4B4B] hover:bg-[#CDEFDA]'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Grid de Itens */}
      <div className="grid grid-cols-2 gap-4">
        {currentItems.map(item => (
          <div
            key={item.id}
            className="bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow"
          >
            <div className="text-center mb-3">
              <div className="w-16 h-16 bg-[#F7F7F4] rounded-full mx-auto mb-2 flex items-center justify-center">
                {item.category === 'Chapéus' && '🎩'}
                {item.category === 'Roupas' && '👕'}
                {item.category === 'Calçados' && '👟'}
                {item.category === 'Temáticas' && '🦸'}
                {item.category === 'Jóias' && '💍'}
                {item.category === 'Óculos' && '🕶️'}
                {item.category === 'Médicos' && '🏥'}
                {item.category === 'Mobilidade' && '🛼'}
                {item.category === 'Entretenimento' && '🎤'}
                {item.category === 'Utilitários' && '🎒'}
                {item.category === 'Brinquedos' && '⚽'}
                {item.category === 'Exclusivas' && '👑'}
                {item.category === 'Temas' && '🎨'}
                {item.category === 'Coleções' && '📦'}
              </div>
              <h3 className="font-semibold text-[#4B4B4B] text-sm">{item.name}</h3>
              <p className="text-xs text-[#4B4B4B] opacity-75">{item.description}</p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-[#4B4B4B]">{item.category}</span>
                {item.premium && <Star className="w-4 h-4 text-[#FFBC8B]" />}
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => handlePurchase(item)}
                  className="flex-1 bg-[#9CC8A4] text-white py-2 px-3 rounded-full text-xs font-semibold hover:bg-[#7BAF82] transition-colors"
                >
                  ⭐ {item.priceNuts}
                </button>
                <button
                  onClick={() => handlePurchase(item)}
                  className="bg-[#CDEFDA] text-[#4B4B4B] py-2 px-3 rounded-full text-xs font-semibold hover:bg-[#9CC8A4] transition-colors"
                >
                  R$ {item.priceBRL}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Banner Premium */}
      {activeTab === 'premium' && (
        <div className="bg-gradient-to-r from-[#FFBC8B] to-[#F7E7A0] rounded-lg p-4 shadow">
          <div className="flex items-center space-x-3 mb-3">
            <Crown className="w-6 h-6 text-white" />
            <h2 className="text-lg font-bold text-white">Vantagens Premium</h2>
          </div>
          <ul className="text-white text-sm space-y-1">
            <li>• Itens exclusivos mensais</li>
            <li>• Temas especiais</li>
            <li>• Evolução acelerada do mascote</li>
            <li>• Suporte prioritário</li>
          </ul>
        </div>
      )}
    </div>
  );
}