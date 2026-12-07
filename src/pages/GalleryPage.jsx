import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch } from 'react-icons/fi';
import { useSite } from '../context/SiteContext';
import ArtworkCard from '../components/ArtworkCard';
import ArtworkModal from '../components/ArtworkModal';
import ShippingBar from '../components/ShippingBar';
import ContactBanner from '../components/ContactBanner';
import PageTransition from '../components/PageTransition';

export default function GalleryPage() {
  const { siteData, publishedArtworks } = useSite();
  const { categories } = siteData;
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  const filtered = publishedArtworks.filter((art) => {
    const matchesCat =
      activeCategory === 'All' || art.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      art.title.toLowerCase().includes(q) ||
      art.description?.toLowerCase().includes(q) ||
      art.medium?.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <PageTransition>
      <div className="pt-28 pb-10">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-slate-400">
                  CURATED ARCHIVE
                </span>
                <span className="h-[1px] w-12 bg-sky-400/50" />
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
                Complete <span className="text-[#2ea3ff]">Gallery</span>
              </h1>
              <p className="mt-3 text-sm text-slate-400 max-w-xl">
                Explore original paintings, sculptures, digital artworks, and bespoke
                commissions. Click any piece to inspect full details.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search artworks..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60"
              />
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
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

          {/* Responsive Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((artwork, index) => (
                <ArtworkCard
                  key={artwork.id}
                  artwork={artwork}
                  index={index}
                  onSelect={setSelectedArtwork}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="py-20 text-center rounded-2xl border border-white/10 bg-white/[0.02] text-slate-400 text-sm">
              No artworks match your current filter.
            </div>
          )}
        </section>

        <div className="mt-12">
          <ShippingBar />
          <ContactBanner />
        </div>

        <ArtworkModal
          artwork={selectedArtwork}
          onClose={() => setSelectedArtwork(null)}
        />
      </div>
    </PageTransition>
  );
}
