import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiLayers, FiMaximize } from 'react-icons/fi';
import { useSite } from '../context/SiteContext';
import ArtworkModal from '../components/ArtworkModal';
import ContactBanner from '../components/ContactBanner';
import PageTransition from '../components/PageTransition';

export default function ArtworksPage() {
  const { siteData, publishedArtworks, resolveImage } = useSite();
  const { categories } = siteData;
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'All';
    setActiveCategory(paramCat);
  }, [searchParams]);

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  const filtered =
    activeCategory === 'All'
      ? publishedArtworks
      : publishedArtworks.filter((a) => a.category === activeCategory);

  return (
    <PageTransition>
      <div className="pt-28 pb-10">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-slate-400">
                PORTFOLIO COLLECTION
              </span>
              <span className="h-[1px] w-12 bg-sky-400/50" />
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
              Signature <span className="text-[#2ea3ff]">Artworks</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-2xl">
              Detailed studies of original paintings, sculptures, digital editions, and
              bespoke commissioned works.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2 mb-10">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1d9bf0] text-white shadow-[0_0_20px_rgba(29,155,240,0.45)] border border-sky-400/60'
                      : 'bg-white/[0.03] text-slate-300 border border-white/10 hover:border-sky-400/40 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Detailed Artwork Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filtered.map((art, idx) => (
              <motion.article
                key={art.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(idx * 0.05, 0.3) }}
                className="group rounded-2xl border border-white/10 bg-[#080d17]/90 overflow-hidden grid grid-cols-1 sm:grid-cols-12 hover:border-sky-400/40 transition-all shadow-[0_14px_40px_rgba(0,0,0,0.65)]"
              >
                <div
                  onClick={() => setSelectedArtwork(art)}
                  className="sm:col-span-5 aspect-square sm:aspect-auto overflow-hidden bg-black cursor-pointer"
                >
                  <img
                    src={resolveImage(art.image)}
                    alt={art.title}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-sky-400">
                        {art.category}
                      </span>
                      {art.year && (
                        <span className="text-xs text-slate-500">{art.year}</span>
                      )}
                    </div>
                    <h2
                      onClick={() => setSelectedArtwork(art)}
                      className="font-serif text-2xl font-semibold text-white group-hover:text-sky-300 transition-colors cursor-pointer"
                    >
                      {art.title}
                    </h2>
                    <p className="mt-2 text-xs sm:text-sm text-slate-400 line-clamp-3 leading-relaxed">
                      {art.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-white/10">
                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                      {art.medium && (
                        <span className="inline-flex items-center gap-1.5">
                          <FiLayers className="w-3.5 h-3.5 text-sky-400" />
                          {art.medium}
                        </span>
                      )}
                      {art.dimensions && (
                        <span className="inline-flex items-center gap-1.5">
                          <FiMaximize className="w-3.5 h-3.5 text-sky-400" />
                          {art.dimensions}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelectedArtwork(art)}
                        className="text-xs font-medium text-slate-300 hover:text-white underline underline-offset-4 cursor-pointer"
                      >
                        Inspect Piece
                      </button>
                      <Link
                        to={`/contact?artwork=${encodeURIComponent(art.title)}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-white bg-sky-500/15 border border-sky-400/40 hover:bg-sky-500 hover:border-sky-400 transition-all"
                      >
                        <span>Inquire</span>
                        <FiArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <ContactBanner />

        <ArtworkModal
          artwork={selectedArtwork}
          onClose={() => setSelectedArtwork(null)}
        />
      </div>
    </PageTransition>
  );
}
