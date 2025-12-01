import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const authenticate = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'Token não fornecido' });
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || 'raccu_secret_key_change_in_production'
    );

    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ error: 'Usuário não encontrado' });
    }

    req.user = user;
    req.userId = user._id;
    next();

  } catch (error) {
    res.status(401).json({ error: 'Token inválido' });
  }
};

export const requirePremium = (req, res, next) => {
  if (!req.user.isPremium()) {
    return res.status(403).json({ 
      error: 'Recurso exclusivo para usuários Premium',
      upgrade_required: true
    });
  }
  next();
};
