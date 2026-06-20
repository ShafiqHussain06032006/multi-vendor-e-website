import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  AiOutlineSearch, AiOutlineShoppingCart, AiOutlineHeart,
  AiOutlineUser, AiOutlineMenu, AiOutlineClose, AiOutlineBell,
  AiOutlineDown, AiOutlineLogout, AiOutlineDashboard, AiOutlineShop,
} from 'react-icons/ai';
import { motion, AnimatePresence } from 'framer-motion';
import { logout } from '../../redux/slices/authSlice';
import { toggleCart } from '../../redux/slices/cartSlice';
import { selectCartCount } from '../../redux/slices/cartSlice';
import { searchProducts, clearSearchResults } from '../../redux/slices/productSlice';
import { getImageUrl, debounce } from '../../utils/helpers';

const CATEGORIES = [
  { label: 'Computers', icon: '💻', href: '/products?category=Computers' },
  { label: 'Mobiles', icon: '📱', href: '/products?category=Mobiles' },
  { label: 'Cosmetics', icon: '💄', href: '/products?category=Cosmetics' },
  { label: 'Gaming', icon: '🎮', href: '/products?category=Gaming' },
  { label: 'Fashion', icon: '👗', href: '/products?category=Fashion' },
  { label: 'Others', icon: '📦', href: '/products?category=Others' },
];

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { user, isAuthenticated } = useSelector((s) => s.auth);
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector((s) => s.wishlist.items.length);
  const { searchResults, searchLoading } = useSelector((s) => s.products);

  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const searchRef = useRef(null);
  const userMenuRef = useRef(null);

  // Shadow on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
    setUserMenuOpen(false);
  }, [location]);

  // Close dropdowns on outside click
  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowSearch(false);
        dispatch(clearSearchResults());
      }
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [dispatch]);

  const debouncedSearch = debounce((q) => {
    if (q.trim().length >= 2) dispatch(searchProducts(q));
    else dispatch(clearSearchResults());
  }, 350);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
    setShowSearch(true);
    debouncedSearch(e.target.value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setShowSearch(false);
      dispatch(clearSearchResults());
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/');
    setUserMenuOpen(false);
  };

  return (
    <header className={`sticky top-0 z-40 bg-dark transition-shadow duration-300 ${scrolled ? 'shadow-xl' : ''}`}>
      {/* Top bar */}
      <div className="container-custom">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-1">
            <span className="text-2xl font-black text-secondary tracking-tight">Nex</span>
            <span className="text-2xl font-black text-success tracking-tight">Mart</span>
          </Link>

          {/* Search Bar — hidden on mobile, full on desktop */}
          <div ref={searchRef} className="hidden md:flex flex-1 max-w-xl relative">
            <form onSubmit={handleSearchSubmit} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearchChange}
                  onFocus={() => setShowSearch(true)}
                  placeholder="Search products, brands, categories..."
                  className="w-full pl-4 pr-12 py-2.5 bg-white/10 text-white placeholder:text-white/50 rounded-xl border border-white/10 focus:outline-none focus:border-secondary/50 focus:bg-white/15 transition-all duration-200 text-sm"
                  id="navbar-search"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-secondary transition-colors"
                  aria-label="Search"
                >
                  <AiOutlineSearch size={18} />
                </button>
              </div>
            </form>

            {/* Search Dropdown */}
            <AnimatePresence>
              {showSearch && searchResults.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-card-hover border border-border overflow-hidden z-50"
                >
                  {searchResults.slice(0, 6).map((product) => (
                    <Link
                      key={product._id}
                      to={`/product/${product._id}`}
                      onClick={() => { setShowSearch(false); dispatch(clearSearchResults()); setSearchQuery(''); }}
                      className="flex items-center gap-3 px-4 py-3 hover:bg-primary/5 transition-colors"
                    >
                      <img
                        src={getImageUrl(product.images?.[0])}
                        alt={product.name}
                        className="w-10 h-10 object-cover rounded-lg"
                      />
                      <div>
                        <p className="text-sm font-medium text-textPrimary">{product.name}</p>
                        <p className="text-xs text-textSecondary">PKR {product.discountPrice?.toLocaleString()}</p>
                      </div>
                    </Link>
                  ))}
                  <Link
                    to={`/products?search=${encodeURIComponent(searchQuery)}`}
                    onClick={() => { setShowSearch(false); dispatch(clearSearchResults()); }}
                    className="block px-4 py-3 text-center text-sm font-semibold text-primary hover:bg-primary/5 border-t border-border transition-colors"
                  >
                    See all results for "{searchQuery}"
                  </Link>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Wishlist */}
            <Link to="/wishlist" className="relative p-2 text-white/80 hover:text-secondary transition-colors rounded-xl hover:bg-white/10">
              <AiOutlineHeart size={22} />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-secondary text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <button
              id="cart-toggle-btn"
              onClick={() => dispatch(toggleCart())}
              className="relative p-2 text-white/80 hover:text-secondary transition-colors rounded-xl hover:bg-white/10"
              aria-label="Open cart"
            >
              <AiOutlineShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-secondary text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </button>

            {/* User menu */}
            {isAuthenticated ? (
              <div ref={userMenuRef} className="relative">
                <button
                  id="user-menu-btn"
                  onClick={() => setUserMenuOpen((o) => !o)}
                  className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-white/10 transition-colors"
                >
                  {user?.avatar?.url ? (
                    <img
                      src={getImageUrl(user.avatar.url)}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-secondary/50"
                    />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                      <span className="text-secondary font-bold text-sm">{user?.name?.[0]?.toUpperCase()}</span>
                    </div>
                  )}
                  <AiOutlineDown size={12} className="text-white/60 hidden sm:block" />
                </button>

                <AnimatePresence>
                  {userMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: -8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -8 }}
                      className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-card-hover border border-border overflow-hidden"
                    >
                      <div className="p-4 border-b border-border">
                        <p className="font-semibold text-textPrimary truncate">{user?.name}</p>
                        <p className="text-xs text-textSecondary truncate">{user?.email}</p>
                      </div>
                      <div className="py-1">
                        <Link to="/dashboard/profile" className="flex items-center gap-3 px-4 py-2.5 text-sm text-textPrimary hover:bg-primary/5 hover:text-primary transition-colors">
                          <AiOutlineDashboard size={16} /> Dashboard
                        </Link>
                        {user?.role === 'seller' && (
                          <Link to="/seller/dashboard" className="flex items-center gap-3 px-4 py-2.5 text-sm text-textPrimary hover:bg-primary/5 hover:text-primary transition-colors">
                            <AiOutlineShop size={16} /> Seller Dashboard
                          </Link>
                        )}
                        <button
                          onClick={handleLogout}
                          id="logout-btn"
                          className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-red-500 hover:bg-red-50 transition-colors"
                        >
                          <AiOutlineLogout size={16} /> Logout
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link to="/login" className="text-white/80 hover:text-white text-sm font-medium px-3 py-2 rounded-xl hover:bg-white/10 transition-colors">
                  Login
                </Link>
                <Link to="/register" className="btn-secondary btn-sm text-sm">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 text-white/80 hover:text-white rounded-xl hover:bg-white/10 transition-colors"
              onClick={() => setMobileOpen((o) => !o)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <AiOutlineClose size={22} /> : <AiOutlineMenu size={22} />}
            </button>
          </div>
        </div>

        {/* Category bar — desktop */}
        <div className="hidden md:flex items-center gap-1 pb-2 border-t border-white/10 pt-2">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.label}
              to={cat.href}
              className="flex items-center gap-1.5 px-3 py-1.5 text-white/70 hover:text-secondary text-sm font-medium rounded-lg hover:bg-white/10 transition-all duration-200"
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </Link>
          ))}
          <Link to="/events" className="ml-auto flex items-center gap-1.5 px-3 py-1.5 text-secondary hover:text-secondary-light text-sm font-semibold rounded-lg hover:bg-white/10 transition-all">
            🎉 Events & Deals
          </Link>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden overflow-hidden bg-dark-card border-t border-white/10"
          >
            <div className="container-custom py-4 space-y-2">
              {/* Mobile search */}
              <form onSubmit={handleSearchSubmit} className="relative mb-4">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full pl-4 pr-10 py-2.5 bg-white/10 text-white placeholder:text-white/40 rounded-xl border border-white/10 focus:outline-none focus:border-secondary/50 text-sm"
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60">
                  <AiOutlineSearch size={18} />
                </button>
              </form>

              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.label}
                  to={cat.href}
                  className="flex items-center gap-3 px-3 py-2.5 text-white/70 hover:text-secondary rounded-xl hover:bg-white/10 transition-colors text-sm"
                >
                  {cat.icon} {cat.label}
                </Link>
              ))}

              <div className="border-t border-white/10 pt-2 mt-2">
                {isAuthenticated ? (
                  <>
                    <Link to="/dashboard/profile" className="flex items-center gap-3 px-3 py-2.5 text-white/70 hover:text-secondary rounded-xl hover:bg-white/10 text-sm">
                      <AiOutlineUser size={18} /> My Account
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 w-full px-3 py-2.5 text-red-400 rounded-xl hover:bg-white/10 text-sm"
                    >
                      <AiOutlineLogout size={18} /> Logout
                    </button>
                  </>
                ) : (
                  <div className="flex gap-2 pt-1">
                    <Link to="/login" className="flex-1 text-center py-2.5 text-white border border-white/20 rounded-xl text-sm hover:border-white/50 transition-colors">Login</Link>
                    <Link to="/register" className="flex-1 text-center py-2.5 bg-secondary text-white rounded-xl text-sm font-semibold">Sign Up</Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
