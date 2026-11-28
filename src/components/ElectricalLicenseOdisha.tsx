import { useState } from 'react';
import { 
  Zap, 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Building2, 
  PhoneCall
} from 'lucide-react';
import { ALL_INDIAN_STATES, DEFAULT_ELECTRICAL_CLASSES } from '../data/stateComplianceData';

interface ElectricalLicenseOdishaProps {
  activeStateCode: string;
  onStateChange: (code: string, routeBase?: 'states' | 'electrical-contractor-license') => void;
  onOpenConsultation: (serviceTitle?: string) => void;
}

export const ElectricalLicenseOdisha = ({
  activeStateCode,
  onStateChange,
  onOpenConsultation
}: ElectricalLicenseOdishaProps) => {
  const [selectedClass, setSelectedClass] = useState<'MV' | 'HT' | 'EHT'>('MV');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const stateData = ALL_INDIAN_STATES.find((s) => s.code === activeStateCode) || ALL_INDIAN_STATES[0];
  const profile = stateData.electricalProfile;

  const authorityShort = profile?.authorityShort || stateData.electricalBoard;
  const portal = profile?.portal || 'Respective State e-District / Energy Dept. Portal';
  const validity = profile?.validity || '3 to 5 Years State Validity';
  const utilities = profile?.utilities || `${stateData.name} State DISCOMs, Transmission Corp & Govt. PWD Contracts`;
  const labNote =
    profile?.labNote ||
    'Valid calibration and laboratory test certificates from State Testing Laboratories or NABL-accredited labs as per Indian Safety Standards.';
  const licenseTiers = profile?.classes || DEFAULT_ELECTRICAL_CLASSES(stateData.name, stateData.electricalBoard);

  const featuredStates = ['OD', 'WB', 'MH', 'DL', 'KA', 'TG', 'TN', 'UP'];

  const faqs = [
    {
      q: `Who issues the Electrical Contractor License in ${stateData.name}?`,
      a: `In ${stateData.name}, electrical contractor licenses, supervisor competency certificates, and wireman permits are issued and regulated by ${authorityShort} through ${portal}.`
    },
    {
      q: 'Is an Electrical Supervisor Certificate mandatory to get a Contractor License?',
      a: 'Yes. Under Central Electricity Authority (CEA) safety regulations and state licensing board rules, a firm must employ at least one certified Supervisor Certificate of Competency (SCC) holder and licensed wiremen with exclusive employment undertakings.'
    },
    {
      q: `Where do testing instruments (Megger & Earth Tester) need to be tested in ${stateData.name}?`,
      a: labNote
    },
    {
      q: 'How long does it take to obtain the Electrical Contractor License?',
      a: `Once KYC documents, technical staff undertakings, instrument calibration reports, and bank solvency certificates are submitted via ${portal}, scrutiny and license grant typically take 20 to 30 working days.`
    },
    {
      q: 'Can Bizforgex assist if we do not yet have calibrated tools or complete paperwork?',
      a: `Yes! Bizforgex handles end-to-end documentation in ${stateData.name}: staffing eligibility review, NABL/State lab calibration coordination, notarized affidavits, treasury challan payment, and inspectorate follow-up.`
    }
  ];

  return (
    <section id="odisha-electrical-license" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Badge & Quick State Selector */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Zap className="w-4 h-4 text-amber-600" />
            <span>State Regulatory Approval • {stateData.name} Electrical Board</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C37] tracking-tight">
            {stateData.name} Electrical Contractor License
          </h2>
          <p className="text-slate-600 mt-4 text-base sm:text-lg leading-relaxed">
            Get your Class MV / HT / EHT Electrical Contractor License issued by <strong>{authorityShort}</strong> with zero rejection risk.
          </p>

          {/* Featured State Switcher for Electrical Licenses */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
            {featuredStates.map((code) => {
              const st = ALL_INDIAN_STATES.find((s) => s.code === code);
              if (!st) return null;
              return (
                <a
                  key={st.code}
                  href={`/electrical-contractor-license/${st.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onStateChange(st.code, 'electrical-contractor-license');
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                    activeStateCode === st.code
                      ? 'bg-[#0A1C37] text-white border-[#0A1C37] shadow-sm'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {st.name}
                </a>
              );
            })}
          </div>
        </div>

        {/* Highlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm flex items-start space-x-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100/70 text-[#027D9B] flex items-center justify-center flex-shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Governing Authority</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                <strong>{authorityShort}</strong> ({portal}).
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm flex items-start space-x-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100/70 text-emerald-600 flex items-center justify-center flex-shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">License Validity</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Standard <strong>{validity}</strong> across {stateData.name} with hassle-free renewal & endorsement support.
              </p>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm flex items-start space-x-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-100/70 text-indigo-600 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Tender Eligibility</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Mandatory for bidding on <strong>{utilities}</strong>.
              </p>
            </div>
          </div>
        </div>

        {/* License Classes & Voltage Categories */}
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 mb-8 gap-4">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Choose Your Contractor License Class ({stateData.name})</h3>
              <p className="text-sm text-slate-500 mt-1">Select your voltage capacity to inspect staff mandates and transparent pricing.</p>
            </div>
            
            <div className="inline-flex p-1.5 bg-slate-100 rounded-xl border border-slate-200">
              {(['MV', 'HT', 'EHT'] as const).map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setSelectedClass(tier)}
                  className={`px-5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    selectedClass === tier
                      ? 'bg-[#027D9B] text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Class {tier}
                </button>
              ))}
            </div>
          </div>

          {licenseTiers
            .filter((t) => t.id === selectedClass)
            .map((tier) => (
              <div key={tier.id} className="bg-gradient-to-br from-slate-900 via-[#0A1C37] to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-6">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/20 text-sky-300 text-xs font-bold border border-sky-400/30">
                      <Zap className="w-3.5 h-3.5" />
                      <span>Voltage Rating: {tier.voltage}</span>
                    </div>

                    <h4 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                      {tier.title}
                    </h4>

                    <div className="space-y-3 text-slate-300 text-sm">
                      <div className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span><strong>Staff Requirements:</strong> {tier.staffReq}</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span><strong>Mandatory Testing Equipment:</strong> {tier.instruments}</span>
                      </div>
                      <div className="flex items-start space-x-3">
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span><strong>Eligible Projects:</strong> {tier.idealFor}</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-4 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-center space-y-4">
                    <div>
                      <p className="text-xs text-sky-200 uppercase font-semibold">Bizforgex Professional Assistance</p>
                      <p className="text-3xl font-black text-white mt-1">{tier.consultingFee}</p>
                      <p className="text-[11px] text-slate-300 mt-1">Govt Fee: {tier.govtFee} (At Actuals)</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenConsultation(`${stateData.name} Electrical License - Class ${tier.id}`)}
                      className="w-full py-3.5 px-6 rounded-xl font-bold bg-[#027D9B] hover:bg-sky-500 text-white transition-all shadow-lg flex items-center justify-center space-x-2 text-sm cursor-pointer"
                    >
                      <span>Apply for Class {tier.id}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <a
                      href={`https://wa.me/918920544114?text=${encodeURIComponent(`Hi Bizforgex, I need assistance with ${stateData.name} Electrical Contractor License (Class ${tier.id}).`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-semibold"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>Speak with {stateData.name} Licensing Expert</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Mandatory Checklist */}
        <div className="bg-slate-50 rounded-3xl p-8 sm:p-10 border border-slate-200 mb-16">
          <h3 className="text-2xl font-bold text-[#0A1C37] mb-6">
            Essential Documents Required for {stateData.name} Electrical Filing
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center space-x-2 text-[#027D9B] font-bold text-sm">
                <FileText className="w-4 h-4" />
                <span>1. Business & Trade Proof</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Certificate of Incorporation / Partnership Deed / Trade License specifying Electrical Contractor work, plus registered office utility proof.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center space-x-2 text-[#027D9B] font-bold text-sm">
                <FileText className="w-4 h-4" />
                <span>2. Tax & Bank Solvency</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Firm PAN Card, active GST Registration Certificate, and Bank Solvency Certificate from a scheduled bank in {stateData.name}.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center space-x-2 text-[#027D9B] font-bold text-sm">
                <FileText className="w-4 h-4" />
                <span>3. Supervisor & Wireman Permits</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Valid Supervisor Competency Certificate (SCC) and Workman Permits recognized by {stateData.electricalBoard}.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center space-x-2 text-[#027D9B] font-bold text-sm">
                <FileText className="w-4 h-4" />
                <span>4. Employment Undertakings</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Signed non-conflict declaration affidavits confirming technical staff are employed full-time and not mapped elsewhere.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center space-x-2 text-[#027D9B] font-bold text-sm">
                <FileText className="w-4 h-4" />
                <span>5. Instrument Purchase Invoices</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Tax invoices for Earth Resistance Tester, Insulation Megger, Multimeters, safety belts, and industrial rubber gloves.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center space-x-2 text-[#027D9B] font-bold text-sm">
                <FileText className="w-4 h-4" />
                <span>6. Calibration & Lab Reports</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {labNote}
              </p>
            </div>
          </div>
        </div>

        {/* Step-by-Step Working Process */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl font-bold text-[#0A1C37]">How Bizforgex Obtains Your {stateData.name} License</h3>
            <p className="text-slate-600 text-sm mt-1">4-step streamlined facilitation with state electrical authorities</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-[#027D9B] font-black text-sm flex items-center justify-center mx-auto">1</div>
              <h4 className="font-bold text-slate-900 text-sm">Eligibility & Staff Verification</h4>
              <p className="text-xs text-slate-500">We inspect supervisor certificates and wireman permits to satisfy {stateData.name} board quotas.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-[#027D9B] font-black text-sm flex items-center justify-center mx-auto">2</div>
              <h4 className="font-bold text-slate-900 text-sm">Instrument & Lab Testing</h4>
              <p className="text-xs text-slate-500">Coordination for instrument calibration and test report issuance from accredited testing laboratories.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-[#027D9B] font-black text-sm flex items-center justify-center mx-auto">3</div>
              <h4 className="font-bold text-slate-900 text-sm">Online Portal & Challan Filing</h4>
              <p className="text-xs text-slate-500">Complete submission on {portal} with statutory treasury challan receipts.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 font-black text-sm flex items-center justify-center mx-auto">4</div>
              <h4 className="font-bold text-slate-900 text-sm">Inspection & License Grant</h4>
              <p className="text-xs text-slate-500">Liaison with the Electrical Inspectorate for verification and dispatch of your Contractor License.</p>
            </div>
          </div>
        </div>

        {/* FAQs Section */}
        <div className="max-w-3xl mx-auto mb-14">
          <h3 className="text-2xl font-bold text-[#0A1C37] text-center mb-6">
            {stateData.name} Electrical License FAQs
          </h3>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50">
                <button
                  type="button"
                  aria-expanded={activeFaq === index}
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full text-left p-4.5 font-bold text-slate-800 text-sm flex items-center justify-between hover:bg-slate-100 transition-colors cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <span className="text-lg text-[#027D9B] ml-2 font-black">{activeFaq === index ? '−' : '+'}</span>
                </button>
                {activeFaq === index && (
                  <div className="p-4.5 pt-0 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60 bg-white">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Banner */}
        <div className="bg-gradient-to-r from-[#027D9B] to-[#0A1C37] rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between shadow-xl gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Ready to Apply for your {stateData.name} Electrical License?
            </h3>
            <p className="text-sky-200 text-sm max-w-xl">
              Talk directly to our licensing and compliance team for documentation review, instrument testing, and fast-track portal submission.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={() => onOpenConsultation(`${stateData.name} Electrical Contractor License`)}
              className="px-6 py-3.5 rounded-xl font-bold bg-white text-[#0A1C37] hover:bg-slate-100 transition-all shadow-md text-sm cursor-pointer whitespace-nowrap"
            >
              Get Free Eligibility Check
            </button>
            <a
              href={`https://wa.me/918920544114?text=${encodeURIComponent(`Hi Bizforgex, I want to apply for an Electrical Contractor License in ${stateData.name}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-xl font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md text-sm flex items-center justify-center space-x-2 whitespace-nowrap"
            >
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
