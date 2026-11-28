import { useState } from 'react';
import { Calculator, ArrowRight, ShieldCheck } from 'lucide-react';
import { ALL_INDIAN_STATES } from '../data/stateComplianceData';

interface CostEstimatorProps {
  activeStateCode: string;
  onStateChange: (code: string) => void;
  onOpenConsultation: (serviceTitle?: string) => void;
}

type EntityKey = 'pvt' | 'llp' | 'opc' | 'elec' | 'iso' | 'fssai' | 'gst' | 'tm';

export const CostEstimator = ({ activeStateCode, onStateChange, onOpenConsultation }: CostEstimatorProps) => {
  const [entityType, setEntityType] = useState<EntityKey>('pvt');
  const [directors, setDirectors] = useState(2);
  const [elecClass, setElecClass] = useState<'MV' | 'HT' | 'EHT'>('MV');
  const [isoAccredited, setIsoAccredited] = useState<'iaf' | 'non-iaf'>('iaf');
  const [tmApplicant, setTmApplicant] = useState<'msme' | 'company'>('msme');
  const [includeGST, setIncludeGST] = useState(true);
  const [includeTrademark, setIncludeTrademark] = useState(false);

  const selectedStateObj = ALL_INDIAN_STATES.find((s) => s.code === activeStateCode) || ALL_INDIAN_STATES[0];

  const calculateEstimate = () => {
    let baseGovt = 0;
    let baseProf = 1499;

    if (entityType === 'pvt') {
      baseGovt = selectedStateObj.stampDutyPvtBase + (directors - 2) * 500;
      baseProf = 1499;
    } else if (entityType === 'llp') {
      baseGovt = Math.round(selectedStateObj.stampDutyPvtBase * 0.75) + (directors - 2) * 350;
      baseProf = 2499;
    } else if (entityType === 'opc') {
      baseGovt = Math.max(1200, selectedStateObj.stampDutyPvtBase - 200);
      baseProf = 1499;
    } else if (entityType === 'elec') {
      const stateDelta = selectedStateObj.code === 'OD' ? 0 : 1000;
      if (elecClass === 'MV') {
        baseGovt = 3500 + stateDelta;
        baseProf = 8499 + stateDelta;
      } else if (elecClass === 'HT') {
        baseGovt = 5500 + stateDelta;
        baseProf = 14999 + stateDelta;
      } else {
        baseGovt = 8500 + stateDelta;
        baseProf = 24999 + stateDelta;
      }
    } else if (entityType === 'iso') {
      baseGovt = 0;
      baseProf = isoAccredited === 'iaf' ? 4999 : 2499;
    } else if (entityType === 'fssai') {
      baseGovt = 100;
      baseProf = 999;
    } else if (entityType === 'gst') {
      baseGovt = 0;
      baseProf = 799;
    } else if (entityType === 'tm') {
      baseGovt = tmApplicant === 'msme' ? 4500 : 9000;
      baseProf = 1499;
    }

    if (includeGST && entityType !== 'gst') {
      baseProf += 499;
    }

    if (includeTrademark && entityType !== 'tm') {
      baseGovt += 4500;
      baseProf += 999;
    }

    return {
      govtFee: baseGovt,
      profFee: baseProf,
      total: baseGovt + baseProf
    };
  };

  const est = calculateEstimate();
  const isCorporate = entityType === 'pvt' || entityType === 'llp' || entityType === 'opc';

  const serviceLabels: Record<EntityKey, string> = {
    pvt: 'Private Limited Company Registration',
    llp: 'LLP Registration',
    opc: 'One Person Company (OPC)',
    elec: `Electrical Contractor License (Class ${elecClass})`,
    iso: `ISO 9001 Certification (${isoAccredited === 'iaf' ? 'IAF Tender Valid' : 'Non-IAF'})`,
    fssai: 'FSSAI Food License',
    gst: 'GST Registration',
    tm: `Trademark (™) Filing (${tmApplicant === 'msme' ? 'MSME/Individual' : 'Company w/o Udyam'})`
  };

  return (
    <section id="cost-estimator" className="py-20 bg-gradient-to-b from-white to-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-[#027D9B] tracking-wider uppercase bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
            100% Transparency • State-Specific Stamp Duty
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A1C37] mt-3 tracking-tight">
            Instant Government Fee & Cost Calculator
          </h2>
          <p className="text-slate-600 mt-2 text-sm sm:text-base">
            Know exactly what you pay in <strong>{selectedStateObj.name}</strong> before you start. Clear split between official government fees and professional charges.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xl">
          
          {/* Configurator Left */}
          <div className="lg:col-span-7 space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                1. Select Legal Structure / License
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'pvt', label: 'Private Limited' },
                  { id: 'llp', label: 'LLP Partnership' },
                  { id: 'opc', label: 'One Person (OPC)' },
                  { id: 'elec', label: '⚡ Electrical License' },
                  { id: 'iso', label: 'ISO Certification' },
                  { id: 'fssai', label: 'FSSAI Food License' },
                  { id: 'gst', label: 'GST Registration' },
                  { id: 'tm', label: 'Trademark (™)' }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setEntityType(item.id as EntityKey)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border text-center cursor-pointer ${
                      entityType === item.id
                        ? 'bg-[#027D9B] text-white border-[#027D9B] shadow-md'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="estimator-state-select" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  2. State / UT Jurisdiction
                </label>
                <select
                  id="estimator-state-select"
                  value={activeStateCode}
                  onChange={(e) => onStateChange(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-slate-50 focus:ring-2 focus:ring-[#027D9B] outline-none"
                >
                  {ALL_INDIAN_STATES.map((st) => (
                    <option key={st.code} value={st.code}>
                      {st.name} ({st.code})
                    </option>
                  ))}
                </select>
              </div>

              {(entityType === 'pvt' || entityType === 'llp') && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    3. Number of Directors / Partners
                  </label>
                  <div className="flex items-center space-x-2">
                    {[2, 3, 4].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setDirectors(num)}
                        className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          directors === num
                            ? 'bg-[#0A1C37] text-white border-[#0A1C37]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {num} Directors
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {entityType === 'elec' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    3. Electrical Voltage Class
                  </label>
                  <div className="flex items-center space-x-2">
                    {(['MV', 'HT', 'EHT'] as const).map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setElecClass(tier)}
                        className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                          elecClass === tier
                            ? 'bg-[#0A1C37] text-white border-[#0A1C37]'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        Class {tier}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {entityType === 'iso' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    3. Accreditation Type
                  </label>
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => setIsoAccredited('iaf')}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        isoAccredited === 'iaf'
                          ? 'bg-[#0A1C37] text-white border-[#0A1C37]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      IAF (Govt Tenders)
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsoAccredited('non-iaf')}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        isoAccredited === 'non-iaf'
                          ? 'bg-[#0A1C37] text-white border-[#0A1C37]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      Non-IAF
                    </button>
                  </div>
                </div>
              )}

              {entityType === 'tm' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    3. Applicant Fee Tier
                  </label>
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => setTmApplicant('msme')}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        tmApplicant === 'msme'
                          ? 'bg-[#0A1C37] text-white border-[#0A1C37]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      MSME / Ind (₹4.5k)
                    </button>
                    <button
                      type="button"
                      onClick={() => setTmApplicant('company')}
                      className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        tmApplicant === 'company'
                          ? 'bg-[#0A1C37] text-white border-[#0A1C37]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      Co. w/o Udyam (₹9k)
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Optional Bundles */}
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                {entityType === 'pvt' || entityType === 'llp' ? '4.' : '3.'} Optional Add-ons & Bundles
              </label>
              <div className="space-y-2">
                {entityType !== 'gst' && (
                  <label className="flex items-center space-x-3 p-3 rounded-xl border border-slate-200 bg-slate-50/50 cursor-pointer hover:bg-slate-50">
                    <input
                      type="checkbox"
                      checked={includeGST}
                      onChange={(e) => setIncludeGST(e.target.checked)}
                      className="w-4 h-4 text-[#027D9B] rounded focus:ring-[#027D9B]"
                    />
                    <div className="text-xs">
                      <span className="font-bold text-slate-900">Include GSTIN Registration & Setup (+₹499)</span>
                      <p className="text-slate-500 text-[11px]">Get your business GST-ready immediately after approval</p>
                    </div>
                  </label>
                )}

                {entityType !== 'tm' && (
                  <label className="flex items-center space-x-3 p-3 rounded-xl border border-slate-200 bg-slate-50/50 cursor-pointer hover:bg-slate-50">
                    <input
                      type="checkbox"
                      checked={includeTrademark}
                      onChange={(e) => setIncludeTrademark(e.target.checked)}
                      className="w-4 h-4 text-[#027D9B] rounded focus:ring-[#027D9B]"
                    />
                    <div className="text-xs">
                      <span className="font-bold text-slate-900">Add Brand Trademark (™) Search & Filing (+₹999 prof fee + ₹4,500 govt fee)</span>
                      <p className="text-slate-500 text-[11px]">Protects your brand name from day 1 across India</p>
                    </div>
                  </label>
                )}
              </div>
            </div>
          </div>

          {/* Estimate Display Right */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#0A1C37] to-[#0D2447] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between shadow-xl">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-700 mb-6">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#027D9B] bg-sky-950 px-2 py-0.5 rounded">
                    Itemized Quote • {selectedStateObj.name}
                  </span>
                  <h4 className="text-lg font-bold text-white mt-1">{serviceLabels[entityType]}</h4>
                </div>
                <Calculator className="w-6 h-6 text-[#027D9B]" />
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="flex items-center justify-between text-slate-300">
                  <span>{selectedStateObj.name} Govt. Fees / Stamp Duty:</span>
                  <span className="font-semibold text-white">₹{est.govtFee.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex items-center justify-between text-slate-300">
                  <span>Bizforgex Professional Charges:</span>
                  <span className="font-semibold text-white">₹{est.profFee.toLocaleString('en-IN')}</span>
                </div>
                {isCorporate ? (
                  <>
                    <div className="flex items-center justify-between text-slate-300">
                      <span>DSC & Director KYC Drafting:</span>
                      <span className="font-semibold text-emerald-400">Included Free</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <span>PAN, TAN & Bank Resolution:</span>
                      <span className="font-semibold text-emerald-400">Included Free</span>
                    </div>
                  </>
                ) : entityType === 'elec' ? (
                  <>
                    <div className="flex items-center justify-between text-slate-300">
                      <span>Supervisor & Staff Undertakings:</span>
                      <span className="font-semibold text-emerald-400">Included Free</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-300">
                      <span>STL / NABL Lab Calibration Liaison:</span>
                      <span className="font-semibold text-emerald-400">Guided</span>
                    </div>
                  </>
                ) : (
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Dedicated CA/CS Portal Filing:</span>
                    <span className="font-semibold text-emerald-400">Included Free</span>
                  </div>
                )}

                <div className="pt-4 border-t border-slate-700/80 flex items-baseline justify-between">
                  <span className="text-sm font-bold text-slate-200">Estimated Total:</span>
                  <div className="text-right">
                    <span className="text-3xl font-black text-white">₹{est.total.toLocaleString('en-IN')}</span>
                    <span className="block text-[10px] text-slate-400">Jurisdiction: {selectedStateObj.rocBench}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <button
                type="button"
                onClick={() =>
                  onOpenConsultation(
                    `${serviceLabels[entityType]} (${selectedStateObj.name}) — Est. ₹${est.total.toLocaleString('en-IN')}`
                  )
                }
                className="w-full py-3 px-4 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-[#027D9B] hover:bg-sky-600 transition-all flex items-center justify-center space-x-2 shadow-lg shadow-[#027D9B]/30 cursor-pointer"
              >
                <span>Lock This Price & Apply</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center space-x-1.5 text-[11px] text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero Hidden Costs • 100% Digital Execution</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
