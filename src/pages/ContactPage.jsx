import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPhone, FiMail, FiSend, FiCheckCircle, FiChevronDown } from 'react-icons/fi';
import { FaInstagram } from 'react-icons/fa6';
import { useSite } from '../context/SiteContext';
import ShippingBar from '../components/ShippingBar';
import PageTransition from '../components/PageTransition';

const INQUIRY_TYPES = [
  'Custom Portrait Artwork',
  'Custom Painting Commission',
  'Digital Artwork / Print',
  'Traditional / Devotional Art',
  'Existing Artwork Purchase',
  'Collaboration / Exhibition',
];

export default function ContactPage() {
  const { siteData } = useSite();
  const { contactInfo } = siteData;
  const [searchParams] = useSearchParams();

  const artworkParam = searchParams.get('artwork');
  const serviceParam = searchParams.get('service');

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: serviceParam || (artworkParam ? 'Existing Artwork Purchase' : INQUIRY_TYPES[0]),
    dimensions: '',
    message: artworkParam
      ? `Hello, I would like to inquire about "${artworkParam}".`
      : '',
  });
  const [typeDropdownOpen, setTypeDropdownOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (artworkParam) {
      setForm((prev) => ({
        ...prev,
        inquiryType: 'Existing Artwork Purchase',
        message: `Hello, I would like to inquire about "${artworkParam}".`,
      }));
    } else if (serviceParam) {
      setForm((prev) => ({
        ...prev,
        inquiryType: serviceParam,
      }));
    }
  }, [artworkParam, serviceParam]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <PageTransition>
      <div className="pt-28 pb-12">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-slate-400">
                GET IN TOUCH
              </span>
              <span className="h-[1px] w-12 bg-sky-400/50" />
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-white">
              Let&apos;s Create{' '}
              <span className="text-[#2ea3ff]">Something Beautiful</span>
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-2xl">
              Have a custom artwork idea, commission request, or exhibition inquiry?
              Reach out directly or send your brief below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Direct Contact Cards */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-[#080d17]/90 p-6 space-y-5 shadow-[0_18px_50px_rgba(0,0,0,0.7)]">
                <a
                  href={`tel:${contactInfo.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-4 group"
                >
                  <span className="h-12 w-12 rounded-full bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-colors shrink-0">
                    <FiPhone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-base font-semibold text-white group-hover:text-sky-300 transition-colors">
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
                  <span className="h-12 w-12 rounded-full bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-colors shrink-0">
                    <FaInstagram className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-400">Instagram</p>
                    <p className="text-base font-medium text-white group-hover:text-sky-300 transition-colors">
                      {contactInfo.instagramHandle}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-4 group"
                >
                  <span className="h-12 w-12 rounded-full bg-sky-500/15 border border-sky-400/30 flex items-center justify-center text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-colors shrink-0">
                    <FiMail className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs text-slate-400">{contactInfo.emailLabel}</p>
                    <p className="text-base font-medium text-white group-hover:text-sky-300 transition-colors break-all">
                      {contactInfo.email}
                    </p>
                  </div>
                </a>
              </div>

              <div className="rounded-2xl border border-amber-400/20 bg-amber-500/[0.03] p-6">
                <h2 className="font-serif text-xl font-semibold text-amber-300 mb-2">
                  Worldwide Commissions
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Every custom piece is insured and shipped globally with protective
                  museum-grade packaging via DHL, FedEx, or UPS.
                </p>
              </div>
            </div>

            {/* Custom Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-white/10 bg-[#080d17]/90 p-6 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.75)]">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-10 text-center space-y-4"
                  >
                    <div className="mx-auto h-14 w-14 rounded-full bg-sky-500/15 border border-sky-400/40 flex items-center justify-center text-sky-400">
                      <FiCheckCircle className="w-7 h-7" />
                    </div>
                    <h2 className="font-serif text-3xl font-semibold text-white">
                      Inquiry Received
                    </h2>
                    <p className="text-sm text-slate-300 max-w-md mx-auto">
                      Thank you, <span className="text-white font-medium">{form.name}</span>.
                      Your request regarding <span className="text-sky-400">{form.inquiryType}</span>{' '}
                      has been prepared. You can also send it directly via email or Instagram DM.
                    </p>
                    <div className="pt-3 flex flex-wrap justify-center gap-3">
                      <a
                        href={`mailto:${contactInfo.email}?subject=${encodeURIComponent(
                          `Art Inquiry: ${form.inquiryType}`
                        )}&body=${encodeURIComponent(
                          `Name: ${form.name}\nPhone: ${form.phone}\nDimensions/Notes: ${form.dimensions}\n\n${form.message}`
                        )}`}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#1d9bf0] to-[#0ea5e9]"
                      >
                        <FiMail className="w-4 h-4" />
                        <span>Open in Email Client</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="px-5 py-2.5 rounded-full text-xs font-medium text-slate-300 border border-white/15 hover:text-white cursor-pointer"
                      >
                        Send Another Inquiry
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="e.g. Aarav Sharma"
                          className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 ..."
                          className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60"
                        />
                      </div>

                      {/* Custom Styled Dropdown */}
                      <div className="relative">
                        <label className="block text-xs font-medium text-slate-300 mb-1.5">
                          Inquiry Type
                        </label>
                        <button
                          type="button"
                          onClick={() => setTypeDropdownOpen((o) => !o)}
                          className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white flex items-center justify-between focus:outline-none focus:border-sky-400/60 cursor-pointer"
                        >
                          <span className="truncate">{form.inquiryType}</span>
                          <FiChevronDown
                            className={`w-4 h-4 text-sky-400 transition-transform ${
                              typeDropdownOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {typeDropdownOpen && (
                            <motion.div
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 4 }}
                              className="absolute left-0 right-0 top-full mt-1.5 z-20 rounded-xl bg-[#0b1220] border border-white/15 p-1.5 shadow-2xl"
                            >
                              {INQUIRY_TYPES.map((t) => (
                                <button
                                  key={t}
                                  type="button"
                                  onClick={() => {
                                    setForm({ ...form, inquiryType: t });
                                    setTypeDropdownOpen(false);
                                  }}
                                  className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                                    form.inquiryType === t
                                      ? 'bg-sky-500/20 text-sky-300'
                                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                                  }`}
                                >
                                  {t}
                                </button>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Preferred Size / Medium (Optional)
                      </label>
                      <input
                        type="text"
                        value={form.dimensions}
                        onChange={(e) => setForm({ ...form, dimensions: e.target.value })}
                        placeholder="e.g. 24x36 inches, Oil & Gold Leaf on Canvas"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Your Message / Artwork Vision *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell me about the artwork you have in mind..."
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400/60 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#1d9bf0] to-[#0ea5e9] hover:from-sky-400 hover:to-blue-500 shadow-[0_0_26px_rgba(46,163,255,0.45)] transition-all cursor-pointer"
                    >
                      <span>Send Inquiry</span>
                      <FiSend className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        <div className="mt-12">
          <ShippingBar />
        </div>
      </div>
    </PageTransition>
  );
}
