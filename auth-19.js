import express from 'express';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import User from '../models/User.js';
import Mascot from '../models/Mascot.js';
import Garden from '../models/Garden.js';

const router = express.Router();

// Validações
const registerValidation = [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 }),
  body('name').optional().trim()
];

const loginValidation = [
  body('email').isEmail().normalizeEmail(),
  body('password').exists()
];

// Registro
router.post('/register', registerValidation, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password, name } = req.body;

    // Verifica se usuário já existe
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'Email já cadastrado' });
    }

    // Cria usuário
    const user = new User({
      email,
      password,
      name: name || 'Usuário'
    });

    await user.save();

    // Cria mascote inicial
    const mascot = new Mascot({
      user_id: user._id,
      name: 'Raccu'
    });
    await mascot.save();

    // Cria jardim inicial
    const garden = new Garden({
      user_id: user._id
    });
    await garden.save();

    // Gera token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || 'raccu_secret_key_change_in_production',
      { expiresIn: '30d' }
    );

    res.status(201).json({
      message: 'Usuário criado com sucesso',
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        nuts_balance: user.nuts_balance,
        is_premium: user.isPremium()
      }
    });

  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ error: 'Erro ao criar usuário' });
  }
});

// Login
router.post('/login', loginValidation, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    // Busca usuário
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    // Verifica senha
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Credenciais inválidas' });
    }

    // Atualiza último login
    user.last_login = new Date();
    await user.save();

    // Gera token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET || 'raccu_secret_key_change_in_production',
      { expiresIn: '30d' }
    );

    res.json({
      message: 'Login realizado com sucesso',
      token,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        nuts_balance: user.nuts_balance,
        is_premium: user.isPremium(),
        premium_until: user.premium_until,
        streak_days: user.streak_days
      }
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Erro ao fazer login' });
  }
});

// Verificar token
router.get('/verify', async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'Token não fornecido' });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'raccu_secret_key_change_in_production'
    );

    const user = await User.findById(decoded.userId).select('-password');
    
    if (!user) {
      return res.status(401).json({ error: 'Usuário não encontrado' });
    }

    res.json({
      valid: true,
      user: {
        id: user._id,
        email: user.email,
        name: user.name,
        nuts_balance: user.nuts_balance,
        is_premium: user.isPremium(),
        premium_until: user.premium_until
      }
    });

  } catch (error) {
    res.status(401).json({ error: 'Token inválido' });
  }
});

export default router;
