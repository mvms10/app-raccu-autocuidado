import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
  sku: {
    type: String,
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: [
      'clothing_casual',
      'clothing_sport',
      'clothing_themed',
      'accessories_head',
      'accessories_face',
      'accessories_body',
      'accessories_medical',
      'handheld_items',
      'vehicles',
      'instruments',
      'garden_plants',
      'special_collection',
      'seasonal'
    ]
  },
  subcategory: {
    type: String
  },
  price_brl: {
    type: Number,
    default: 0
  },
  price_nuts: {
    type: Number,
    required: true
  },
  premium_only: {
    type: Boolean,
    default: false
  },
  limited_edition: {
    type: Boolean,
    default: false
  },
  available_from: {
    type: Date,
    default: Date.now
  },
  available_until: {
    type: Date,
    default: null
  },
  rarity: {
    type: String,
    enum: ['common', 'rare', 'epic', 'legendary'],
    default: 'common'
  },
  unlock_level: {
    type: Number,
    default: 1
  },
  file_reference: {
    type: String // URL ou path para o asset visual
  },
  tags: [String],
  stats: {
    purchases: { type: Number, default: 0 },
    views: { type: Number, default: 0 }
  }
}, {
  timestamps: true
});

// Index para busca eficiente
itemSchema.index({ category: 1, premium_only: 1, available_from: 1 });
itemSchema.index({ sku: 1 });
itemSchema.index({ tags: 1 });

export default mongoose.model('Item', itemSchema);
