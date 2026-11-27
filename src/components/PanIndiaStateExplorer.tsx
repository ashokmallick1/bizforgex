import { useState } from 'react';
import { 
  MapPin, 
  Building2, 
  Zap, 
  ArrowRight, 
  Search, 
  CheckCircle2, 
  PhoneCall, 
  Globe2, 
  ChevronRight
} from 'lucide-react';
import { ALL_INDIAN_STATES, PAN_INDIA_SERVICES_MATRIX } from '../data/stateComplianceData';

interface PanIndiaStateExplorerProps {
  activeStateCode: string;
  onStateChange: (code: string, routeBase?: 'states' | 'electrical-contractor-license') => void;
  onOpenConsultation: (serviceTitle?: string) => void;
}

export const PanIndiaStateExplorer = ({
  activeStateCode,
  onStateChange,
  onOpenConsultation
}: PanIndiaStateExplorerProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<number>(0);

  const selectedState = ALL_INDIAN_STATES.find((s) => s.code === activeStateCode) || ALL_INDIAN_STATES[0];

  const filteredStates = ALL_INDIAN_STATES.filter((s) =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.capital.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.keyIndustrialHubs.some((h) => h.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <section id="pan-india-compliance" className="py-20 bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-[#027D9B] text-xs font-bold uppercase tracking-wider mb-3">
            <Globe2 className="w-4 h-4 text-[#027D9B]" />
            <span>Pan-India Regulatory Hub • 28 States & 8 Union Territories</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C37] tracking-tight">
            State-Wise Compliance & Licensing Directory
          </h2>
          <p className="text-slate-600 mt-4 text-base sm:text-lg leading-relaxed">
            Bizforgex provides dedicated liaison with local ROC Benches, State Electrical Boards, Labor Inspectorates, and State Pollution Control Boards across all 36 Indian states and union territories.
          </p>
        </div>

        {/* State Selector Bar with Search */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl mb-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-[#027D9B]" />
                <span>Select Your State / UT of Operation ({ALL_INDIAN_STATES.length} Jurisdictions)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Switching state syncs ROC jurisdiction, Electrical Licensing Board details, and Stamp Duty estimation below.
              </p>
            </div>

            {/* Quick State Search */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search state or city (e.g. Kolkata)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#027D9B] bg-slate-50"
              />
            </div>
          </div>

          {/* Real Crawlable SEO Links for All 36 States & UTs */}
          <div className="flex flex-wrap gap-2 pt-6 max-h-52 overflow-y-auto">
            {filteredStates.map((st) => (
              <a
                key={st.code}
                href={`/states/${st.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onStateChange(st.code, 'states');
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                  activeStateCode === st.code
                    ? 'bg-[#027D9B] text-white shadow-md shadow-[#027D9B]/30'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{st.name}</span>
                {st.code === 'OD' && (
                  <span className="text-[10px] bg-amber-400 text-slate-900 px-1.5 py-0.2 rounded font-black">HQ</span>
                )}
              </a>
            ))}
            {filteredStates.length === 0 && (
              <p className="text-xs text-slate-500 py-2">No matching state or industrial city found for "{searchQuery}".</p>
            )}
          </div>

          {/* Active State Profile Banner */}
          <div className="mt-8 bg-gradient-to-br from-[#0A1C37] via-slate-900 to-[#0A1C37] rounded-2xl p-6 sm:p-8 text-white shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-md bg-blue-500/20 text-sky-300 text-xs font-bold border border-sky-400/30">
                    {selectedState.type}: {selectedState.name} ({selectedState.code})
                  </span>
                  <span className="text-xs text-slate-400">
                    Capital: <strong className="text-slate-200">{selectedState.capital}</strong>
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  Corporate, Licensing & Electrical Services in {selectedState.name}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300 pt-2">
                  <div className="flex items-start space-x-2">
                    <Building2 className="w-4 h-4 text-[#027D9B] flex-shrink-0 mt-0.5" />
                    <span><strong>ROC Jurisdiction:</strong> {selectedState.rocBench}</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Zap className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <span><strong>Electrical Board:</strong> {selectedState.electricalBoard}</span>
                  </div>
                  <div className="flex items-start space-x-2 sm:col-span-2">
                    <MapPin className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span><strong>Key Hubs Covered:</strong> {selectedState.keyIndustrialHubs.join(', ')}</span>
                  </div>
                </div>

                <div className="pt-2 text-xs text-sky-200 space-y-2">
                  <p><strong>Stamp Duty & Regulatory Profile:</strong> {selectedState.stampDutyNote}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {selectedState.popularServices.map((svc, idx) => (
                      <span key={idx} className="inline-flex items-center space-x-1 bg-slate-800/80 border border-slate-700 px-2.5 py-1 rounded-lg text-[11px] text-slate-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                        <span>{svc}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* State Action Box */}
              <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-xl p-5 border border-white/20 space-y-4">
                <div>
                  <p className="text-[11px] text-sky-200 font-semibold uppercase tracking-wider">Fast-Track State Desk</p>
                  <h4 className="text-lg font-bold text-white mt-0.5">{selectedState.name} Starting Fees</h4>
                </div>

                <div className="space-y-1.5 text-xs text-slate-300">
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
                  type="button"
                  onClick={() => onOpenConsultation(`${selectedState.name} Business & Licensing Filing`)}
                  className="w-full py-2.5 px-4 rounded-xl font-bold bg-[#027D9B] hover:bg-sky-500 text-white transition-all shadow-md flex items-center justify-center space-x-2 text-xs cursor-pointer"
                >
                  <span>Consult {selectedState.name} Expert</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <a
                  href={`https://wa.me/918920544114?text=Hi%20Bizforgex%2C%20I%20need%20assistance%20with%20company%20registration%20and%20licensing%20in%20${encodeURIComponent(selectedState.name)}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 rounded-xl font-semibold bg-emerald-600/80 hover:bg-emerald-600 text-white transition-all text-[11px] flex items-center justify-center space-x-1.5"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>WhatsApp {selectedState.name} Advisor</span>
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* Master Catalog of All Services Pan-India */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold text-[#027D9B] tracking-wider uppercase bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
              Full Services Catalog
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0A1C37] mt-3">
              Explore Our Complete Pan-India Services Portfolio
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              From entity incorporation to state licensing boards and intellectual property filings.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex overflow-x-auto space-x-2 pb-4 scrollbar-none mb-8 justify-start sm:justify-center">
            {PAN_INDIA_SERVICES_MATRIX.map((cat, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveCategory(idx)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === idx
                    ? 'bg-[#0A1C37] text-white shadow-md'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>

          {/* Active Category Services Grid */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl">
            <div className="mb-6">
              <h4 className="text-xl font-bold text-[#0A1C37]">
                {PAN_INDIA_SERVICES_MATRIX[activeCategory].category}
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                {PAN_INDIA_SERVICES_MATRIX[activeCategory].description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {PAN_INDIA_SERVICES_MATRIX[activeCategory].services.map((svc, i) => (
                <div
                  key={i}
                  className="bg-slate-50 hover:bg-blue-50/50 p-5 rounded-2xl border border-slate-200 hover:border-blue-300 transition-all flex flex-col justify-between group"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-[#027D9B] uppercase tracking-wider bg-blue-100/70 px-2 py-0.5 rounded">
                      {svc.timeline}
                    </span>
                    <h5 className="font-bold text-slate-900 text-sm group-hover:text-[#027D9B] transition-colors">
                      {svc.name}
                    </h5>
                    <p className="text-[11px] text-slate-500 leading-relaxed">
                      {svc.jurisdiction}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 block font-semibold">Starting From</span>
                      <span className="text-sm font-black text-slate-900">{svc.price}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenConsultation(`${svc.name} (${selectedState.name})`)}
                      className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-[#027D9B] hover:text-white transition-all text-slate-700 shadow-sm cursor-pointer"
                      aria-label={`Apply for ${svc.name}`}
                      title="Apply Now"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
