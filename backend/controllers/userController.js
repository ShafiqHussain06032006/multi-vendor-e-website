import crypto from 'crypto';
import User from '../models/userModel.js';
import { generateToken, sendTokenCookie } from '../utils/jwtToken.js';
import { sendEmail, verificationEmailTemplate } from '../utils/sendEmail.js';

// ─── REGISTER ──────────────────────────────────────────────────────────────
export const registerUser = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      res.status(400);
      return next(new Error('Please provide name, email and password'));
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      res.status(400);
      return next(new Error('Email already registered'));
    }

    // Generate email verification token
    const verificationToken = crypto.randomBytes(32).toString('hex');
    const verificationTokenExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24h

    // Handle avatar upload
    let avatar = { url: '', public_id: '' };
    if (req.file) {
      avatar.url = `/uploads/avatars/${req.file.filename}`;
      avatar.public_id = req.file.filename;
    }

    const user = await User.create({
      name,
      email,
      password,
      avatar,
      verificationToken,
      verificationTokenExpiry,
    });

    // Send verification email
    const verifyUrl = `${process.env.CLIENT_URL}/verify-email/${verificationToken}`;
    try {
      await sendEmail({
        to: user.email,
        subject: 'Verify your NexMart account',
        html: verificationEmailTemplate(user.name, verifyUrl),
      });
    } catch (emailError) {
      // Don't fail registration if email sending fails — just log it
      console.error('[Email] Failed to send verification email:', emailError.message);
    }

    res.status(201).json({
      success: true,
      message: 'Registration successful! Please check your email to verify your account.',
      userId: user._id,
    });
  } catch (error) {
    next(error);
  }
};

// ─── VERIFY EMAIL ──────────────────────────────────────────────────────────
export const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.params;

    const user = await User.findOne({
      verificationToken: token,
      verificationTokenExpiry: { $gt: new Date() },
    });

    if (!user) {
      res.status(400);
      return next(new Error('Invalid or expired verification link'));
    }

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpiry = undefined;
    await user.save({ validateBeforeSave: false });

    res.json({ success: true, message: 'Email verified successfully! You can now login.' });
  } catch (error) {
    next(error);
  }
};

// ─── LOGIN ─────────────────────────────────────────────────────────────────
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      return next(new Error('Please provide email and password'));
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      res.status(401);
      return next(new Error('Invalid email or password'));
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      res.status(401);
      return next(new Error('Invalid email or password'));
    }

    if (!user.isVerified) {
      res.status(403);
      return next(new Error('Please verify your email before logging in'));
    }

    const token = generateToken(user._id);
    sendTokenCookie(res, token);

    res.json({
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        role: user.role,
        phoneNumber: user.phoneNumber,
        addresses: user.addresses,
        isVerified: user.isVerified,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ─── LOGOUT ────────────────────────────────────────────────────────────────
export const logoutUser = (req, res) => {
  res.cookie('token', '', { httpOnly: true, expires: new Date(0) });
  res.json({ success: true, message: 'Logged out successfully' });
};

// ─── GET PROFILE ───────────────────────────────────────────────────────────
export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      return next(new Error('User not found'));
    }
    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

// ─── UPDATE PROFILE ────────────────────────────────────────────────────────
export const updateProfile = async (req, res, next) => {
  try {
    const { name, email, phoneNumber } = req.body;

    const updateData = { name, email, phoneNumber };

    if (req.file) {
      updateData.avatar = {
        url: `/uploads/avatars/${req.file.filename}`,
        public_id: req.file.filename,
      };
    }

    const user = await User.findByIdAndUpdate(req.user._id, updateData, {
      new: true,
      runValidators: true,
    });

    res.json({ success: true, user });
  } catch (error) {
    next(error);
  }
};

// ─── UPDATE PASSWORD ───────────────────────────────────────────────────────
export const updatePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user._id).select('+password');
    const isMatch = await user.matchPassword(currentPassword);

    if (!isMatch) {
      res.status(401);
      return next(new Error('Current password is incorrect'));
    }

    user.password = newPassword;
    await user.save();

    res.json({ success: true, message: 'Password updated successfully' });
  } catch (error) {
    next(error);
  }
};

// ─── ADD ADDRESS ───────────────────────────────────────────────────────────
export const addAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    // If this is set as default, unset all others
    if (req.body.isDefault) {
      user.addresses.forEach((addr) => (addr.isDefault = false));
    }

    user.addresses.push(req.body);
    await user.save();

    res.status(201).json({ success: true, addresses: user.addresses });
  } catch (error) {
    next(error);
  }
};

// ─── DELETE ADDRESS ────────────────────────────────────────────────────────
export const deleteAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    user.addresses = user.addresses.filter(
      (addr) => addr._id.toString() !== req.params.addressId
    );
    await user.save();
    res.json({ success: true, addresses: user.addresses });
  } catch (error) {
    next(error);
  }
};
