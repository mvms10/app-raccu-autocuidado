"use client";

import { useState } from 'react';
import { Target, TrendingUp, Award, Play, CheckCircle } from 'lucide-react';

export default function GoalsScreen() {
  const [goals, setGoals] = useState([
    {
      id: 1,
      title: 'Ler 12 livros este ano',
      subtitle: 'Desenvolver conhecimento e imaginação',
      progress: 75,
      current: 9,
      target: 12,
      status: 'active',
      color: '#9CC8A4'
    },
    {
      id: 2,
      title: 'Correr 500km',
      subtitle: 'Melhorar saúde cardiovascular',
      progress: 40,
      current: 200,
      target: 500,
      status: 'active',
      color: '#FFBC8B'
    },
    {
      id: 3,
      title: 'Aprender espanhol',
      subtitle: 'Expandir horizontes culturais',
      progress: 60,
      current: 60,
      target: 100,
      status: 'active',
      color: '#CDEFDA'
    },
    {
      id: 4,
      title: 'Meditar diariamente',
      subtitle: '100 dias de paz interior',
      progress: 85,
      current: 85,
      target: 100,
      status: 'active',
      color: '#F7E7A0'
    }
  ]);

  const handleStartGoal = (goalId: number) => {
    // Lógica para iniciar meta
    console.log('Iniciando meta:', goalId);
  };

  const handleCompleteGoal = (goalId: number) => {
    setGoals(prev => prev.map(goal => 
      goal.id === goalId 
        ? { ...goal, status: 'completed', progress: 100 } 
        : goal
    ));
  };

  return (
    <div className="p-4 space-y-6">
      {/* Cabeçalho */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-[#4B4B4B]">Minhas Metas</h1>
        <button className="bg-[#9CC8A4] text-white px-4 py-2 rounded-full shadow hover:shadow-md transition-shadow">
          <Target className="w-5 h-5 inline mr-2" />
          Nova Meta
        </button>
      </div>

      {/* Resumo */}
      <div className="bg-white rounded-lg p-4 shadow">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-[#9CC8A4]">{goals.filter(g => g.status === 'active').length}</div>
            <div className="text-sm text-[#4B4B4B]">Ativas</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#FFBC8B]">{goals.filter(g => g.status === 'completed').length}</div>
            <div className="text-sm text-[#4B4B4B]">Concluídas</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#CDEFDA]">{Math.round(goals.reduce((sum, g) => sum + g.progress, 0) / goals.length)}%</div>
            <div className="text-sm text-[#4B4B4B]">Média</div>
          </div>
        </div>
      </div>

      {/* Cartões de Metas */}
      <div className="space-y-4">
        {goals.map(goal => (
          <div
            key={goal.id}
            className="bg-white rounded-lg p-4 shadow hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-[#4B4B4B] mb-1">{goal.title}</h3>
                <p className="text-sm text-[#4B4B4B] opacity-75">{goal.subtitle}</p>
              </div>
              {goal.status === 'completed' && (
                <CheckCircle className="w-6 h-6 text-[#9CC8A4]" />
              )}
            </div>

            <div className="mb-3">
              <div className="flex justify-between text-sm text-[#4B4B4B] mb-1">
                <span>Progresso</span>
                <span>{goal.current}/{goal.target} ({goal.progress}%)</span>
              </div>
              <div className="w-full bg-[#F2F2F2] rounded-full h-3">
                <div
                  className="h-3 rounded-full transition-all duration-500"
                  style={{ width: `${goal.progress}%`, backgroundColor: goal.color }}
                ></div>
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => handleStartGoal(goal.id)}
                className="flex-1 bg-[#CDEFDA] text-[#4B4B4B] py-2 px-4 rounded-full font-semibold hover:bg-[#9CC8A4] transition-colors flex items-center justify-center"
              >
                <Play className="w-4 h-4 mr-2" />
                Iniciar
              </button>
              {goal.progress >= 95 && goal.status !== 'completed' && (
                <button
                  onClick={() => handleCompleteGoal(goal.id)}
                  className="bg-[#9CC8A4] text-white py-2 px-4 rounded-full font-semibold hover:bg-[#7BAF82] transition-colors"
                >
                  <Award className="w-4 h-4 inline mr-2" />
                  Concluir
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Desafios Semanais */}
      <div className="bg-gradient-to-r from-[#FFBC8B] to-[#F7E7A0] rounded-lg p-4 shadow">
        <div className="flex items-center space-x-3 mb-3">
          <TrendingUp className="w-6 h-6 text-white" />
          <h2 className="text-lg font-bold text-white">Desafios da Semana</h2>
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-white">7 dias de exercícios</span>
            <span className="bg-white bg-opacity-20 text-white px-2 py-1 rounded text-sm">3/7</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white">Ler 50 páginas</span>
            <span className="bg-white bg-opacity-20 text-white px-2 py-1 rounded text-sm">35/50</span>
          </div>
        </div>
      </div>
    </div>
  );
}