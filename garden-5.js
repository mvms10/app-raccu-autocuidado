import express from 'express';
import { authenticate } from '../middleware/auth.js';
import Garden from '../models/Garden.js';

const router = express.Router();

// Buscar jardim do usuário
router.get('/', authenticate, async (req, res) => {
  try {
    const garden = await Garden.findOne({ user_id: req.userId });
    
    if (!garden) {
      return res.status(404).json({ error: 'Jardim não encontrado' });
    }
    
    res.json({ garden });
    
  } catch (error) {
    console.error('Garden fetch error:', error);
    res.status(500).json({ error: 'Erro ao buscar jardim' });
  }
});

// Plantar nova planta
router.post('/plant', authenticate, async (req, res) => {
  try {
    const { plant_id, name, type, position, rarity, premium } = req.body;
    
    if (!plant_id || !name || !position) {
      return res.status(400).json({ error: 'Dados incompletos' });
    }
    
    const garden = await Garden.findOne({ user_id: req.userId });
    
    await garden.plant({
      plant_id,
      name,
      type: type || 'flower',
      position,
      rarity: rarity || 'common',
      premium: premium || false
    });
    
    res.json({
      message: `${name} plantada com sucesso! 🌱`,
      garden
    });
    
  } catch (error) {
    if (error.message.includes('cheio')) {
      return res.status(400).json({ error: error.message });
    }
    
    console.error('Plant error:', error);
    res.status(500).json({ error: 'Erro ao plantar' });
  }
});

// Regar planta
router.post('/water/:plantId', authenticate, async (req, res) => {
  try {
    const garden = await Garden.findOne({ user_id: req.userId });
    
    await garden.waterPlant(req.params.plantId);
    
    const plant = garden.plants.id(req.params.plantId);
    
    let message = '💧 Planta regada!';
    if (plant.stage === 4) {
      message = '🌸 Planta cresceu completamente!';
    } else if (plant.stage > 0) {
      message = `🌿 Planta cresceu para estágio ${plant.stage + 1}!`;
    }
    
    res.json({
      message,
      plant,
      garden
    });
    
  } catch (error) {
    if (error.message === 'Planta não encontrada') {
      return res.status(404).json({ error: error.message });
    }
    
    console.error('Water plant error:', error);
    res.status(500).json({ error: 'Erro ao regar planta' });
  }
});

// Colher planta
router.post('/harvest/:plantId', authenticate, async (req, res) => {
  try {
    const garden = await Garden.findOne({ user_id: req.userId });
    
    await garden.harvest(req.params.plantId);
    
    res.json({
      message: '🌺 Planta colhida com sucesso!',
      garden
    });
    
  } catch (error) {
    if (error.message.includes('não está pronta')) {
      return res.status(400).json({ error: error.message });
    }
    
    console.error('Harvest error:', error);
    res.status(500).json({ error: 'Erro ao colher planta' });
  }
});

// Estatísticas do jardim
router.get('/stats', authenticate, async (req, res) => {
  try {
    const garden = await Garden.findOne({ user_id: req.userId });
    
    const stats = {
      garden_level: garden.garden_level,
      max_plants: garden.max_plants,
      current_plants: garden.plants.length,
      total_plants_grown: garden.stats.total_plants_grown,
      total_harvests: garden.stats.total_harvests,
      plants_by_stage: {
        seeds: garden.plants.filter(p => p.stage === 0).length,
        sprouts: garden.plants.filter(p => p.stage === 1).length,
        growing: garden.plants.filter(p => p.stage === 2).length,
        mature: garden.plants.filter(p => p.stage === 3).length,
        blooming: garden.plants.filter(p => p.stage === 4).length
      }
    };
    
    res.json({ stats });
    
  } catch (error) {
    console.error('Garden stats error:', error);
    res.status(500).json({ error: 'Erro ao buscar estatísticas' });
  }
});

export default router;
