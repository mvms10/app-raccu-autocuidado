import express from 'express';
import { authenticate } from '../middleware/auth.js';
import Mascot from '../models/Mascot.js';
import Item from '../models/Item.js';

const router = express.Router();

// Buscar dados do mascote
router.get('/', authenticate, async (req, res) => {
  try {
    const mascot = await Mascot.findOne({ user_id: req.userId })
      .populate('accessories.item_id')
      .populate('unlocked_items');
    
    if (!mascot) {
      return res.status(404).json({ error: 'Mascote não encontrado' });
    }
    
    res.json({ mascot });
    
  } catch (error) {
    console.error('Mascot fetch error:', error);
    res.status(500).json({ error: 'Erro ao buscar mascote' });
  }
});

// Atualizar nome do mascote
router.put('/name', authenticate, async (req, res) => {
  try {
    const { name } = req.body;
    
    if (!name || name.length < 2 || name.length > 20) {
      return res.status(400).json({ error: 'Nome deve ter entre 2 e 20 caracteres' });
    }
    
    const mascot = await Mascot.findOne({ user_id: req.userId });
    mascot.name = name;
    await mascot.save();
    
    res.json({ message: 'Nome atualizado', mascot });
    
  } catch (error) {
    console.error('Update name error:', error);
    res.status(500).json({ error: 'Erro ao atualizar nome' });
  }
});

// Equipar item
router.post('/equip', authenticate, async (req, res) => {
  try {
    const { sku } = req.body;
    
    const item = await Item.findOne({ sku });
    if (!item) {
      return res.status(404).json({ error: 'Item não encontrado' });
    }
    
    const mascot = await Mascot.findOne({ user_id: req.userId });
    
    // Verifica se item está desbloqueado
    if (!mascot.unlocked_items.includes(item._id)) {
      return res.status(403).json({ error: 'Item não desbloqueado' });
    }
    
    await mascot.equipItem(item._id, sku, item.category);
    
    res.json({ 
      message: 'Item equipado com sucesso',
      mascot 
    });
    
  } catch (error) {
    console.error('Equip item error:', error);
    res.status(500).json({ error: 'Erro ao equipar item' });
  }
});

// Desequipar item
router.post('/unequip', authenticate, async (req, res) => {
  try {
    const { sku } = req.body;
    
    const mascot = await Mascot.findOne({ user_id: req.userId });
    await mascot.unequipItem(sku);
    
    res.json({ 
      message: 'Item desequipado com sucesso',
      mascot 
    });
    
  } catch (error) {
    console.error('Unequip item error:', error);
    res.status(500).json({ error: 'Erro ao desequipar item' });
  }
});

// Listar itens desbloqueados
router.get('/unlocked', authenticate, async (req, res) => {
  try {
    const mascot = await Mascot.findOne({ user_id: req.userId })
      .populate('unlocked_items');
    
    res.json({ 
      unlocked_items: mascot.unlocked_items,
      total: mascot.unlocked_items.length
    });
    
  } catch (error) {
    console.error('Unlocked items error:', error);
    res.status(500).json({ error: 'Erro ao buscar itens desbloqueados' });
  }
});

// Adicionar XP (usado internamente por outras rotas)
router.post('/add-xp', authenticate, async (req, res) => {
  try {
    const { amount } = req.body;
    
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Quantidade de XP inválida' });
    }
    
    const mascot = await Mascot.findOne({ user_id: req.userId });
    await mascot.addXP(amount);
    
    res.json({ 
      message: `+${amount} XP`,
      mascot,
      leveled_up: mascot.level > req.body.previous_level
    });
    
  } catch (error) {
    console.error('Add XP error:', error);
    res.status(500).json({ error: 'Erro ao adicionar XP' });
  }
});

export default router;
