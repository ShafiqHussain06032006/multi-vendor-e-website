import jwt from 'jsonwebtoken';

/**
 * Generate a signed JWT token
 * @param {string} id - User or Shop MongoDB _id
 * @param {string} [expiresIn] - Optional override (e.g. '1d')
 */
export const generateToken = (id, expiresIn) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: expiresIn || process.env.JWT_EXPIRES || '7d',
  });
};

/**
 * Attach token to an HTTP-only cookie on the response
 */
export const sendTokenCookie = (res, token) => {
  const isProduction = process.env.NODE_ENV === 'production';
  res.cookie('token', token, {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'strict' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in ms
  });
};
