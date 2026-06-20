import { Link } from 'react-router-dom';
import {
  AiOutlineMail, AiOutlinePhone, AiOutlineInstagram,
  AiFillTwitterCircle, AiFillFacebook, AiOutlineArrowRight,
} from 'react-icons/ai';

const FOOTER_LINKS = {
  Shop: [
    { label: 'All Products', href: '/products' },
    { label: 'Categories', href: '/products?view=categories' },
    { label: 'Events & Deals', href: '/events' },
    { label: 'Best Sellers', href: '/products?sort=sold' },
  ],
  Sellers: [
    { label: 'Become a Seller', href: '/seller/register' },
    { label: 'Seller Dashboard', href: '/seller/dashboard' },
    { label: 'Seller Guidelines', href: '/seller/guide' },
  ],
  Support: [
    { label: 'FAQ', href: '/faq' },
    { label: 'Track Order', href: '/dashboard/orders' },
    { label: 'Return & Refund', href: '/returns' },
    { label: 'Contact Us', href: '/contact' },
  ],
};

const Footer = () => {
  return (
    <footer className="bg-dark text-white">
      {/* Newsletter banner */}
      <div className="bg-gradient-to-r from-primary to-primary-light">
        <div className="container-custom py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold text-white">Stay in the loop</h2>
              <p className="text-white/80 mt-1 text-sm">Get exclusive deals, new arrivals & event alerts in your inbox.</p>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex w-full md:w-auto gap-2"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 md:w-72 px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/50 focus:outline-none focus:border-white/50 text-sm"
                id="newsletter-email"
              />
              <button
                type="submit"
                className="btn-secondary flex-shrink-0 flex items-center gap-2"
              >
                Subscribe <AiOutlineArrowRight />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-custom py-14">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {/* Brand column */}
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-1 mb-4">
              <span className="text-3xl font-black text-secondary">Nex</span>
              <span className="text-3xl font-black text-success">Mart</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              Pakistan's premier multi-vendor marketplace. Shop smarter, sell faster — trusted by thousands of buyers and sellers nationwide.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a href="#" className="p-2.5 rounded-xl bg-white/10 hover:bg-secondary/20 hover:text-secondary transition-all" aria-label="Facebook">
                <AiFillFacebook size={18} />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-white/10 hover:bg-secondary/20 hover:text-secondary transition-all" aria-label="Twitter">
                <AiFillTwitterCircle size={18} />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-white/10 hover:bg-secondary/20 hover:text-secondary transition-all" aria-label="Instagram">
                <AiOutlineInstagram size={18} />
              </a>
            </div>
            <div className="mt-6 space-y-2">
              <a href="mailto:support@nexmart.pk" className="flex items-center gap-2 text-white/60 hover:text-secondary text-sm transition-colors">
                <AiOutlineMail size={16} /> support@nexmart.pk
              </a>
              <a href="tel:+923001234567" className="flex items-center gap-2 text-white/60 hover:text-secondary text-sm transition-colors">
                <AiOutlinePhone size={16} /> +92 300 123 4567
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(FOOTER_LINKS).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-semibold text-white mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-white/60 hover:text-secondary text-sm transition-colors hover:translate-x-1 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} NexMart. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-white/40 text-sm">
            <Link to="/privacy" className="hover:text-white/70 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white/70 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
