import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { loginUser, clearError } from '../redux/slices/authSlice';
import { Input, PasswordInput } from '../components/common/Input';
import Button from '../components/common/Button';

const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error, isAuthenticated } = useSelector((s) => s.auth);

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});

  const redirectTo = location.state?.from?.pathname || '/';

  useEffect(() => {
    if (isAuthenticated) navigate(redirectTo, { replace: true });
    return () => dispatch(clearError());
  }, [isAuthenticated, navigate, redirectTo, dispatch]);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!form.email.match(/^\S+@\S+\.\S+$/)) errs.email = 'Enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);
    dispatch(loginUser({ email: form.email.trim(), password: form.password }));
  };

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left panel — decorative */}
      <div className="hidden lg:flex flex-1 bg-gradient-hero items-center justify-center p-12 relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-secondary/10 rounded-full -translate-x-1/2 translate-y-1/2" />

        <div className="max-w-md text-white relative z-10">
          <Link to="/" className="flex items-center gap-1 mb-10">
            <span className="text-4xl font-black text-secondary">Nex</span>
            <span className="text-4xl font-black text-success">Mart</span>
          </Link>
          <h2 className="text-4xl font-bold leading-snug mb-4">
            Welcome back to the marketplace
          </h2>
          <p className="text-white/70 text-lg">
            Your orders, wishlist, and seller dashboard — all in one place.
          </p>

          {/* Testimonial */}
          <div className="mt-10 bg-white/10 backdrop-blur-sm rounded-2xl p-6">
            <p className="text-white/90 italic text-sm leading-relaxed">
              "NexMart made it incredibly easy to find quality products at great prices. The checkout experience is seamless!"
            </p>
            <div className="flex items-center gap-3 mt-4">
              <div className="w-10 h-10 rounded-full bg-secondary/30 flex items-center justify-center font-bold">A</div>
              <div>
                <p className="font-semibold text-sm">Ayesha K.</p>
                <p className="text-white/50 text-xs">Verified Buyer, Lahore</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex items-center gap-1 mb-6">
            <span className="text-2xl font-black text-secondary">Nex</span>
            <span className="text-2xl font-black text-primary">Mart</span>
          </div>

          <h1 className="text-3xl font-bold text-textPrimary mb-1">Sign in</h1>
          <p className="text-textSecondary mb-8">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary font-semibold hover:underline">
              Create one free
            </Link>
          </p>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm mb-6 flex items-center gap-2"
            >
              ⚠ {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              id="login-email"
              name="email"
              type="email"
              placeholder="john@example.com"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
              autoComplete="email"
            />

            <PasswordInput
              label="Password"
              id="login-password"
              name="password"
              placeholder="Enter your password"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
              autoComplete="current-password"
            />

            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-sm text-primary hover:underline font-medium">
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="w-full"
              id="login-submit-btn"
            >
              Sign In
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-textSecondary text-sm">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="bg-primary/5 border border-primary/10 rounded-xl p-4 text-sm text-center">
            <p className="text-textSecondary">Want to sell on NexMart?</p>
            <Link to="/seller/register" className="text-primary font-semibold hover:underline mt-1 block">
              Create a Seller Account →
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
