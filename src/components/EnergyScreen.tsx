"use client";

import { useState } from 'react';
import { Zap, Battery, Coffee, Sun, Target } from 'lucide-react';

export default function EnergyScreen() {
  const [energyLevel, setEnergyLevel] = useState(65);
  const [dailyProgress, setDailyProgress] = useState(70);

  const energyActions = [
    { id: 'meditate', icon: Sun, label: 'Meditar 10min', boost: 15, color: '#9CC8A4' },
    { id: 'walk', icon: Zap, label: 'Caminhada curta', boost: 20, color: '#CDEFDA' },
    { id: 'coffee', icon: Coffee, label: 'Café saudável', boost: 10, color: '#F7E7A0' },
    { id: 'stretch', icon: Target, label: 'Alongamento', boost: 12, color: '#FFBC8B' },
  ];

  const handleEnergyBoost = (boost: number) => {
    setEnergyLevel(prev => Math.min(100, prev + boost));
  };

  return (
    <div className="p-4 space-y-6">
      {/* Título */}
      <h1 className="text-2xl font-bold text-[#4B4B4B]">Nível de Energia</h1>

      {/* Status de Energia */}
      <div className="bg-white rounded-lg p-6 shadow">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Battery className="w-8 h-8 text-[#9CC8A4]" />
            <span className="text-lg font-semibold text-[#4B4B4B]">Energia Atual</span>
          </div>
          <span className="text-2xl font-bold text-[#9CC8A4]">{energyLevel}%</span>
        </div>
        <div className="w-full bg-[#F2F2F2] rounded-full h-4">
          <div
            className="bg-[#9CC8A4] h-4 rounded-full transition-all duration-500"
            style={{ width: `${energyLevel}%` }}
          ></div>
        </div>
      </div>

      {/* Ações Rápidas para Recuperar Energia */}
      <div className="bg-white rounded-lg p-4 shadow">
        <h2 className="text-lg font-bold text-[#4B4B4B] mb-4">Ações para Recarregar</h2>
        <div className="grid grid-cols-2 gap-3">
          {energyActions.map(action => (
            <button
              key={action.id}
              onClick={() => handleEnergyBoost(action.boost)}
              className="p-4 rounded-lg shadow hover:shadow-md transition-shadow"
              style={{ backgroundColor: action.color }}
            >
              <action.icon className="w-6 h-6 mx-auto mb-2 text-white" />
              <span className="text-white font-semibold text-sm">{action.label}</span>
              <span className="text-white text-xs">+{action.boost}%</span>
            </button>
          ))}
        </div>
      </div>

      {/* Bloco de Motivação */}
      <div className="bg-gradient-to-r from-[#CDEFDA] to-[#9CC8A4] rounded-lg p-6 shadow">
        <div className="flex items-center space-x-3 mb-3">
          <Sun className="w-8 h-8 text-white" />
          <h2 className="text-xl font-bold text-white">Motivação do Dia</h2>
        </div>
        <p className="text-white text-lg italic">
          "Cada pequeno passo conta. Continue avançando, você é mais forte do que imagina!"
        </p>
      </div>

      {/* Barra de Progresso do Dia */}
      <div className="bg-white rounded-lg p-4 shadow">
        <h2 className="text-lg font-bold text-[#4B4B4B] mb-4">Progresso Diário</h2>
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-[#4B4B4B]">
            <span>Atividades concluídas</span>
            <span>{Math.round(dailyProgress / 10)}/10</span>
          </div>
          <div className="w-full bg-[#F2F2F2] rounded-full h-3">
            <div
              className="bg-[#FFBC8B] h-3 rounded-full transition-all duration-500"
              style={{ width: `${dailyProgress}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}