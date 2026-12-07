import { motion } from 'framer-motion';
import { FiMaximize2 } from 'react-icons/fi';
import { useSite } from '../context/SiteContext';

export default function ArtworkCard({ artwork, onSelect, index = 0 }) {
  const { resolveImage } = useSite();
  const src = resolveImage(artwork.image);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.28) }}
      onClick={() => onSelect?.(artwork)}
      className="group relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-[#090d16] cursor-pointer shadow-[0_12px_30px_rgba(0,0,0,0.65)] hover:border-sky-400/50 hover:shadow-[0_0_28px_rgba(46,163,255,0.22)] transition-all duration-300"
    >
      {src ? (
        <img
          src={src}
          alt={artwork.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      ) : (
        <div className="h-full w-full flex items-center justify-center bg-slate-900 text-xs text-slate-500">
          Loading artwork...
        </div>
      )}

      {/* Subtle dark vignette + hover reveal */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#05070b]/90 via-[#05070b]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
        <div className="flex justify-end">
          <span className="h-8 w-8 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center text-sky-300">
            <FiMaximize2 className="w-3.5 h-3.5" />
          </span>
        </div>
        <div>
          <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-400 mb-1">
            {artwork.category}
          </span>
          <h3 className="font-serif text-lg font-semibold text-white leading-tight">
            {artwork.title}
          </h3>
        </div>
      </div>
    </motion.article>
  );
}
