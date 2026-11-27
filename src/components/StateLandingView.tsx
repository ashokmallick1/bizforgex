import { useState, useEffect } from 'react';
import { 
  Building2, 
  MapPin, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  PhoneCall, 
  Globe2, 
  Award,
  Sparkles
} from 'lucide-react';
import { ALL_INDIAN_STATES } from '../data/stateComplianceData';
import type { StateComplianceData } from '../data/stateComplianceData';

interface StateLandingViewProps {
  initialStateCode?: string;
  onOpenConsultation: (serviceTitle?: string) => void;
}

export const StateLandingView = ({ initialStateCode = 'WB', onOpenConsultation }: StateLandingViewProps) => {
  const [activeCode, setActiveCode] = useState(initialStateCode);

  useEffect(() => {
    // Read ?state= query param or hash if present
    const urlParams = new URLSearchParams(window.location.search);
    const stateParam = urlParams.get('state');
    if (stateParam) {
      const found = ALL_INDIAN_STATES.find(s => s.code.toLowerCase() === stateParam.toLowerCase() || s.name.toLowerCase() === stateParam.toLowerCase());
      if (found) {
        setActiveCode(found.code);
      }
    }
  }, []);

  const stateData: StateComplianceData = ALL_INDIAN_STATES.find(s => s.code === activeCode) || ALL_INDIAN_STATES.find(s => s.code === 'WB')!;

  const handleStateChange = (code: string) => {
    setActiveCode(code);
    const url = new URL(window.location.href);
    url.searchParams.set('state', code.toLowerCase());
    window.history.pushState({}, '', url.toString());
  };

  return (
    <section id="state-landing-portal" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#027D9B]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Badges & Switcher */}
        <div className="flex flex-col md:flex-row items-center justify-between pb-10 border-b border-slate-800 gap-6">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-sky-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Dedicated State Compliance Hub</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              {stateData.name} Corporate & Licensing Portal
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-2xl">
              Official registration, ROC filings, labor approvals, and Electrical Contractor Licenses for businesses operating in {stateData.name}.
            </p>
          </div>

          {/* Quick State Toggle Selector */}
          <div className="bg-slate-800/80 p-2 rounded-2xl border border-slate-700 flex items-center space-x-2">
            <span className="text-xs text-slate-400 pl-2 font-semibold">Switch State:</span>
            <select
              value={activeCode}
              onChange={(e) => handleStateChange(e.target.value)}
              className="bg-slate-900 text-white text-xs font-bold px-3 py-2 rounded-xl border border-slate-700 focus:outline-none focus:ring-2 focus:ring-[#027D9B]"
            >
              {ALL_INDIAN_STATES.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.name} ({s.code})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 4 Feature Value Pillars for Active State */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 my-12">
          <div className="bg-slate-800/60 p-5 rounded-2xl border border-slate-700/80 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-sky-400 flex items-center justify-center font-bold">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">ROC Jurisdiction</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{stateData.rocBench}</p>
          </div>

          <div className="bg-slate-800/60 p-5 rounded-2xl border border-slate-700/80 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">Electrical Board</h3>
            <p className="text-xs text-slate-400 leading-relaxed">{stateData.electricalBoard}</p>
          </div>

          <div className="bg-slate-800/60 p-5 rounded-2xl border border-slate-700/80 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
              <MapPin className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">Industrial Hubs</h3>
            <p className="text-xs text-slate-400 leading-relaxed truncate">{stateData.keyIndustrialHubs.slice(0, 4).join(', ')}</p>
          </div>

          <div className="bg-slate-800/60 p-5 rounded-2xl border border-slate-700/80 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
              <Award className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-white text-sm">Online Legal Turnaround</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Fast-Track 3 to 7 Days across {stateData.name}</p>
          </div>
        </div>

        {/* State Spotlight Breakdown: West Bengal or Selected State */}
        <div className="bg-gradient-to-r from-slate-800 to-slate-900 border border-slate-700 rounded-3xl p-8 sm:p-12 mb-14 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#027D9B]/30 text-sky-300 text-xs font-bold border border-[#027D9B]/50">
                <Globe2 className="w-3.5 h-3.5" />
                <span>State Regulatory Framework • {stateData.name}</span>
              </div>

              <h3 className="text-3xl font-extrabold text-white">
                Start or License Your Enterprise in {stateData.name}
              </h3>

              <p className="text-slate-300 text-sm leading-relaxed">
                Whether you are registering a new <strong>Private Limited Company under {stateData.rocBench}</strong>, applying for an <strong>Electrical Contractor License with {stateData.electricalBoard}</strong>, or securing municipal trade clearances across <strong>{stateData.keyIndustrialHubs.join(', ')}</strong>, Bizforgex delivers complete document verification, statutory treasury payment, and liaison with zero rejection risk.
              </p>

              <div className="space-y-3 pt-2">
                <h4 className="text-xs uppercase font-bold text-sky-400 tracking-wider">Top Regulatory Services Available in {stateData.name}:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                  {stateData.popularServices.map((svc, i) => (
                    <div key={i} className="flex items-center space-x-2 bg-slate-800/80 px-3 py-2 rounded-xl border border-slate-700/60">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span className="font-medium truncate">{svc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Action Card for Active State */}
            <div className="lg:col-span-5 bg-white/5 backdrop-blur-md rounded-2xl p-7 border border-white/10 space-y-5">
              <div className="border-b border-white/10 pb-4">
                <span className="text-xs text-sky-300 uppercase font-bold tracking-wider">Instant Application</span>
                <h4 className="text-xl font-bold text-white mt-1">{stateData.name} Compliance Desk</h4>
                <p className="text-xs text-slate-400 mt-1">Talk with a state legal associate in {stateData.capital} or Kolkata.</p>
              </div>

              <div className="space-y-2 text-xs text-slate-300">
                <div className="flex items-center justify-between py-1 border-b border-slate-700/50">
                  <span>ROC Incorporation</span>
                  <span className="font-bold text-white">From ₹1,499*</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-700/50">
                  <span>Electrical Contractor License</span>
                  <span className="font-bold text-white">From ₹8,499*</span>
                </div>
                <div className="flex items-center justify-between py-1 border-b border-slate-700/50">
                  <span>Trade License / Shop Act</span>
                  <span className="font-bold text-white">From ₹1,199*</span>
                </div>
                <div className="flex items-center justify-between py-1">
                  <span>FSSAI / Pollution Clearance</span>
                  <span className="font-bold text-white">From ₹999*</span>
                </div>
              </div>

              <button
                onClick={() => onOpenConsultation(`${stateData.name} State Regulatory & Licensing Package`)}
                className="w-full py-3.5 rounded-xl font-bold bg-[#027D9B] hover:bg-sky-500 text-white transition-all shadow-lg flex items-center justify-center space-x-2 text-sm cursor-pointer"
              >
                <span>File {stateData.name} Application</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={`https://wa.me/918920544114?text=Hi%20Bizforgex%2C%20I%20need%20urgent%20assistance%20with%20company%20registration%20or%20licenses%20in%20${encodeURIComponent(stateData.name)}.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl font-bold bg-emerald-600/80 hover:bg-emerald-600 text-white transition-all text-xs flex items-center justify-center space-x-1.5"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Chat with {stateData.name} Senior Advisor</span>
              </a>
            </div>

          </div>
        </div>

        {/* State Quick Navigation Links for SEO Bot Crawling */}
        <div className="pt-6 border-t border-slate-800">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
            Direct State Regulatory Desks Across India:
          </p>
          <div className="flex flex-wrap gap-3">
            {ALL_INDIAN_STATES.map((s) => (
              <button
                key={s.code}
                onClick={() => handleStateChange(s.code)}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                  activeCode === s.code
                    ? 'bg-[#027D9B] border-[#027D9B] text-white font-bold'
                    : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white hover:border-slate-500'
                }`}
              >
                {s.name} ({s.code})
              </button>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
