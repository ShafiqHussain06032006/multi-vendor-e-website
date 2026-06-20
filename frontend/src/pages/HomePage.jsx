import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { AiOutlineArrowRight, AiOutlineStar } from 'react-icons/ai';

// Placeholder homepage — will be fully built in Day 2 (Stage 2.2)
const HomePage = () => {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-hero min-h-[80vh] flex items-center relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-10 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-20 w-72 h-72 bg-success/10 rounded-full blur-3xl" />

        <div className="container-custom relative z-10 py-16">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="badge-secondary mb-4 inline-block text-sm">🎉 New arrivals every day</span>
              <h1 className="text-5xl md:text-6xl font-black text-white leading-tight mb-6">
                Shop Smarter,<br />
                <span className="text-secondary">Live Better</span>
              </h1>
              <p className="text-white/70 text-xl leading-relaxed mb-8 max-w-lg">
                Discover thousands of products from trusted sellers. From tech to fashion — everything you need, delivered fast.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/products" className="btn-secondary btn-lg flex items-center gap-2">
                  Shop Now <AiOutlineArrowRight />
                </Link>
                <Link to="/seller/register" className="btn-outline btn-lg text-white border-white/40 hover:bg-white hover:text-dark">
                  Sell with Us
                </Link>
              </div>
              <div className="flex items-center gap-6 mt-10">
                {[
                  { icon: '📦', text: 'Free shipping over PKR 2000' },
                  { icon: '🔒', text: 'Secure payments' },
                  { icon: '↩️', text: '7-day returns' },
                ].map((item) => (
                  <div key={item.text} className="flex items-center gap-2 text-white/60 text-sm">
                    <span>{item.icon}</span>
                    <span className="hidden sm:block">{item.text}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Categories teaser */}
      <section className="container-custom py-16">
        <div className="text-center mb-10">
          <h2 className="section-title">Shop by Category</h2>
          <div className="divider mx-auto mt-3" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { label: 'Computers', icon: '💻', color: 'from-blue-500/10 to-blue-600/5' },
            { label: 'Mobiles', icon: '📱', color: 'from-purple-500/10 to-purple-600/5' },
            { label: 'Cosmetics', icon: '💄', color: 'from-pink-500/10 to-pink-600/5' },
            { label: 'Gaming', icon: '🎮', color: 'from-red-500/10 to-red-600/5' },
            { label: 'Fashion', icon: '👗', color: 'from-yellow-500/10 to-yellow-600/5' },
            { label: 'Others', icon: '📦', color: 'from-green-500/10 to-green-600/5' },
          ].map((cat) => (
            <Link
              key={cat.label}
              to={`/products?category=${cat.label}`}
              className={`card bg-gradient-to-br ${cat.color} hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1 text-center p-6 group`}
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200">{cat.icon}</div>
              <p className="font-semibold text-textPrimary text-sm">{cat.label}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Coming soon placeholder */}
      <section className="bg-primary/5 py-16">
        <div className="container-custom text-center">
          <div className="text-5xl mb-4">🚀</div>
          <h2 className="text-2xl font-bold text-textPrimary mb-2">More Coming Soon</h2>
          <p className="text-textSecondary">Hero banner, product listings, events & more are being built in Day 2!</p>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
