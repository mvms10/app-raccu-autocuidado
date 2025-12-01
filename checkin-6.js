import express from 'express';
import { authenticate } from '../middleware/auth.js';
import Checkin from '../models/Checkin.js';
import Mascot from '../models/Mascot.js';

const router = express.Router();

// Fazer check-in
router.post('/', authenticate, async (req, res) => {
  try {
    const { mood, note, activities } = req.body;
    
    if (!mood) {
      return res.status(400).json({ error: 'Humor é obrigatório' });
    }
    
    // Mapeia mood para score
    const moodScores = {
      'very_happy': 5,
      'happy': 4,
      'neutral': 3,
      'sad': 2,
      'very_sad': 1
    };
    
    // Verifica se já fez check-in hoje
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const existingCheckin = await Checkin.findOne({
      user_id: req.userId,
      date: { $gte: today }
    });
    
    if (existingCheckin) {
      return res.status(400).json({ 
        error: 'Você já fez check-in hoje',
        checkin: existingCheckin
      });
    }
    
    // Cria check-in
    const checkin = new Checkin({
      user_id: req.userId,
      mood,
      mood_score: moodScores[mood],
      note: note || '',
      activities: activities || [],
      xp_earned: 10
    });
    
    await checkin.save();
    
    // Adiciona XP ao mascote
    const mascot = await Mascot.findOne({ user_id: req.userId });
    const previousLevel = mascot.level;
    await mascot.addXP(10);
    mascot.stats.total_checkins += 1;
    await mascot.save();
    
    res.status(201).json({
      message: 'Check-in realizado com sucesso!',
      checkin,
      xp_earned: 10,
      leveled_up: mascot.level > previousLevel,
      new_level: mascot.level
    });
    
  } catch (error) {
    console.error('Checkin error:', error);
    res.status(500).json({ error: 'Erro ao fazer check-in' });
  }
});

// Histórico de check-ins
router.get('/history', authenticate, async (req, res) => {
  try {
    const { limit = 30, offset = 0 } = req.query;
    
    const checkins = await Checkin.find({ user_id: req.userId })
      .sort({ date: -1 })
      .limit(parseInt(limit))
      .skip(parseInt(offset));
    
    const total = await Checkin.countDocuments({ user_id: req.userId });
    
    res.json({ 
      checkins,
      total,
      limit: parseInt(limit),
      offset: parseInt(offset)
    });
    
  } catch (error) {
    console.error('Checkin history error:', error);
    res.status(500).json({ error: 'Erro ao buscar histórico' });
  }
});

// Estatísticas de humor
router.get('/stats', authenticate, async (req, res) => {
  try {
    const { days = 30 } = req.query;
    
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));
    
    const checkins = await Checkin.find({
      user_id: req.userId,
      date: { $gte: startDate }
    });
    
    // Calcula estatísticas
    const moodCounts = {
      'very_happy': 0,
      'happy': 0,
      'neutral': 0,
      'sad': 0,
      'very_sad': 0
    };
    
    let totalScore = 0;
    
    checkins.forEach(checkin => {
      moodCounts[checkin.mood]++;
      totalScore += checkin.mood_score;
    });
    
    const averageScore = checkins.length > 0 
      ? (totalScore / checkins.length).toFixed(2)
      : 0;
    
    res.json({
      period_days: parseInt(days),
      total_checkins: checkins.length,
      mood_distribution: moodCounts,
      average_mood_score: parseFloat(averageScore),
      streak: await calculateStreak(req.userId)
    });
    
  } catch (error) {
    console.error('Checkin stats error:', error);
    res.status(500).json({ error: 'Erro ao buscar estatísticas' });
  }
});

// Função auxiliar para calcular streak
async function calculateStreak(userId) {
  const checkins = await Checkin.find({ user_id: userId })
    .sort({ date: -1 })
    .limit(365);
  
  if (checkins.length === 0) return 0;
  
  let streak = 1;
  let currentDate = new Date(checkins[0].date);
  currentDate.setHours(0, 0, 0, 0);
  
  for (let i = 1; i < checkins.length; i++) {
    const checkinDate = new Date(checkins[i].date);
    checkinDate.setHours(0, 0, 0, 0);
    
    const diffDays = Math.floor((currentDate - checkinDate) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) {
      streak++;
      currentDate = checkinDate;
    } else {
      break;
    }
  }
  
  return streak;
}

export default router;
