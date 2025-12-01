import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  order_number: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    enum: ['nuts_pack', 'item_purchase', 'subscription', 'iap'],
    required: true
  },
  items: [{
    item_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Item' },
    sku: String,
    name: String,
    quantity: { type: Number, default: 1 },
    price_paid: Number
  }],
  nuts_amount: {
    type: Number,
    default: 0
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'BRL'
  },
  payment_method: {
    type: String,
    enum: ['boleto', 'pix', 'credit_card', 'iap_apple', 'iap_google', 'stripe', 'mercadopago'],
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'paid', 'failed', 'expired', 'refunded'],
    default: 'pending'
  },
  external_id: {
    type: String // ID do gateway de pagamento
  },
  receipt_data: {
    type: String // Para IAP
  },
  receipt_validated: {
    type: Boolean,
    default: false
  },
  boleto_data: {
    barcode: String,
    pdf_url: String,
    due_date: Date
  },
  pix_data: {
    qr_code: String,
    qr_code_text: String,
    expires_at: Date
  },
  subscription_data: {
    plan: String, // 'monthly' ou 'annual'
    start_date: Date,
    end_date: Date,
    auto_renew: { type: Boolean, default: true }
  },
  fulfilled: {
    type: Boolean,
    default: false
  },
  fulfilled_at: {
    type: Date
  },
  metadata: {
    type: mongoose.Schema.Types.Mixed
  }
}, {
  timestamps: true
});

// Index para busca eficiente
orderSchema.index({ user_id: 1, status: 1 });
orderSchema.index({ order_number: 1 });
orderSchema.index({ external_id: 1 });
orderSchema.index({ receipt_data: 1 });

// Método para marcar como pago
orderSchema.methods.markAsPaid = function() {
  this.status = 'paid';
  return this.save();
};

// Método para marcar como cumprido
orderSchema.methods.fulfill = function() {
  this.fulfilled = true;
  this.fulfilled_at = new Date();
  return this.save();
};

export default mongoose.model('Order', orderSchema);
