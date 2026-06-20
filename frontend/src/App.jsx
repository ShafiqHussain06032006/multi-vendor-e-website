import { useEffect, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { loadUser } from './redux/slices/authSlice';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { PageLoader } from './components/common/Loader';
import ProtectedRoute from './components/common/ProtectedRoute';

// Lazy load pages for code-splitting
const HomePage = lazy(() => import('./pages/HomePage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const VerifyEmailPage = lazy(() => import('./pages/VerifyEmailPage'));

const App = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((s) => s.auth);

  // Attempt to restore session from stored token on mount
  useEffect(() => {
    if (token) {
      dispatch(loadUser());
    }
  }, [dispatch, token]);

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            borderRadius: '12px',
            fontFamily: 'Inter, sans-serif',
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#2D6A4F', secondary: '#fff' } },
          error: { iconTheme: { primary: '#e74c3c', secondary: '#fff' } },
        }}
      />

      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Auth pages — no Navbar/Footer */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/verify-email/:token" element={<VerifyEmailPage />} />

          {/* Main app — with Navbar and Footer */}
          <Route
            path="/*"
            element={
              <div className="flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-1">
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    {/* Protected routes — placeholder for upcoming pages */}
                    <Route
                      path="/dashboard/*"
                      element={
                        <ProtectedRoute>
                          <div className="container-custom py-20 text-center text-textSecondary">
                            Dashboard coming in Day 4 📋
                          </div>
                        </ProtectedRoute>
                      }
                    />
                    {/* 404 */}
                    <Route
                      path="*"
                      element={
                        <div className="container-custom py-32 text-center">
                          <div className="text-8xl mb-4">🔍</div>
                          <h1 className="text-3xl font-bold text-textPrimary mb-2">Page not found</h1>
                          <p className="text-textSecondary mb-6">The page you're looking for doesn't exist.</p>
                          <a href="/" className="btn-primary inline-flex">Back to Home</a>
                        </div>
                      }
                    />
                  </Routes>
                </main>
                <Footer />
              </div>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;
