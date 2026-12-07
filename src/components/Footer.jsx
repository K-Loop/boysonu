import { Link } from 'react-router-dom';
import { FiArrowUp } from 'react-icons/fi';
import { FaInstagram, FaYoutube, FaPinterestP, FaBehance } from 'react-icons/fa6';
import { useSite } from '../context/SiteContext';

export default function Footer({ onScrollTop }) {
  const { siteData, resolveImage } = useSite();
  const { siteSettings } = siteData;
  const logoSrc = resolveImage(siteSettings.logoImage);

  const handleBackToTop = () => {
    if (onScrollTop) {
      onScrollTop();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#04060a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <Link to="/" className="flex items-center gap-2.5">
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={siteSettings.brandName}
                  className="h-8 w-8 rounded-full object-cover border border-sky-400/40"
                />
              ) : (
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-sky-400/80 bg-[#081224]">
                  <span className="font-serif text-base font-bold text-sky-400">
                    C
                  </span>
                </span>
              )}
              <span className="text-base font-semibold text-white tracking-wide">
                {siteSettings.brandName}
              </span>
            </Link>
            <p className="text-[11px] tracking-widest uppercase text-slate-500">
              {siteSettings.tagline}
            </p>
          </div>

          {/* Nav Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-400"
          >
            <Link to="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <Link to="/gallery" className="hover:text-white transition-colors">
              Gallery
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              About
            </Link>
            <Link to="/artworks" className="hover:text-white transition-colors">
              Artworks
            </Link>
            <Link to="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
          </nav>

          {/* Socials + Back to Top */}
          <div className="flex items-center gap-3">
            {siteSettings.socialLinks?.instagram && (
              <a
                href={siteSettings.socialLinks.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="h-9 w-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-300 hover:text-sky-400 hover:border-sky-400/40 transition-colors"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
            )}
            {siteSettings.socialLinks?.youtube && (
              <a
                href={siteSettings.socialLinks.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="h-9 w-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-300 hover:text-sky-400 hover:border-sky-400/40 transition-colors"
              >
                <FaYoutube className="w-4 h-4" />
              </a>
            )}
            {siteSettings.socialLinks?.pinterest && (
              <a
                href={siteSettings.socialLinks.pinterest}
                target="_blank"
                rel="noreferrer"
                aria-label="Pinterest"
                className="h-9 w-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-300 hover:text-sky-400 hover:border-sky-400/40 transition-colors"
              >
                <FaPinterestP className="w-4 h-4" />
              </a>
            )}
            {siteSettings.socialLinks?.behance && (
              <a
                href={siteSettings.socialLinks.behance}
                target="_blank"
                rel="noreferrer"
                aria-label="Behance"
                className="h-9 w-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-300 hover:text-sky-400 hover:border-sky-400/40 transition-colors"
              >
                <FaBehance className="w-4 h-4" />
              </a>
            )}

            <button
              type="button"
              onClick={handleBackToTop}
              aria-label="Back to top"
              className="ml-2 h-10 w-10 rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-white flex items-center justify-center shadow-[0_0_20px_rgba(46,163,255,0.45)] hover:shadow-[0_0_28px_rgba(56,189,248,0.8)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <FiArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center text-xs text-slate-500">
          {siteSettings.copyrightText}
        </div>
      </div>
    </footer>
  );
}
