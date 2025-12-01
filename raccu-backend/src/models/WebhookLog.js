import mongoose from 'mongoose';

const webhookLogSchema = new mongoose.Schema({
  provider: {
    type: String,
    enum: ['stripe', 'mercadopago', 'apple', 'google'],
    required: true
  },
  event_type: {
    type: String,
    required: true
  },
  event_id: {
    type: String,
    required: true,
    unique: true
  },
  payload: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  processed: {
    type: Boolean,
    default: false
  },
  processed_at: {
    type: Date
  },
  error: {
    type: String
  },
  order_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order'
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

webhookLogSchema.index({ event_id: 1 });
webhookLogSchema.index({ provider: 1, processed: 1 });

export default mongoose.model('WebhookLog', webhookLogSchema);
