import mongoose from 'mongoose';

const habitSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: {
    type: String
  },
  icon: {
    type: String,
    default: '✓'
  },
  color: {
    type: String,
    default: '#A5C8FF'
  },
  frequency: {
    type: String,
    enum: ['daily', 'weekly', 'custom'],
    default: 'daily'
  },
  target_days: {
    type: [Number], // 0-6 (domingo a sábado)
    default: [0, 1, 2, 3, 4, 5, 6]
  },
  xp_reward: {
    type: Number,
    default: 15
  },
  streak: {
    type: Number,
    default: 0
  },
  best_streak: {
    type: Number,
    default: 0
  },
  total_completions: {
    type: Number,
    default: 0
  },
  completions: [{
    date: { type: Date, required: true },
    completed_at: { type: Date, default: Date.now }
  }],
  active: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

habitSchema.index({ user_id: 1, active: 1 });

// Método para marcar como completo
habitSchema.methods.complete = function(date = new Date()) {
  const today = new Date(date);
  today.setHours(0, 0, 0, 0);
  
  // Verifica se já foi completado hoje
  const alreadyCompleted = this.completions.some(c => {
    const compDate = new Date(c.date);
    compDate.setHours(0, 0, 0, 0);
    return compDate.getTime() === today.getTime();
  });
  
  if (alreadyCompleted) {
    throw new Error('Hábito já completado hoje');
  }
  
  // Adiciona completion
  this.completions.push({ date: today });
  this.total_completions += 1;
  
  // Atualiza streak
  this.updateStreak();
  
  return this.save();
};

// Método para atualizar streak
habitSchema.methods.updateStreak = function() {
  if (this.completions.length === 0) {
    this.streak = 0;
    return;
  }
  
  // Ordena por data decrescente
  const sorted = this.completions.sort((a, b) => b.date - a.date);
  
  let currentStreak = 1;
  let lastDate = new Date(sorted[0].date);
  lastDate.setHours(0, 0, 0, 0);
  
  for (let i = 1; i < sorted.length; i++) {
    const currentDate = new Date(sorted[i].date);
    currentDate.setHours(0, 0, 0, 0);
    
    const diffDays = Math.floor((lastDate - currentDate) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      currentStreak++;
      lastDate = currentDate;
    } else {
      break;
    }
  }
  
  this.streak = currentStreak;
  if (currentStreak > this.best_streak) {
    this.best_streak = currentStreak;
  }
};

export default mongoose.model('Habit', habitSchema);
