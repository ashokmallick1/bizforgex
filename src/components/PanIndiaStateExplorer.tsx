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
  onOpenConsultation: (serviceTitle?: string) => void;
}

export const PanIndiaStateExplorer = ({ onOpenConsultation }: PanIndiaStateExplorerProps) => {
  const [selectedStateCode, setSelectedStateCode] = useState('OD');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<number>(0);

  const selectedState = ALL_INDIAN_STATES.find(s => s.code === selectedStateCode) || ALL_INDIAN_STATES[0];

  const filteredStates = ALL_INDIAN_STATES.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    s.capital.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.keyIndustrialHubs.some(h => h.toLowerCase().includes(searchQuery.toLowerCase()))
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
            Bizforgex provides dedicated liaison with local ROC Benches, State Electrical Boards, Labor Inspectorates, and State Pollution Control Boards across every Indian state.
          </p>
        </div>

        {/* State Selector Bar with Search */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl mb-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <h3 className="text-xl font-bold text-slate-900 flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-[#027D9B]" />
                <span>Select Your State of Operation</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">Explore jurisdiction-specific ROC rules, electrical licenses, and local clearances.</p>
            </div>

            {/* Quick State Search */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search state or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#027D9B] bg-slate-50"
              />
            </div>
          </div>

          {/* State Pills Grid */}
          <div className="flex flex-wrap gap-2 pt-6 max-h-48 overflow-y-auto scrollbar-thin">
            {filteredStates.map((st) => (
              <button
                key={st.code}
                onClick={() => setSelectedStateCode(st.code)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${
                  selectedStateCode === st.code
                    ? 'bg-[#027D9B] text-white shadow-md shadow-[#027D9B]/30'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <span>{st.name}</span>
                {st.code === 'OD' && <span className="text-[10px] bg-amber-400 text-slate-900 px-1.5 py-0.2 rounded font-black">HQ</span>}
              </button>
            ))}
          </div>

          {/* Active State Profile Banner */}
          <div className="mt-8 bg-gradient-to-br from-[#0A1C37] via-slate-900 to-[#0A1C37] rounded-2xl p-6 sm:p-8 text-white shadow-lg">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center space-x-3">
                  <span className="px-3 py-1 rounded-md bg-blue-500/20 text-sky-300 text-xs font-bold border border-sky-400/30">
                    State Jurisdiction: {selectedState.name} ({selectedState.code})
                  </span>
                  <span className="text-xs text-slate-400">Capital: <strong>{selectedState.capital}</strong></span>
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

                <div className="pt-2 text-xs text-sky-200">
                  <p><strong>Stamp Duty & Regulatory Profile:</strong> {selectedState.stampDutyNote}</p>
                </div>
              </div>

              {/* State Action Box */}
              <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-xl p-5 border border-white/20 text-center space-y-3">
                <p className="text-xs text-sky-200 font-semibold uppercase tracking-wider">Fast-Track State Filing</p>
                <div className="space-y-1">
                  {selectedState.popularServices.slice(0, 3).map((svc, i) => (
                    <div key={i} className="text-left text-[11px] text-slate-200 flex items-center space-x-1.5 truncate">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                      <span className="truncate">{svc}</span>
                    </div>
                  ))}
                </div>

                <button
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
                  className="inline-flex items-center space-x-1 text-[11px] text-emerald-300 hover:text-emerald-200 font-semibold"
                >
                  <PhoneCall className="w-3 h-3" />
                  <span>WhatsApp State Advisor</span>
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* Master Catalog of All Services Pan-India */}
        <div className="mb-14">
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

          {/* Active Category Services Table / Cards */}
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
                      onClick={() => onOpenConsultation(`${svc.name} (${selectedState.name})`)}
                      className="p-2 rounded-lg bg-white border border-slate-200 hover:bg-[#027D9B] hover:text-white transition-all text-slate-700 shadow-sm cursor-pointer"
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
