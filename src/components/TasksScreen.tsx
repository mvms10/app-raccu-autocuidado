"use client";

import { useState } from 'react';
import { CheckCircle2, Circle, Plus, Calendar, Target, Heart, ArrowLeft } from 'lucide-react';

export default function TasksScreen({ onBack }) {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Beber 2L de água', completed: false, category: 'Saúde', xp: 10 },
    { id: 2, title: 'Meditar por 10 minutos', completed: true, category: 'Bem-estar', xp: 15 },
    { id: 3, title: 'Ler 20 páginas', completed: false, category: 'Aprendizado', xp: 20 },
    { id: 4, title: 'Fazer alongamento', completed: false, category: 'Saúde', xp: 12 },
    { id: 5, title: 'Escrever diário', completed: true, category: 'Reflexão', xp: 18 },
  ]);

  const categories = ['Todas', 'Saúde', 'Bem-estar', 'Aprendizado', 'Reflexão'];
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  const filteredTasks = selectedCategory === 'Todas' 
    ? tasks 
    : tasks.filter(task => task.category === selectedCategory);

  const handleTaskToggle = (taskId: number) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed } 
        : task
    ));
  };

  const completedTasks = tasks.filter(task => task.completed).length;
  const totalXP = tasks.filter(task => task.completed).reduce((sum, task) => sum + task.xp, 0);

  return (
    <div className="p-4 space-y-6">
      {/* Cabeçalho com botão de voltar */}
      <div className="flex items-center space-x-4">
        <button onClick={onBack} className="p-2 rounded-full bg-white shadow hover:shadow-md transition-shadow">
          <ArrowLeft className="w-5 h-5 text-[#4B4B4B]" />
        </button>
        <h1 className="text-2xl font-bold text-[#4B4B4B]">Minhas Tarefas</h1>
        <button className="bg-[#9CC8A4] text-white p-3 rounded-full shadow hover:shadow-md transition-shadow">
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Resumo */}
      <div className="bg-white rounded-lg p-4 shadow">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-[#9CC8A4]">{completedTasks}</div>
            <div className="text-sm text-[#4B4B4B]">Concluídas</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#FFBC8B]">{totalXP}</div>
            <div className="text-sm text-[#4B4B4B]">XP Ganho</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#CDEFDA]">{tasks.length - completedTasks}</div>
            <div className="text-sm text-[#4B4B4B]">Pendentes</div>
          </div>
        </div>
      </div>

      {/* Filtros por Categoria */}
      <div className="flex space-x-2 overflow-x-auto">
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === category
                ? 'bg-[#9CC8A4] text-white'
                : 'bg-[#F7F7F4] text-[#4B4B4B] hover:bg-[#CDEFDA]'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Lista de Tarefas */}
      <div className="space-y-3">
        {filteredTasks.map(task => (
          <div
            key={task.id}
            className={`bg-white rounded-lg p-4 shadow transition-all duration-300 ${
              task.completed ? 'opacity-75' : 'hover:shadow-md'
            }`}
          >
            <div className="flex items-center space-x-3">
              <button
                onClick={() => handleTaskToggle(task.id)}
                className="transition-transform hover:scale-110"
              >
                {task.completed ? (
                  <CheckCircle2 className="w-6 h-6 text-[#9CC8A4]" />
                ) : (
                  <Circle className="w-6 h-6 text-[#F2F2F2]" />
                )}
              </button>
              <div className="flex-1">
                <h3 className={`font-semibold ${task.completed ? 'line-through text-[#4B4B4B]' : 'text-[#4B4B4B]'}`}>
                  {task.title}
                </h3>
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-xs bg-[#F7F7F4] px-2 py-1 rounded text-[#4B4B4B]">
                    {task.category}
                  </span>
                  <span className="text-xs text-[#9CC8A4] font-semibold">+{task.xp} XP</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Missões Diárias */}
      <div className="bg-gradient-to-r from-[#CDEFDA] to-[#9CC8A4] rounded-lg p-4 shadow">
        <div className="flex items-center space-x-3 mb-3">
          <Calendar className="w-6 h-6 text-white" />
          <h2 className="text-lg font-bold text-white">Missões do Dia</h2>
        </div>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Target className="w-4 h-4 text-white" />
            <span className="text-white text-sm">Completar 5 tarefas (+50 XP bônus)</span>
          </div>
          <div className="flex items-center space-x-2">
            <Heart className="w-4 h-4 text-white" />
            <span className="text-white text-sm">Manter sequência de 7 dias (+100 XP)</span>
          </div>
        </div>
      </div>
    </div>
  );
}