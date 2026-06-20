import express from 'express';
import {
  registerUser,
  verifyEmail,
  loginUser,
  logoutUser,
  getMe,
  updateProfile,
  updatePassword,
  addAddress,
  deleteAddress,
} from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';
import { uploadAvatar } from '../middleware/multerMiddleware.js';

const router = express.Router();

// Public routes
router.post('/register', uploadAvatar, registerUser);
router.get('/verify/:token', verifyEmail);
router.post('/login', loginUser);
router.post('/logout', logoutUser);

// Protected routes (require JWT)
router.get('/me', protect, getMe);
router.put('/update-profile', protect, uploadAvatar, updateProfile);
router.put('/update-password', protect, updatePassword);
router.post('/address', protect, addAddress);
router.delete('/address/:addressId', protect, deleteAddress);

export default router;
