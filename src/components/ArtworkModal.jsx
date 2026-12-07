import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiArrowRight, FiLayers, FiMaximize, FiCalendar } from 'react-icons/fi';
import { useSite } from '../context/SiteContext';

export default function ArtworkModal({ artwork, onClose }) {
  const { resolveImage } = useSite();

  useEffect(() => {
    if (!artwork) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [artwork, onClose]);

  return (
    <AnimatePresence>
      {artwork && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.26, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#080d17] shadow-[0_30px_90px_rgba(0,0,0,0.9)] grid grid-cols-1 md:grid-cols-2"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-10 h-9 w-9 rounded-full bg-black/60 border border-white/15 text-slate-300 hover:text-white hover:border-sky-400/60 flex items-center justify-center transition-colors cursor-pointer"
            >
              <FiX className="w-4 h-4" />
            </button>

            <div className="relative bg-[#05070b] aspect-square md:aspect-auto md:min-h-[420px]">
              <img
                src={resolveImage(artwork.image)}
                alt={artwork.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-[0.16em] bg-sky-500/15 text-sky-400 border border-sky-400/30">
                    {artwork.category}
                  </span>
                  {artwork.priceLabel && (
                    <span className="px-3 py-1 rounded-full text-[11px] font-medium bg-amber-500/10 text-amber-300 border border-amber-400/25">
                      {artwork.priceLabel}
                    </span>
                  )}
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mb-3">
                  {artwork.title}
                </h2>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  {artwork.description}
                </p>

                <div className="space-y-3 border-t border-white/10 pt-5 text-xs text-slate-300">
                  {artwork.medium && (
                    <div className="flex items-center gap-3">
                      <FiLayers className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>
                        <strong className="text-slate-400 font-medium">Medium:</strong>{' '}
                        {artwork.medium}
                      </span>
                    </div>
                  )}
                  {artwork.dimensions && (
                    <div className="flex items-center gap-3">
                      <FiMaximize className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>
                        <strong className="text-slate-400 font-medium">Dimensions:</strong>{' '}
                        {artwork.dimensions}
                      </span>
                    </div>
                  )}
                  {artwork.year && (
                    <div className="flex items-center gap-3">
                      <FiCalendar className="w-4 h-4 text-sky-400 shrink-0" />
                      <span>
                        <strong className="text-slate-400 font-medium">Year:</strong>{' '}
                        {artwork.year}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to={`/contact?artwork=${encodeURIComponent(artwork.title)}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 shadow-[0_0_24px_rgba(46,163,255,0.4)] transition-all"
                >
                  <span>Inquire About This Piece</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
