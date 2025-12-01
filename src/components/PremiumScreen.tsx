"use client";

import { useState } from 'react';
import { Crown, Check, Star, CreditCard, Smartphone, QrCode, FileText, Wallet, ArrowLeft } from 'lucide-react';

export default function PremiumScreen({ onBack }) {
  const [selectedPlan, setSelectedPlan] = useState('essential');
  const [currentView, setCurrentView] = useState('plans');

  const plans = [
    {
      id: 'essential',
      name: 'Essential',
      price: 'R$ 9,99',
      period: '/mês',
      popular: false,
      savings: '',
      description: 'Plano básico com funcionalidades essenciais.',
      benefits: ['Acesso básico', 'Suporte limitado', 'Itens padrão']
    },
    {
      id: 'plus',
      name: 'Plus',
      price: 'R$ 19,99',
      period: '/mês',
      popular: true,
      savings: 'Mais benefícios',
      description: 'Plano intermediário com mais recursos.',
      benefits: ['Acesso avançado', 'Suporte prioritário', 'Itens premium']
    },
    {
      id: 'elite',
      name: 'Elite',
      price: 'R$ 29,99',
      period: '/mês',
      popular: false,
      savings: '',
      description: 'Plano completo com todos os recursos.',
      benefits: ['Acesso ilimitado', 'Suporte VIP', 'Todos os itens']
    }
  ];

  const benefits = [
    'Itens exclusivos mensais',
    'Temas especiais para o jardim',
    'Evolução acelerada do mascote',
    'Acesso antecipado a coleções',
    'Remoção de limites diários',
    'Análise avançada de humor',
    'Suporte prioritário',
    'Backup automático'
  ];

  const paymentMethods = [
    { id: 'card', icon: CreditCard, label: 'Cartão', color: '#9CC8A4' },
    { id: 'apple', icon: Smartphone, label: 'Apple Pay', color: '#000' },
    { id: 'google', icon: Smartphone, label: 'Google Pay', color: '#4285F4' },
    { id: 'pix', icon: QrCode, label: 'PIX', color: '#32BCAD' },
    { id: 'boleto', icon: FileText, label: 'Boleto', color: '#FF6B6B' },
    { id: 'paypal', icon: Wallet, label: 'PayPal', color: '#0070BA' },
  ];

  const handlePurchase = (planId: string, methodId: string) => {
    console.log(`Comprando plano ${planId} com ${methodId}`);
    // Integrar com gateway de pagamento
  };

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId);
    setCurrentView(planId);
  };

  const renderPlanScreen = (plan) => (
    <div className="p-4 space-y-6">
      {/* Cabeçalho com botão de voltar */}
      <div className="flex items-center space-x-4">
        <button onClick={() => setCurrentView('plans')} className="p-2 rounded-full bg-white shadow hover:shadow-md transition-shadow">
          <ArrowLeft className="w-5 h-5 text-[#4B4B4B]" />
        </button>
        <h1 className="text-2xl font-bold text-[#4B4B4B]">{plan.name}</h1>
      </div>

      {/* Descrição do plano */}
      <div className="bg-white rounded-lg p-4 shadow">
        <p className="text-[#4B4B4B]">{plan.description}</p>
        <div className="mt-4">
          <span className="text-2xl font-bold text-[#9CC8A4]">{plan.price}</span>
          <span className="text-[#4B4B4B] opacity-75">{plan.period}</span>
        </div>
      </div>

      {/* Benefícios específicos */}
      <div className="bg-white rounded-lg p-4 shadow">
        <h2 className="text-lg font-bold text-[#4B4B4B] mb-4">Benefícios do {plan.name}</h2>
        <div className="space-y-3">
          {plan.benefits.map((benefit, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-[#9CC8A4] rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-[#4B4B4B]">{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Métodos de Pagamento */}
      <div className="bg-white rounded-lg p-4 shadow">
        <h2 className="text-lg font-bold text-[#4B4B4B] mb-4">Escolha como pagar</h2>
        <div className="grid grid-cols-2 gap-3">
          {paymentMethods.map(method => (
            <button
              key={method.id}
              onClick={() => handlePurchase(plan.id, method.id)}
              className="flex items-center space-x-3 p-3 rounded-lg border border-[#F2F2F2] hover:border-[#9CC8A4] transition-colors"
            >
              <method.icon className="w-5 h-5" style={{ color: method.color }} />
              <span className="text-[#4B4B4B] font-semibold">{method.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* CTA Final */}
      <div className="bg-gradient-to-r from-[#9CC8A4] to-[#CDEFDA] rounded-lg p-6 text-center shadow">
        <Star className="w-8 h-8 text-white mx-auto mb-2" />
        <h3 className="text-xl font-bold text-white mb-2">Assinar {plan.name} Agora!</h3>
        <p className="text-white opacity-90 mb-4">
          Desbloqueie todos os benefícios do plano {plan.name}.
        </p>
        <button
          onClick={() => handlePurchase(plan.id, 'card')}
          className="bg-white text-[#9CC8A4] px-8 py-3 rounded-full font-bold hover:bg-[#F7F7F4] transition-colors"
        >
          Assinar - {plan.price}
        </button>
      </div>
    </div>
  );

  if (currentView !== 'plans') {
    const plan = plans.find(p => p.id === currentView);
    return renderPlanScreen(plan);
  }

  return (
    <div className="p-4 space-y-6">
      {/* Cabeçalho com botão de voltar */}
      <div className="flex items-center space-x-4">
        <button onClick={onBack} className="p-2 rounded-full bg-white shadow hover:shadow-md transition-shadow">
          <ArrowLeft className="w-5 h-5 text-[#4B4B4B]" />
        </button>
        <div className="flex-1 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-[#FFBC8B] to-[#F7E7A0] rounded-full mb-4">
            <Crown className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-[#4B4B4B] mb-2">RaccoonCare Premium</h1>
          <p className="text-[#4B4B4B] opacity-75">Desbloqueie todo o potencial do seu bem-estar</p>
        </div>
      </div>

      {/* Planos */}
      <div className="space-y-4">
        {plans.map(plan => (
          <div
            key={plan.id}
            onClick={() => handlePlanSelect(plan.id)}
            className={`relative bg-white rounded-lg p-4 shadow cursor-pointer transition-all ${
              selectedPlan === plan.id ? 'ring-2 ring-[#9CC8A4] shadow-lg' : 'hover:shadow-md'
            }`}
          >
            {plan.popular && (
              <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-[#9CC8A4] text-white px-3 py-1 rounded-full text-xs font-semibold">
                Mais Popular
              </div>
            )}
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold text-[#4B4B4B]">{plan.name}</h3>
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold text-[#9CC8A4]">{plan.price}</span>
                  <span className="text-[#4B4B4B] opacity-75">{plan.period}</span>
                </div>
                {plan.savings && (
                  <span className="text-sm text-[#FF6B6B] font-semibold">{plan.savings}</span>
                )}
              </div>
              <div className={`w-6 h-6 rounded-full border-2 ${
                selectedPlan === plan.id ? 'bg-[#9CC8A4] border-[#9CC8A4]' : 'border-[#F2F2F2]'
              }`}>
                {selectedPlan === plan.id && <Check className="w-4 h-4 text-white m-0.5" />}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Benefícios */}
      <div className="bg-white rounded-lg p-4 shadow">
        <h2 className="text-lg font-bold text-[#4B4B4B] mb-4">O que você ganha</h2>
        <div className="space-y-3">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-center space-x-3">
              <div className="w-5 h-5 bg-[#9CC8A4] rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
              <span className="text-[#4B4B4B]">{benefit}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Comparação */}
      <div className="bg-gradient-to-r from-[#F7F7F4] to-[#CDEFDA] rounded-lg p-4">
        <h2 className="text-lg font-bold text-[#4B4B4B] mb-4 text-center">Grátis vs Premium</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-sm font-semibold text-[#4B4B4B] mb-2">GRÁTIS</div>
            <ul className="text-xs text-[#4B4B4B] space-y-1">
              <li>• 5 tarefas diárias</li>
              <li>• 2 plantas no jardim</li>
              <li>• Itens básicos</li>
              <li>• Anúncios</li>
            </ul>
          </div>
          <div className="text-center">
            <div className="text-sm font-semibold text-[#9CC8A4] mb-2">PREMIUM</div>
            <ul className="text-xs text-[#4B4B4B] space-y-1">
              <li>• Tarefas ilimitadas</li>
              <li>• Jardim expansível</li>
              <li>• Todos os itens</li>
              <li>• Sem anúncios</li>
            </ul>
          </div>
        </div>
      </div>

      {/* CTA Final */}
      <div className="bg-gradient-to-r from-[#9CC8A4] to-[#CDEFDA] rounded-lg p-6 text-center shadow">
        <Star className="w-8 h-8 text-white mx-auto mb-2" />
        <h3 className="text-xl font-bold text-white mb-2">Comece sua jornada premium hoje!</h3>
        <p className="text-white opacity-90 mb-4">
          Transforme seu dia a dia com ferramentas exclusivas e sem limites.
        </p>
        <button
          onClick={() => handlePlanSelect(selectedPlan)}
          className="bg-white text-[#9CC8A4] px-8 py-3 rounded-full font-bold hover:bg-[#F7F7F4] transition-colors"
        >
          Ver Plano - {plans.find(p => p.id === selectedPlan)?.price}
        </button>
      </div>
    </div>
  );
}