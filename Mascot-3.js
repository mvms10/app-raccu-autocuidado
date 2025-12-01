import mongoose from 'mongoose';

const mascotSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  name: {
    type: String,
    default: 'Raccu'
  },
  level: {
    type: Number,
    default: 1
  },
  xp: {
    type: Number,
    default: 0
  },
  xp_to_next_level: {
    type: Number,
    default: 100
  },
  mood: {
    type: String,
    enum: ['happy', 'neutral', 'sad', 'excited', 'tired'],
    default: 'happy'
  },
  accessories: [{
    item_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Item' },
    sku: String,
    category: String,
    equipped: { type: Boolean, default: true }
  }],
  unlocked_items: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Item'
  }],
  stats: {
    total_checkins: { type: Number, default: 0 },
    total_habits_completed: { type: Number, default: 0 },
    total_plants_grown: { type: Number, default: 0 },
    days_active: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

// Método para adicionar XP
mascotSchema.methods.addXP = function(amount) {
  this.xp += amount;
  
  // Level up
  while (this.xp >= this.xp_to_next_level) {
    this.xp -= this.xp_to_next_level;
    this.level += 1;
    this.xp_to_next_level = Math.floor(this.xp_to_next_level * 1.5); // Progressão exponencial
  }
  
  return this.save();
};

// Método para equipar item
mascotSchema.methods.equipItem = function(itemId, sku, category) {
  // Remove item da mesma categoria se existir
  this.accessories = this.accessories.filter(acc => acc.category !== category);
  
  // Adiciona novo item
  this.accessories.push({
    item_id: itemId,
    sku: sku,
    category: category,
    equipped: true
  });
  
  return this.save();
};

// Método para desequipar item
mascotSchema.methods.unequipItem = function(sku) {
  this.accessories = this.accessories.filter(acc => acc.sku !== sku);
  return this.save();
};

// Método para desbloquear item
mascotSchema.methods.unlockItem = function(itemId) {
  if (!this.unlocked_items.includes(itemId)) {
    this.unlocked_items.push(itemId);
  }
  return this.save();
};

export default mongoose.model('Mascot', mascotSchema);
