"use client";

import { useState } from 'react';
import { Sprout, Droplets, Sun, Award, ArrowLeft } from 'lucide-react';

export default function VibeBoardScreen({ onBack }) {
  const [plants, setPlants] = useState([
    { id: 1, name: 'Girassol', stage: 3, maxStage: 5, waterLevel: 80, sunLevel: 90, reward: 'Energia +10' },
    { id: 2, name: 'Orquídea', stage: 2, maxStage: 4, waterLevel: 60, sunLevel: 70, reward: 'XP +15' },
    { id: 3, name: 'Suculenta', stage: 4, maxStage: 4, waterLevel: 100, sunLevel: 85, reward: 'Moedas +5' },
    { id: 4, name: 'Lavanda', stage: 1, maxStage: 3, waterLevel: 40, sunLevel: 50, reward: 'Humor +5' },
  ]);

  const decorations = [
    { id: 1, name: 'Fonte', unlocked: true, position: { x: 20, y: 30 } },
    { id: 2, name: 'Banco', unlocked: false, position: { x: 70, y: 60 } },
    { id: 3, name: 'Lanterna', unlocked: true, position: { x: 50, y: 80 } },
  ];

  const handleWaterPlant = (plantId: number) => {
    setPlants(prev => prev.map(plant => 
      plant.id === plantId 
        ? { ...plant, waterLevel: Math.min(100, plant.waterLevel + 20) } 
        : plant
    ));
  };

  const handleSunPlant = (plantId: number) => {
    setPlants(prev => prev.map(plant => 
      plant.id === plantId 
        ? { ...plant, sunLevel: Math.min(100, plant.sunLevel + 15) } 
        : plant
    ));
  };

  const getPlantEmoji = (stage: number) => {
    const emojis = ['🌱', '🌿', '🌾', '🌺', '🌳'];
    return emojis[stage - 1] || '🌱';
  };

  return (
    <div className="p-4 space-y-6">
      {/* Cabeçalho com botão de voltar */}
      <div className="flex items-center space-x-4">
        <button onClick={onBack} className="p-2 rounded-full bg-white shadow hover:shadow-md transition-shadow">
          <ArrowLeft className="w-5 h-5 text-[#4B4B4B]" />
        </button>
        <h1 className="text-2xl font-bold text-[#4B4B4B]">Vibe Board</h1>
        <div className="flex space-x-2">
          <button className="bg-[#9CC8A4] text-white px-4 py-2 rounded-full shadow hover:shadow-md transition-shadow">
            <Sprout className="w-5 h-5 inline mr-2" />
            Plantar
          </button>
          <button className="bg-[#FFBC8B] text-white px-4 py-2 rounded-full shadow hover:shadow-md transition-shadow">
            <Award className="w-5 h-5 inline mr-2" />
            Decorações
          </button>
        </div>
      </div>

      {/* Jardim - Layout de Ilhas */}
      <div className="bg-gradient-to-b from-[#CDEFDA] to-[#9CC8A4] rounded-lg p-4 shadow min-h-[400px] relative overflow-hidden">
        {/* Grama base */}
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-green-200 rounded-lg"></div>
        </div>

        {/* Plantas */}
        {plants.map((plant, index) => (
          <div
            key={plant.id}
            className="absolute bg-white bg-opacity-90 rounded-lg p-3 shadow hover:shadow-md transition-shadow cursor-pointer"
            style={{
              left: `${20 + index * 20}%`,
              top: `${30 + (index % 2) * 30}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            <div className="text-center">
              <div className="text-4xl mb-2">{getPlantEmoji(plant.stage)}</div>
              <h3 className="font-semibold text-[#4B4B4B] text-sm">{plant.name}</h3>
              <div className="text-xs text-[#4B4B4B] mb-2">
                Estágio {plant.stage}/{plant.maxStage}
              </div>
              
              {/* Barras de progresso */}
              <div className="space-y-1 mb-2">
                <div className="flex items-center space-x-1">
                  <Droplets className="w-3 h-3 text-blue-500" />
                  <div className="flex-1 bg-[#F2F2F2] rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full transition-all"
                      style={{ width: `${plant.waterLevel}%` }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  <Sun className="w-3 h-3 text-yellow-500" />
                  <div className="flex-1 bg-[#F2F2F2] rounded-full h-2">
                    <div
                      className="bg-yellow-500 h-2 rounded-full transition-all"
                      style={{ width: `${plant.sunLevel}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              {/* Botões de ação */}
              <div className="flex space-x-1">
                <button
                  onClick={() => handleWaterPlant(plant.id)}
                  className="bg-blue-500 text-white p-1 rounded hover:bg-blue-600 transition-colors"
                >
                  <Droplets className="w-3 h-3" />
                </button>
                <button
                  onClick={() => handleSunPlant(plant.id)}
                  className="bg-yellow-500 text-white p-1 rounded hover:bg-yellow-600 transition-colors"
                >
                  <Sun className="w-3 h-3" />
                </button>
              </div>

              {/* Recompensa */}
              <div className="text-xs text-[#9CC8A4] mt-1 font-semibold">
                {plant.reward}
              </div>
            </div>
          </div>
        ))}

        {/* Decorações */}
        {decorations.filter(d => d.unlocked).map(decoration => (
          <div
            key={decoration.id}
            className="absolute text-2xl"
            style={{
              left: `${decoration.position.x}%`,
              top: `${decoration.position.y}%`,
              transform: 'translate(-50%, -50%)'
            }}
          >
            {decoration.name === 'Fonte' && '⛲'}
            {decoration.name === 'Banco' && '🪑'}
            {decoration.name === 'Lanterna' && '🏮'}
          </div>
        ))}

        {/* Área vazia para expansão */}
        <div className="absolute bottom-4 right-4 bg-white bg-opacity-50 rounded-lg p-2">
          <span className="text-[#4B4B4B] text-sm">Espaço para crescer 🌱</span>
        </div>
      </div>

      {/* Estatísticas do Jardim */}
      <div className="bg-white rounded-lg p-4 shadow">
        <h2 className="text-lg font-bold text-[#4B4B4B] mb-4">Estatísticas do Jardim</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-[#9CC8A4]">{plants.length}</div>
            <div className="text-sm text-[#4B4B4B]">Plantas</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#FFBC8B]">{plants.filter(p => p.stage === p.maxStage).length}</div>
            <div className="text-sm text-[#4B4B4B]">Maduras</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#CDEFDA]">{decorations.filter(d => d.unlocked).length}</div>
            <div className="text-sm text-[#4B4B4B]">Decorações</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-[#F7E7A0]">{plants.reduce((sum, p) => sum + p.stage, 0)}</div>
            <div className="text-sm text-[#4B4B4B]">Estágios Totais</div>
          </div>
        </div>
      </div>
    </div>
  );
}