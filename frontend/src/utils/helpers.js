/**
 * Format a price number to currency string
 * @param {number} amount
 * @param {string} [currency='PKR']
 */
export const formatPrice = (amount, currency = 'PKR') => {
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Calculate discounted price
 */
export const discountedPrice = (price, discountPercent) => {
  return Math.round(price - (price * discountPercent) / 100);
};

/**
 * Truncate text to a given character count
 */
export const truncate = (text, maxLength = 80) => {
  if (!text) return '';
  return text.length > maxLength ? text.slice(0, maxLength) + '…' : text;
};

/**
 * Get image URL — handles both local uploads and external URLs
 */
export const getImageUrl = (url) => {
  if (!url) return '/placeholder.png';
  if (url.startsWith('http')) return url;
  return `${import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000'}${url}`;
};

/**
 * Calculate time remaining for countdown
 */
export const getTimeRemaining = (endDate) => {
  const total = Date.parse(endDate) - Date.parse(new Date());
  if (total <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  const seconds = Math.floor((total / 1000) % 60);
  const minutes = Math.floor((total / 1000 / 60) % 60);
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const days = Math.floor(total / (1000 * 60 * 60 * 24));
  return { days, hours, minutes, seconds, expired: false };
};

/**
 * Get average rating from reviews array
 */
export const getAverageRating = (reviews = []) => {
  if (!reviews.length) return 0;
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return (sum / reviews.length).toFixed(1);
};

/**
 * Debounce utility for search inputs
 */
export const debounce = (fn, delay = 300) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
};
