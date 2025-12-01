import mongoose from 'mongoose';

const checkinSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  mood: {
    type: String,
    enum: ['very_happy', 'happy', 'neutral', 'sad', 'very_sad'],
    required: true
  },
  mood_score: {
    type: Number,
    min: 1,
    max: 5
  },
  note: {
    type: String,
    maxlength: 500
  },
  activities: [{
    type: String
  }],
  xp_earned: {
    type: Number,
    default: 10
  },
  date: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

checkinSchema.index({ user_id: 1, date: -1 });

export default mongoose.model('Checkin', checkinSchema);
