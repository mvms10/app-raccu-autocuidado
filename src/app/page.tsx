"use client";

import { useState } from 'react';
import { Home, CheckCircle2, Store, Sprout, User, Settings } from 'lucide-react';
import Mascot from '../components/Mascot';
import TasksScreen from '../components/TasksScreen';
import StoreScreen from '../components/StoreScreen';
import VibeBoardScreen from '../components/VibeBoardScreen';
import MoodScreen from '../components/MoodScreen';
import PremiumScreen from '../components/PremiumScreen';

export default function HomePage() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [mascotAnimation, setMascotAnimation] = useState('');
  const [mascot, setMascot] = useState({ accessories: [] });
  const [mascotXP, setMascotXP] = useState(60); // Estado dinâmico para XP

  const navItems = [
    { id: 'home', icon: Home, label: 'Início', color: '#4CAF50' }, // Cores ajustadas para melhor contraste
    { id: 'tasks', icon: CheckCircle2, label: 'Tarefas', color: '#2196F3' },
    { id: 'store', icon: Store, label: 'Loja', color: '#FF9800' },
    { id: 'vibeBoard', icon: Sprout, label: 'Vibe Board', color: '#9C27B0' },
    { id: 'profile', icon: User, label: 'Perfil', color: '#607D8B' },
    { id: 'settings', icon: Settings, label: 'Configurações', color: '#795548' },
  ];

  // Função genérica para animações do mascote com reset automático e aumento de XP
  const triggerAnimation = (animation) => {
    setMascotAnimation(animation);
    setMascotXP(prev => Math.min(prev + 10, 100)); // Aumenta XP ao interagir
    setTimeout(() => setMascotAnimation(''), 1000);
  };

  const handleMascotClick = () => {
    triggerAnimation('happy');
  };

  // Renderização condicional baseada na tela atual
  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return (
          <div className="min-h-screen bg-gradient-to-b from-[#A5C8FF] to-[#F4C7D9] p-4 pb-20">
            {/* Barra Superior */}
            <div className="flex justify-between items-center mb-4 bg-white rounded-lg p-4 shadow">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
                <span className="text-lg font-bold text-gray-900">RaccoonCare</span>
              </div>
              <div className="flex space-x-4">
                <div className="text-yellow-600 font-semibold">⭐ 100</div>
                <div className="text-blue-600 font-semibold">💎 50</div>
                <div className="text-green-600 font-semibold">🔔</div>
                <div className="text-purple-600 font-semibold">😊 80%</div>
              </div>
            </div>

            {/* Área Central */}
            <div className="flex flex-col items-center mb-8">
              <Mascot animation={mascotAnimation} onClick={handleMascotClick} accessories={mascot.accessories} />

              {/* Barra de XP Dinâmica */}
              <div className="mt-4 bg-white rounded-lg p-4 shadow w-full max-w-md">
                <div className="text-center">
                  <div className="text-sm text-gray-900 font-medium">XP do Mascote</div>
                  <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                    <div
                      className="bg-green-500 h-3 rounded-full transition-all duration-500"
                      style={{ width: `${mascotXP}%` }}
                    ></div>
                  </div>
                  <div className="text-xs text-gray-700 mt-1">{mascotXP}/100 XP</div>
                </div>
              </div>

              {/* Botões Interagir e Carinho com animações suaves */}
              <div className="flex space-x-4 mt-4">
                <button
                  className="bg-green-500 text-white px-6 py-3 rounded-full font-bold hover:bg-green-600 transition-all duration-300 transform hover:scale-105 active:scale-95"
                  onClick={() => triggerAnimation('happy')}
                >
                  Interagir
                </button>
                <button
                  className="bg-orange-500 text-white px-6 py-3 rounded-full font-bold hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 active:scale-95"
                  onClick={() => triggerAnimation('love')}
                >
                  Carinho
                </button>
              </div>
            </div>

            {/* Seções Adicionais */}
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 shadow">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Progressão Diária</h3>
                <div className="text-sm text-gray-700">Tarefas concluídas: 3/5</div>
                <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                  <div className="bg-blue-500 h-3 rounded-full transition-all duration-500" style={{ width: '60%' }}></div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 shadow">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Ações Rápidas</h3>
                <div className="flex space-x-2 flex-wrap">
                  <button className="bg-green-500 text-white px-4 py-2 rounded-full text-sm hover:bg-green-600 transition-all duration-300">Nova Tarefa</button>
                  <button className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm hover:bg-orange-600 transition-all duration-300">Ver Loja</button>
                  <button className="bg-purple-500 text-white px-4 py-2 rounded-full text-sm hover:bg-purple-600 transition-all duration-300">Personalizar</button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'tasks':
        return <TasksScreen onBack={() => setCurrentScreen('home')} />;
      case 'store':
        return <StoreScreen onBack={() => setCurrentScreen('home')} />;
      case 'vibeBoard':
        return <VibeBoardScreen onBack={() => setCurrentScreen('home')} />;
      case 'profile':
        return <MoodScreen onBack={() => setCurrentScreen('home')} />;
      case 'settings':
        return <PremiumScreen onBack={() => setCurrentScreen('home')} />;
      default:
        return <div className="min-h-screen bg-gradient-to-b from-[#A5C8FF] to-[#F4C7D9] p-4 pb-20 flex items-center justify-center text-gray-900">Tela não encontrada</div>;
    }
  };

  return (
    <>
      {renderScreen()}

      {/* Barra de Navegação Inferior */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 shadow-lg">
        <div className="flex justify-around">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentScreen(item.id)}
              className={`flex flex-col items-center p-2 rounded-lg transition-all duration-300 ${
                currentScreen === item.id ? 'bg-green-500 text-white shadow-md' : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-xs mt-1 font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}