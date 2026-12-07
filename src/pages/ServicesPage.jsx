import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle, FiLayers, FiPenTool, FiUser, FiMonitor } from 'react-icons/fi';
import ShippingBar from '../components/ShippingBar';
import ContactBanner from '../components/ContactBanner';
import PageTransition from '../components/PageTransition';

const SERVICES = [
  {
    icon: FiUser,
    title: 'Custom Portrait Artworks',
    tag: 'Bespoke Portraits',
    desc: 'Soulful hyperrealistic and expressive portraits crafted from your reference photographs with dramatic lighting and museum-grade detail.',
    highlights: ['Single & Family Portraits', 'Charcoal, Oil, or Mixed Media', 'Progress Previews Included'],
  },
  {
    icon: FiLayers,
    title: 'Custom Paintings',
    tag: 'Canvas & Gold Leaf',
    desc: 'Original large-scale or intimate canvas paintings tailored to your interior palette, featuring cobalt, obsidian, and gold-leaf textures.',
    highlights: ['Tailored Dimensions', '24k Gold Leaf Accents', 'Archival Gallery Varnish'],
  },
  {
    icon: FiMonitor,
    title: 'Digital Artwork',
    tag: 'High-Res & Print Editions',
    desc: 'Cinematic mythological, conceptual, and editorial digital artworks delivered as ultra-high-resolution masters or archival canvas prints.',
    highlights: ['4K–8K Print-Ready Masters', 'Concept & Album Art', 'Limited Edition Framing'],
  },
  {
    icon: FiPenTool,
    title: 'Traditional & Contemporary',
    tag: 'Sacred & Modern Fusion',
    desc: 'Devotional works, intricate crown & temple studies, and contemporary sculptural reliefs bridging heritage with modern expression.',
    highlights: ['Sacred & Cultural Motifs', 'Custom Antique Framing', 'Collector Authenticity Note'],
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Consultation & Vision',
    desc: 'Share your concept, dimensions, preferred medium, or reference images via the inquiry form.',
  },
  {
    step: '02',
    title: 'Concept & Quote',
    desc: 'Receive a tailored composition direction, timeline estimate, and transparent commission quote.',
  },
  {
    step: '03',
    title: 'Creation & Updates',
    desc: 'Your artwork is handcrafted in the studio with milestone photo updates for your approval.',
  },
  {
    step: '04',
    title: 'Insured Global Delivery',
    desc: 'Carefully packed in custom protective crating and shipped worldwide via DHL, FedEx, or UPS.',
  },
];

export default function ServicesPage() {
  return (
    <PageTransition>
      <div className="pt-28 pb-10">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-slate-400">
                BESPOKE COMMISSIONS
              </span>
              <span className="h-[1px] w-12 bg-sky-400/50" />
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
              Services & <span className="text-[#2ea3ff]">Custom Orders</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-2xl">
              Bring your vision to life with custom-commissioned artworks crafted to
              your exact space, story, and aesthetic.
            </p>
          </div>

          {/* Service Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {SERVICES.map(({ icon: Icon, title, tag, desc, highlights }) => (
              <div
                key={title}
                className="rounded-2xl border border-white/10 bg-[#080d17]/90 p-7 hover:border-sky-400/45 transition-all shadow-[0_14px_40px_rgba(0,0,0,0.65)] flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="h-11 w-11 rounded-full bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.16em] bg-amber-500/10 text-amber-300 border border-amber-400/25">
                      {tag}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-2.5">
                    {title}
                  </h2>
                  <p className="text-sm text-slate-400 leading-relaxed mb-5">
                    {desc}
                  </p>
                  <ul className="space-y-2">
                    {highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-xs text-slate-300"
                      >
                        <FiCheckCircle className="w-4 h-4 text-sky-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <Link
                    to={`/contact?service=${encodeURIComponent(title)}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-white/[0.04] border border-sky-400/40 hover:bg-sky-500 hover:border-sky-400 transition-all"
                  >
                    <span>Request This Service</span>
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Commission Process */}
          <div className="rounded-2xl border border-white/10 bg-[#070b13] p-7 sm:p-10 mb-10">
            <div className="mb-8">
              <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-sky-400">
                HOW IT WORKS
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white mt-2">
                The Commission Process
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {PROCESS_STEPS.map((item) => (
                <div key={item.step} className="relative space-y-2.5">
                  <span className="font-serif text-4xl font-bold text-sky-400/35">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <ShippingBar />
        <ContactBanner />
      </div>
    </PageTransition>
  );
}
