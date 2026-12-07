import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { useSite } from '../context/SiteContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'About', to: '/about' },
  { label: 'Artworks', to: '/artworks', hasDropdown: true },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { siteData, resolveImage } = useSite();
  const { siteSettings, categories } = siteData;
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname, location.search]);

  const logoSrc = resolveImage(siteSettings.logoImage);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#05070b]/85 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.65)]'
          : 'bg-gradient-to-b from-[#05070b]/90 via-[#05070b]/50 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-3 group focus:outline-none"
          aria-label={siteSettings.brandName}
        >
          {logoSrc ? (
            <img
              src={logoSrc}
              alt={siteSettings.brandName}
              className="h-9 w-9 rounded-full object-cover border border-sky-400/40"
            />
          ) : (
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full border-2 border-sky-400/80 bg-[#081224] shadow-[0_0_18px_rgba(46,163,255,0.45)] group-hover:shadow-[0_0_24px_rgba(56,189,248,0.8)] transition-shadow">
              <span className="font-serif text-lg font-bold text-sky-400 leading-none">
                C
              </span>
            </span>
          )}
          <span className="text-base sm:text-lg font-medium tracking-wide text-white group-hover:text-sky-300 transition-colors">
            {siteSettings.brandName}
          </span>
        </Link>

        {/* Centered Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main Navigation">
          {NAV_ITEMS.map((item) => {
            if (item.hasDropdown) {
              const isActive = location.pathname.startsWith('/artworks');
              return (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => navigate('/artworks')}
                    className={`relative py-2 flex items-center gap-1 text-sm font-medium transition-colors cursor-pointer ${
                      isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <FiChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180 text-sky-400' : ''
                      }`}
                    />
                    {isActive && (
                      <motion.span
                        layoutId="navActiveBar"
                        className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.9)]"
                      />
                    )}
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.96 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-48 z-50"
                      >
                        <div className="rounded-xl bg-[#0a0f1a]/95 backdrop-blur-xl border border-white/10 p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
                          {categories.map((cat) => (
                            <Link
                              key={cat}
                              to={
                                cat === 'All'
                                  ? '/artworks'
                                  : `/artworks?category=${encodeURIComponent(cat)}`
                              }
                              className="block px-3.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-sky-500/15 transition-colors"
                            >
                              {cat === 'All' ? 'All Artworks' : cat}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-slate-300 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="navActiveBar"
                        className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.9)]"
                      />
                    )}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Right CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide text-white bg-white/[0.04] border border-sky-400/35 hover:border-sky-400 hover:bg-sky-500/15 shadow-[0_0_20px_rgba(46,163,255,0.18)] hover:shadow-[0_0_26px_rgba(46,163,255,0.4)] transition-all duration-300"
          >
            <span>Inquire Now</span>
            <FiSend className="w-3.5 h-3.5 text-sky-400" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2.5 rounded-full border border-white/15 bg-white/5 text-slate-200 hover:text-white hover:border-sky-400/50 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-[#060a12]/95 backdrop-blur-2xl border-b border-white/10"
          >
            <div className="px-6 py-6 flex flex-col gap-2">
              {NAV_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-sky-500/15 text-sky-300 border border-sky-400/30'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
              <Link
                to="/contact"
                className="mt-3 flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-blue-600 shadow-[0_0_24px_rgba(46,163,255,0.4)]"
              >
                <span>Inquire Now</span>
                <FiSend className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
