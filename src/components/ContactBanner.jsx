import { Link } from 'react-router-dom';
import { FiArrowRight, FiPhone, FiMail } from 'react-icons/fi';
import { FaInstagram } from 'react-icons/fa6';
import { useSite } from '../context/SiteContext';

export default function ContactBanner() {
  const { siteData, resolveImage } = useSite();
  const { homeContent, contactInfo } = siteData;
  const splashSrc = resolveImage(homeContent.contactDecorativeImage);

  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      {/* Decorative Abstract Blue & Gold Corner Splash */}
      {splashSrc && (
        <div className="pointer-events-none absolute -right-12 bottom-0 w-72 sm:w-96 lg:w-[440px] opacity-85 mix-blend-screen">
          <img
            src={splashSrc}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="w-full h-auto object-contain [mask-image:radial-gradient(ellipse_at_bottom_right,black_45%,transparent_80%)]"
          />
        </div>
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Heading + CTA */}
        <div className="lg:col-span-5">
          <h2 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-tight text-white">
            <span className="block font-normal text-slate-300">
              {homeContent.contactHeadingTop}
            </span>
            <span className="block text-white mt-1">
              {homeContent.contactHeadingBottom}
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400 max-w-md leading-relaxed">
            {homeContent.contactDescription}
          </p>
          <div className="mt-7">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-sm font-medium text-white bg-white/[0.04] border border-white/15 hover:border-sky-400/60 hover:bg-sky-500/10 shadow-[0_0_20px_rgba(46,163,255,0.12)] transition-all duration-300"
            >
              <span>{homeContent.contactCta}</span>
              <FiArrowRight className="w-4 h-4 text-sky-400" />
            </Link>
          </div>
        </div>

        {/* Center-Right Contact Info Glass Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/10 bg-[#080d17]/90 backdrop-blur-xl p-6 sm:p-7 space-y-5 shadow-[0_20px_60px_rgba(0,0,0,0.75)]">
            <a
              href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-4 group"
            >
              <span className="h-11 w-11 rounded-full bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-colors shrink-0">
                <FiPhone className="w-5 h-5" />
              </span>
              <div>
                <p className="text-sm sm:text-base font-semibold text-white group-hover:text-sky-300 transition-colors">
                  {contactInfo.phone}
                </p>
                <p className="text-xs text-slate-400">{contactInfo.phoneLabel}</p>
              </div>
            </a>

            <a
              href={contactInfo.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 group"
            >
              <span className="h-11 w-11 rounded-full bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-colors shrink-0">
                <FaInstagram className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs text-slate-400">Follow on Instagram</p>
                <p className="text-sm sm:text-base font-medium text-white group-hover:text-sky-300 transition-colors">
                  {contactInfo.instagramHandle}
                </p>
              </div>
            </a>

            <a
              href={`mailto:${contactInfo.email}`}
              className="flex items-center gap-4 group"
            >
              <span className="h-11 w-11 rounded-full bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-colors shrink-0">
                <FiMail className="w-5 h-5" />
              </span>
              <div>
                <p className="text-xs text-slate-400">{contactInfo.emailLabel}</p>
                <p className="text-sm sm:text-base font-medium text-white group-hover:text-sky-300 transition-colors break-all">
                  {contactInfo.email}
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
