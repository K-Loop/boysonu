import { Link } from 'react-router-dom';
import { FiArrowRight, FiAward, FiCompass, FiFeather, FiGlobe } from 'react-icons/fi';
import { useSite } from '../context/SiteContext';
import ShippingBar from '../components/ShippingBar';
import ContactBanner from '../components/ContactBanner';
import PageTransition from '../components/PageTransition';

export default function AboutPage() {
  const { siteData, resolveImage } = useSite();
  const { homeContent } = siteData;
  const aboutImgSrc = resolveImage(homeContent.aboutImage);

  return (
    <PageTransition>
      <div className="pt-28 pb-10">
        {/* Hero Intro */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-sky-400/30 bg-[#080d17] shadow-[0_0_50px_rgba(46,163,255,0.2)]">
                {aboutImgSrc && (
                  <img
                    src={aboutImgSrc}
                    alt="Creativeboysonu in the studio"
                    className="w-full aspect-[4/3] object-cover"
                  />
                )}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-slate-400">
                  {homeContent.aboutLabel}
                </span>
                <span className="h-[1px] w-12 bg-sky-400/50" />
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
                {homeContent.aboutTitlePrefix}
                <span className="text-[#2ea3ff]">{homeContent.aboutTitleAccent}</span>
              </h1>
              <p className="text-base text-slate-300 leading-relaxed">
                {homeContent.aboutDescription}
              </p>
              <p className="text-sm text-slate-400 leading-relaxed">
                Working across oil, acrylic, gold leaf, fine-line stippling, sculpture,
                and contemporary digital media, each creation balances classical Indian
                visual heritage with modern cinematic contrast.
              </p>

              <p
                className="text-3xl text-sky-400/85 pt-2"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                {homeContent.aboutSignature}
              </p>

              <div className="pt-2">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#1d9bf0] to-[#0ea5e9] shadow-[0_0_24px_rgba(46,163,255,0.4)] hover:shadow-[0_0_32px_rgba(56,189,248,0.7)] transition-all"
                >
                  <span>Commission Custom Art</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy & Process */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-white/10">
          <div className="mb-10">
            <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-sky-400">
              PHILOSOPHY & CRAFT
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mt-2">
              The Creative Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: FiCompass,
                title: 'Artistic Philosophy',
                desc: 'Every piece begins with stillness, emotion, and a deep respect for cultural storytelling.',
              },
              {
                icon: FiFeather,
                title: 'Fine Craftsmanship',
                desc: 'Archival pigments, 24k gold-leaf accents, and layered textures built to endure generations.',
              },
              {
                icon: FiAward,
                title: 'Specializations',
                desc: 'Custom portraits, mythological compositions, devotional pieces, sculptures, and digital art.',
              },
              {
                icon: FiGlobe,
                title: 'Worldwide Delivery',
                desc: 'Museum-grade crating and insured express shipping via DHL, FedEx, and UPS worldwide.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-white/10 bg-[#080d17]/80 p-6 hover:border-sky-400/40 transition-colors"
              >
                <div className="h-11 w-11 rounded-full bg-sky-500/10 border border-sky-400/30 flex items-center justify-center text-sky-400 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-white mb-2">
                  {title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        <ShippingBar />
        <ContactBanner />
      </div>
    </PageTransition>
  );
}
