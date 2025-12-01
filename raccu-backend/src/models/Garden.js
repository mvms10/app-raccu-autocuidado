import mongoose from 'mongoose';

const gardenSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  plants: [{
    plant_id: {
      type: String,
      required: true
    },
    name: {
      type: String,
      required: true
    },
    type: {
      type: String,
      enum: ['flower', 'tree', 'bush', 'special'],
      default: 'flower'
    },
    stage: {
      type: Number,
      default: 0, // 0: semente, 1: broto, 2: crescendo, 3: adulta, 4: florescendo
      min: 0,
      max: 4
    },
    position: {
      x: { type: Number, required: true },
      y: { type: Number, required: true }
    },
    watered_count: {
      type: Number,
      default: 0
    },
    last_watered: {
      type: Date
    },
    planted_at: {
      type: Date,
      default: Date.now
    },
    fully_grown_at: {
      type: Date
    },
    rarity: {
      type: String,
      enum: ['common', 'rare', 'epic', 'legendary'],
      default: 'common'
    },
    premium: {
      type: Boolean,
      default: false
    }
  }],
  garden_level: {
    type: Number,
    default: 1
  },
  max_plants: {
    type: Number,
    default: 6
  },
  decorations: [{
    decoration_id: String,
    position: {
      x: Number,
      y: Number
    }
  }],
  stats: {
    total_plants_grown: { type: Number, default: 0 },
    total_harvests: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

// Método para plantar
gardenSchema.methods.plant = function(plantData) {
  if (this.plants.length >= this.max_plants) {
    throw new Error('Jardim cheio! Remova plantas ou faça upgrade.');
  }
  
  this.plants.push({
    plant_id: plantData.plant_id,
    name: plantData.name,
    type: plantData.type || 'flower',
    position: plantData.position,
    stage: 0,
    rarity: plantData.rarity || 'common',
    premium: plantData.premium || false
  });
  
  return this.save();
};

// Método para regar planta
gardenSchema.methods.waterPlant = function(plantId) {
  const plant = this.plants.id(plantId);
  
  if (!plant) {
    throw new Error('Planta não encontrada');
  }
  
  plant.watered_count += 1;
  plant.last_watered = new Date();
  
  // Crescimento baseado em quantas vezes foi regada
  const waterNeeded = [1, 3, 6, 10]; // Água necessária para cada estágio
  
  for (let stage = 0; stage < waterNeeded.length; stage++) {
    if (plant.watered_count >= waterNeeded[stage] && plant.stage === stage) {
      plant.stage = stage + 1;
      
      if (plant.stage === 4) {
        plant.fully_grown_at = new Date();
        this.stats.total_plants_grown += 1;
      }
    }
  }
  
  return this.save();
};

// Método para colher planta
gardenSchema.methods.harvest = function(plantId) {
  const plant = this.plants.id(plantId);
  
  if (!plant) {
    throw new Error('Planta não encontrada');
  }
  
  if (plant.stage < 4) {
    throw new Error('Planta ainda não está pronta para colheita');
  }
  
  this.stats.total_harvests += 1;
  
  // Remove a planta
  this.plants.pull(plantId);
  
  return this.save();
};

export default mongoose.model('Garden', gardenSchema);
