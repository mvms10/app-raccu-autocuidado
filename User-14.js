import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  name: {
    type: String,
    default: 'Usuário'
  },
  nuts_balance: {
    type: Number,
    default: 100 // Nuts iniciais
  },
  premium_until: {
    type: Date,
    default: null
  },
  subscription_id: {
    type: String,
    default: null
  },
  subscription_platform: {
    type: String,
    enum: ['apple', 'google', 'stripe', 'mercadopago', null],
    default: null
  },
  created_at: {
    type: Date,
    default: Date.now
  },
  last_login: {
    type: Date,
    default: Date.now
  },
  streak_days: {
    type: Number,
    default: 0
  },
  total_xp: {
    type: Number,
    default: 0
  },
  settings: {
    notifications: { type: Boolean, default: true },
    theme: { type: String, default: 'light' },
    language: { type: String, default: 'pt-BR' }
  }
}, {
  timestamps: true
});

// Hash password antes de salvar
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Método para comparar senha
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

// Método para verificar se é premium
userSchema.methods.isPremium = function() {
  if (!this.premium_until) return false;
  return new Date() < new Date(this.premium_until);
};

// Método para adicionar Nuts
userSchema.methods.addNuts = function(amount) {
  this.nuts_balance += amount;
  return this.save();
};

// Método para remover Nuts
userSchema.methods.removeNuts = function(amount) {
  if (this.nuts_balance < amount) {
    throw new Error('Saldo insuficiente de Nuts');
  }
  this.nuts_balance -= amount;
  return this.save();
};

export default mongoose.model('User', userSchema);
