import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowRight,
  FiMail,
  FiGlobe,
  FiHeart,
  FiAward,
  FiFeather,
} from 'react-icons/fi';
import { BsMouse } from 'react-icons/bs';
import { useSite } from '../context/SiteContext';
import ArtworkCard from '../components/ArtworkCard';
import ArtworkModal from '../components/ArtworkModal';
import ShippingBar from '../components/ShippingBar';
import ContactBanner from '../components/ContactBanner';
import PageTransition from '../components/PageTransition';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const { siteData, publishedArtworks, resolveImage } = useSite();
  const { homeContent, categories } = siteData;
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedArtwork, setSelectedArtwork] = useState(null);

  const heroRef = useRef(null);
  const collectionRef = useRef(null);
  const aboutRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.from('.hero-sculpture', {
        scale: 0.94,
        opacity: 0,
        duration: 1.1,
        ease: 'power2.out',
      });

      gsap.to('.hero-sculpture-img', {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      gsap.from('.about-reveal', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: aboutRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const filteredArtworks = (
    activeCategory === 'All'
      ? publishedArtworks
      : publishedArtworks.filter((a) => a.category === activeCategory)
  ).slice(0, 10);

  const heroImgSrc = resolveImage(homeContent.heroImage);
  const aboutImgSrc = resolveImage(homeContent.aboutImage);

  return (
    <PageTransition>
      <div ref={heroRef} className="relative overflow-hidden">
        {/* Ambient Background Glows */}
        <div className="pointer-events-none fixed inset-0 z-0">
          <div className="absolute -top-32 left-1/4 h-[520px] w-[520px] rounded-full bg-sky-500/10 blur-[140px]" />
          <div className="absolute top-1/3 -right-24 h-[460px] w-[460px] rounded-full bg-blue-600/10 blur-[140px]" />
        </div>

        {/* HERO SECTION */}
        <section className="relative z-10 pt-28 pb-16 sm:pt-32 sm:pb-20 lg:min-h-[88vh] flex items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
            {/* Left Text Content */}
            <div className="lg:col-span-6 space-y-5 relative z-10">
              <div className="hero-stagger flex items-center gap-3">
                <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-slate-300">
                  {homeContent.heroLabel}
                </span>
                <span className="h-[1px] w-14 bg-gradient-to-r from-sky-400/70 to-transparent" />
              </div>

              <h1 className="hero-stagger font-serif text-5xl sm:text-6xl xl:text-[4.5rem] font-semibold leading-[1.03] tracking-tight text-white">
                {homeContent.heroTitlePrefix}
                <span className="text-[#2ea3ff] drop-shadow-[0_0_24px_rgba(46,163,255,0.4)]">
                  {homeContent.heroTitleAccent}
                </span>
              </h1>

              <p className="hero-stagger font-serif text-2xl sm:text-3xl font-medium text-slate-100">
                {homeContent.heroSubtitle}
              </p>

              <p className="hero-stagger text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
                {homeContent.heroDescription}
              </p>

              <div className="hero-stagger pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#1d9bf0] to-[#0ea5e9] hover:from-sky-400 hover:to-blue-500 shadow-[0_0_28px_rgba(46,163,255,0.5)] hover:shadow-[0_0_36px_rgba(56,189,248,0.75)] transition-all duration-300"
                >
                  <span>{homeContent.heroPrimaryCta}</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-sm font-medium text-slate-100 bg-white/[0.03] border border-white/20 hover:border-sky-400/60 hover:bg-white/[0.07] transition-all duration-300"
                >
                  <span>{homeContent.heroSecondaryCta}</span>
                  <FiMail className="w-4 h-4 text-slate-300" />
                </Link>
              </div>

              {/* Scroll Indicator */}
              <div className="hero-stagger pt-8 hidden sm:flex items-center gap-2.5 text-slate-400">
                <BsMouse className="w-5 h-5 text-slate-300 animate-bounce" />
                <span className="text-xs tracking-widest uppercase text-slate-400">
                  Scroll
                </span>
              </div>
            </div>

            {/* Right Hero Sculpture & Handwritten Gold Script */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div className="hero-sculpture relative w-full max-w-[540px] mx-auto">
                <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-sky-500/20 via-transparent to-amber-400/15 blur-3xl" />

                <div className="relative overflow-hidden rounded-3xl">
                  {heroImgSrc && (
                    <img
                      src={heroImgSrc}
                      alt="Creativeboysonu Hero Sculpture"
                      fetchPriority="high"
                      className="hero-sculpture-img w-full h-auto object-cover [mask-image:radial-gradient(ellipse_at_center,black_58%,transparent_96%)]"
                    />
                  )}
                </div>

                {/* Decorative Handwritten Gold Text */}
                <p
                  aria-hidden="true"
                  className="hidden sm:block pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 -rotate-6 font-[var(--font-script)] text-2xl md:text-3xl text-amber-300/90 drop-shadow-[0_2px_12px_rgba(212,175,55,0.45)] text-right leading-snug select-none"
                  style={{ fontFamily: 'var(--font-script)' }}
                >
                  {homeContent.heroScriptText}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* EXPLORE MY ARTWORKS SECTION */}
        <section
          ref={collectionRef}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20"
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-slate-400">
                  MY ART COLLECTION
                </span>
                <span className="h-[1px] w-12 bg-sky-400/50" />
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-white">
                Explore My{' '}
                <span className="text-[#2ea3ff]">Artworks</span>
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setActiveCategory(cat)}
                    className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-250 cursor-pointer ${
                      isActive
                        ? 'bg-[#1d9bf0] text-white shadow-[0_0_20px_rgba(29,155,240,0.45)] border border-sky-400/60'
                        : 'bg-white/[0.03] text-slate-300 border border-white/10 hover:border-sky-400/40 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5-Column Responsive Artwork Grid */}
          <motion.div
            layout
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredArtworks.map((artwork, index) => (
                <ArtworkCard
                  key={artwork.id}
                  artwork={artwork}
                  index={index}
                  onSelect={setSelectedArtwork}
                />
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredArtworks.length === 0 && (
            <div className="text-center py-16 text-slate-400 text-sm">
              No artworks found in this category yet.
            </div>
          )}

          <div className="mt-10 flex justify-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-xs sm:text-sm font-medium text-slate-100 bg-white/[0.03] border border-white/15 hover:border-sky-400/60 hover:bg-sky-500/10 transition-all duration-300"
            >
              <span>View More Artworks</span>
              <FiArrowRight className="w-4 h-4 text-sky-400" />
            </Link>
          </div>
        </section>

        {/* ABOUT THE ARTIST SECTION */}
        <section
          ref={aboutRef}
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
        >
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Image */}
            <div className="about-reveal lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-sky-400/30 bg-[#080d17] shadow-[0_0_45px_rgba(46,163,255,0.18)]">
                {aboutImgSrc && (
                  <img
                    src={aboutImgSrc}
                    alt="Artist working on large canvas"
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#05070b]/40 via-transparent to-sky-500/10" />
              </div>
            </div>

            {/* Right Text & 4 Feature Icons */}
            <div className="about-reveal lg:col-span-7 relative">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-slate-400">
                  {homeContent.aboutLabel}
                </span>
                <span className="h-[1px] w-12 bg-sky-400/50" />
              </div>

              <h2 className="font-serif text-4xl sm:text-5xl font-semibold text-white mb-4">
                {homeContent.aboutTitlePrefix}
                <span className="text-[#2ea3ff]">{homeContent.aboutTitleAccent}</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed mb-8">
                {homeContent.aboutDescription}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-5 max-w-xl">
                {[
                  { icon: FiFeather, label: 'Custom\nArtworks' },
                  { icon: FiGlobe, label: 'Global\nShipping' },
                  { icon: FiAward, label: 'Premium\nQuality' },
                  { icon: FiHeart, label: 'Art with\nPassion' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center text-center gap-2.5">
                    <span className="h-12 w-12 rounded-full bg-sky-500/10 border border-sky-400/30 flex items-center justify-center text-sky-400 shadow-[0_0_16px_rgba(46,163,255,0.15)]">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-xs font-medium text-slate-300 whitespace-pre-line leading-snug">
                      {label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Handwritten Blue Signature */}
              <p
                aria-hidden="true"
                className="hidden md:block pointer-events-none mt-4 lg:mt-0 lg:absolute lg:right-4 lg:bottom-0 -rotate-12 text-3xl text-sky-400/85 select-none"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                {homeContent.aboutSignature}
              </p>
            </div>
          </div>
        </section>

        {/* SHIPPING BAR */}
        <ShippingBar />

        {/* CONTACT BANNER */}
        <ContactBanner />

        {/* ARTWORK MODAL */}
        <ArtworkModal
          artwork={selectedArtwork}
          onClose={() => setSelectedArtwork(null)}
        />
      </div>
    </PageTransition>
  );
}
