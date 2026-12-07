import { FiGlobe, FiShield, FiPenTool } from 'react-icons/fi';
import { useSite } from '../context/SiteContext';

export default function ShippingBar() {
  const { siteData } = useSite();
  const { shippingInfo } = siteData;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="rounded-2xl border border-white/10 bg-[#080c14]/90 backdrop-blur-md px-6 py-6 sm:px-8 grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-0 items-center shadow-[0_16px_45px_rgba(0,0,0,0.6)]">
        {/* Global Shipping */}
        <div className="flex flex-wrap items-center justify-between sm:justify-start gap-4 lg:pr-6">
          <div className="flex items-center gap-3.5">
            <div className="h-11 w-11 rounded-full bg-sky-500/10 border border-sky-400/25 flex items-center justify-center text-sky-400 shrink-0">
              <FiGlobe className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">
                {shippingInfo.globalTitle}
              </p>
              <p className="text-xs text-slate-400">{shippingInfo.globalSubtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 ml-auto sm:ml-2">
            <span className="px-2.5 py-1 rounded bg-amber-400/10 border border-amber-400/30 text-[11px] font-extrabold tracking-wider text-amber-400 italic">
              DHL
            </span>
            <span className="px-2.5 py-1 rounded bg-purple-500/10 border border-purple-400/30 text-[11px] font-bold tracking-tight text-purple-300">
              Fed<span className="text-amber-400">Ex</span>
            </span>
            <span className="px-2.5 py-1 rounded bg-amber-600/15 border border-amber-500/35 text-[11px] font-bold text-amber-300">
              ups
            </span>
          </div>
        </div>

        {/* Secure & Reliable */}
        <div className="flex items-center gap-3.5 lg:px-8 lg:border-x lg:border-white/10">
          <div className="h-11 w-11 rounded-full bg-sky-500/10 border border-sky-400/25 flex items-center justify-center text-sky-400 shrink-0">
            <FiShield className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">
              {shippingInfo.secureTitle}
            </p>
            <p className="text-xs text-slate-400">{shippingInfo.secureSubtitle}</p>
          </div>
        </div>

        {/* Custom Requests */}
        <div className="flex items-center gap-3.5 lg:pl-8">
          <div className="h-11 w-11 rounded-full bg-sky-500/10 border border-sky-400/25 flex items-center justify-center text-sky-400 shrink-0">
            <FiPenTool className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">
              {shippingInfo.customTitle}
            </p>
            <p className="text-xs text-slate-400">{shippingInfo.customSubtitle}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
