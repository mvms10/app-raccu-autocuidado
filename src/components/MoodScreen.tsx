"use client";

import { useState } from 'react';
import { Smile, Frown, Meh, Heart, TrendingUp, ArrowLeft } from 'lucide-react';

export default function MoodScreen({ onBack }) {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [moodHistory, setMoodHistory] = useState([
    { date: 'Hoje', mood: 'happy', note: 'Dia produtivo!' },
    { date: 'Ontem', mood: 'neutral', note: 'Normal' },
    { date: 'Anteontem', mood: 'sad', note: 'Cansado' },
  ]);

  const moods = [
    { id: 'happy', icon: Smile, label: 'Feliz', color: '#9CC8A4' },
    { id: 'neutral', icon: Meh, label: 'Neutro', color: '#F7E7A0' },
    { id: 'sad', icon: Frown, label: 'Triste', color: '#FFBC8B' },
    { id: 'loved', icon: Heart, label: 'Amado', color: '#CDEFDA' },
  ];

  const handleMoodSelect = (moodId: string) => {
    setSelectedMood(moodId);
    // Aqui poderia salvar no backend
  };

  return (
    <div className="p-4 space-y-6">
      {/* Cabeçalho com botão de voltar */}
      <div className="flex items-center space-x-4">
        <button onClick={onBack} className="p-2 rounded-full bg-white shadow hover:shadow-md transition-shadow">
          <ArrowLeft className="w-5 h-5 text-[#4B4B4B]" />
        </button>
        <h1 className="text-2xl font-bold text-[#4B4B4B]">Como você está se sentindo?</h1>
      </div>

      {/* Cartões de Humor */}
      <div className="grid grid-cols-2 gap-4">
        {moods.map(mood => (
          <button
            key={mood.id}
            onClick={() => handleMoodSelect(mood.id)}
            className={`p-6 rounded-2xl shadow-lg transition-all ${
              selectedMood === mood.id ? 'scale-105 shadow-xl' : 'hover:scale-102'
            }`}
            style={{ backgroundColor: mood.color }}
          >
            <mood.icon className="w-12 h-12 mx-auto mb-2 text-white" />
            <span className="text-white font-semibold">{mood.label}</span>
          </button>
        ))}
      </div>

      {/* Histórico Emocional */}
      <div className="bg-white rounded-lg p-4 shadow">
        <h2 className="text-lg font-bold text-[#4B4B4B] mb-4">Histórico Emocional</h2>
        <div className="space-y-3">
          {moodHistory.map((entry, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-[#F7F7F4] rounded-lg">
              <div>
                <span className="font-semibold text-[#4B4B4B]">{entry.date}</span>
                <p className="text-sm text-[#4B4B4B]">{entry.note}</p>
              </div>
              <div className="text-2xl">
                {entry.mood === 'happy' && '😊'}
                {entry.mood === 'neutral' && '😐'}
                {entry.mood === 'sad' && '😢'}
                {entry.mood === 'loved' && '❤️'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recomendações Diárias */}
      <div className="bg-white rounded-lg p-4 shadow">
        <h2 className="text-lg font-bold text-[#4B4B4B] mb-4">Recomendações para Hoje</h2>
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-5 h-5 text-[#9CC8A4]" />
            <span className="text-[#4B4B4B]">Pratique respiração profunda por 5 minutos</span>
          </div>
          <div className="flex items-center space-x-3">
            <Heart className="w-5 h-5 text-[#FFBC8B]" />
            <span className="text-[#4B4B4B]">Anote 3 coisas pelas quais você é grato</span>
          </div>
        </div>
      </div>

      {/* Gráfico Simples */}
      <div className="bg-white rounded-lg p-4 shadow">
        <h2 className="text-lg font-bold text-[#4B4B4B] mb-4">Tendência Semanal</h2>
        <div className="flex items-end justify-between h-32">
          {[60, 80, 40, 90, 70, 85, 75].map((height, index) => (
            <div key={index} className="flex flex-col items-center">
              <div
                className="w-8 bg-[#CDEFDA] rounded-t"
                style={{ height: `${height}%` }}
              ></div>
              <span className="text-xs text-[#4B4B4B] mt-2">{['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'][index]}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}