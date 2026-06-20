import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { registerUser, clearError, clearRegistrationSuccess } from '../redux/slices/authSlice';
import { Input, PasswordInput, FileInput } from '../components/common/Input';
import Button from '../components/common/Button';

const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, registrationSuccess, isAuthenticated } = useSelector((s) => s.auth);

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isAuthenticated) navigate('/');
    return () => {
      dispatch(clearError());
      dispatch(clearRegistrationSuccess());
    };
  }, [isAuthenticated, navigate, dispatch]);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    setErrors((er) => ({ ...er, [e.target.name]: '' }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim() || form.name.trim().length < 2) errs.name = 'Name must be at least 2 characters';
    if (!form.email.match(/^\S+@\S+\.\S+$/)) errs.email = 'Enter a valid email address';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) return setErrors(errs);

    const formData = new FormData();
    formData.append('name', form.name.trim());
    formData.append('email', form.email.toLowerCase().trim());
    formData.append('password', form.password);
    if (avatarFile) formData.append('avatar', avatarFile);

    dispatch(registerUser(formData));
  };

  if (registrationSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="card card-body max-w-md w-full text-center py-12"
        >
          <div className="text-6xl mb-4">📬</div>
          <h1 className="text-2xl font-bold text-textPrimary mb-2">Check your inbox!</h1>
          <p className="text-textSecondary mb-6">
            We've sent a verification email to <strong>{form.email}</strong>. Click the link to activate your account.
          </p>
          <Link to="/login" className="btn-primary w-full justify-center">
            Back to Login
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Left — decorative */}
      <div className="hidden lg:flex flex-1 bg-gradient-hero items-center justify-center p-12">
        <div className="max-w-md text-white">
          <Link to="/" className="flex items-center gap-1 mb-10">
            <span className="text-4xl font-black text-secondary">Nex</span>
            <span className="text-4xl font-black text-success">Mart</span>
          </Link>
          <h2 className="text-4xl font-bold leading-snug mb-4">
            Join thousands of shoppers & sellers
          </h2>
          <p className="text-white/70 text-lg leading-relaxed">
            Create your account to start shopping, track orders, or launch your own store on NexMart.
          </p>
          <div className="mt-10 grid grid-cols-3 gap-4">
            {[['🛍️', '10K+', 'Products'], ['👥', '5K+', 'Sellers'], ['⭐', '4.8', 'Rating']].map(([icon, num, label]) => (
              <div key={label} className="bg-white/10 rounded-2xl p-4 text-center backdrop-blur-sm">
                <div className="text-2xl mb-1">{icon}</div>
                <div className="font-bold text-lg">{num}</div>
                <div className="text-white/60 text-xs">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right — form */}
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

          <h1 className="text-3xl font-bold text-textPrimary mb-1">Create account</h1>
          <p className="text-textSecondary mb-8">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-semibold hover:underline">
              Sign in
            </Link>
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 rounded-xl px-4 py-3 text-sm mb-6 flex items-center gap-2">
              ⚠ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Avatar upload */}
            <div className="flex flex-col items-center mb-2">
              <label htmlFor="avatar-upload" className="cursor-pointer group">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-border group-hover:border-primary transition-all bg-primary/10 flex items-center justify-center">
                  {avatarPreview ? (
                    <img src={avatarPreview} alt="Avatar preview" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-3xl">👤</span>
                  )}
                </div>
                <p className="text-xs text-center text-textSecondary mt-2 group-hover:text-primary transition-colors">Upload photo</p>
              </label>
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
            </div>

            <Input
              label="Full Name"
              id="register-name"
              name="name"
              type="text"
              placeholder="John Doe"
              value={form.name}
              onChange={handleChange}
              error={errors.name}
              autoComplete="name"
            />

            <Input
              label="Email Address"
              id="register-email"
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
              id="register-password"
              name="password"
              placeholder="Minimum 6 characters"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
              autoComplete="new-password"
            />

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="w-full mt-2"
              id="register-submit-btn"
            >
              Create Account
            </Button>
          </form>

          <p className="text-center text-xs text-textSecondary mt-6">
            By signing up, you agree to our{' '}
            <Link to="/terms" className="text-primary hover:underline">Terms</Link>{' '}
            and{' '}
            <Link to="/privacy" className="text-primary hover:underline">Privacy Policy</Link>.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default RegisterPage;
