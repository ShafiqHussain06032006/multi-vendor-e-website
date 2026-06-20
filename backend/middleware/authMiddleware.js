import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

/**
 * Protect routes — verifies JWT from cookie or Authorization header
 */
export const protect = async (req, res, next) => {
  let token;

  // Check cookie first, then Authorization header
  if (req.cookies?.token) {
    token = req.cookies.token;
  } else if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    res.status(401);
    return next(new Error('Not authorized, no token'));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');

    if (!req.user) {
      res.status(401);
      return next(new Error('User not found'));
    }

    next();
  } catch (error) {
    next(error);
  }
};

/**
 * Restrict to admin role
 */
export const adminOnly = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    res.status(403);
    return next(new Error('Access denied — admin only'));
  }
  next();
};

/**
 * Restrict to seller role
 */
export const sellerOnly = (req, res, next) => {
  if (req.user?.role !== 'seller' && req.user?.role !== 'admin') {
    res.status(403);
    return next(new Error('Access denied — seller only'));
  }
  next();
};
