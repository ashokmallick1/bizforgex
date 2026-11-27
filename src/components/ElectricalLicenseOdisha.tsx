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

interface ElectricalLicenseOdishaProps {
  onOpenConsultation: (serviceTitle?: string) => void;
}

export const ElectricalLicenseOdisha = ({ onOpenConsultation }: ElectricalLicenseOdishaProps) => {
  const [selectedClass, setSelectedClass] = useState<'MV' | 'HT' | 'EHT'>('MV');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const licenseTiers = [
    {
      id: 'MV',
      title: 'Medium Voltage (MV) Contractor License',
      voltage: 'Up to 650 Volts',
      govtFee: '₹2,500 - ₹5,000 / 3 yrs',
      consultingFee: '₹8,499*',
      staffReq: 'At least 1 SCC Holder (Medium Voltage) + 2 Certified Wiremen (with ELBO permits)',
      instruments: 'Earth Tester, 500V/1000V Megger (Insulation Tester), Multimeter, Discharge Rods, Rubber Gloves (Tested as per ISS 4770)',
      idealFor: 'Residential complexes, commercial buildings, retail electrification, street lighting, small industrial wiring'
    },
    {
      id: 'HT',
      title: 'High Tension (HT) Contractor License',
      voltage: 'Up to 33,000 Volts (33 kV)',
      govtFee: '₹6,000 - ₹10,000 / 3 yrs',
      consultingFee: '₹14,999*',
      staffReq: 'At least 1 High Voltage SCC Holder + 1 MV Supervisor + 3-4 Certified Wiremen/Linemen',
      instruments: '5kV Megger, Earth Tester, Phase Sequence Indicator, Tong Tester, Calibrated HV testing gear with STL Bhubaneswar Certificate',
      idealFor: 'Distribution substations, industrial plants, solar PV plants, transmission lines, government CPWD/PWD tenders'
    },
    {
      id: 'EHT',
      title: 'Extra High Tension (EHT) License',
      voltage: 'Above 33 kV (132 kV / 220 kV+)',
      govtFee: '₹15,000+ / 3 yrs',
      consultingFee: '₹24,999*',
      staffReq: 'EHT Supervisor with Degree/Diploma in Electrical Engineering + Team of licensed linemen/cable jointers',
      instruments: 'Comprehensive high-voltage diagnostic lab instruments with active calibration from recognized test laboratories',
      idealFor: 'Heavy grid substations (OPTCL / GRIDCO), power plants, large manufacturing units, cross-state transmission networks'
    }
  ];

  const faqs = [
    {
      q: 'Who issues the Electrical Contractor License in Odisha?',
      a: 'The Electrical Licensing Board, Odisha (ELBO), operating under the Engineer-in-Chief (Electricity)-cum-Principal Chief Electrical Inspector, Department of Energy, Government of Odisha (Headquartered at Bhubaneswar), issues and regulates all electrical contractor licenses and supervisor competency certificates.'
    },
    {
      q: 'Is an Electrical Supervisor Certificate mandatory to get a Contractor License?',
      a: 'Yes. Under ELBO regulations and Central Electricity Authority (CEA) guidelines, an electrical contractor firm cannot operate without employing at least one certified Supervisor Certificate of Competency (SCC) holder and certified wiremen on full-time terms with exclusive non-conflict undertakings.'
    },
    {
      q: 'Where do testing instruments (Megger & Earth Tester) need to be tested?',
      a: 'Testing instruments must possess active calibration and test certificates. In Odisha, testing is conducted at the State Testing Laboratory (STL), Bhubaneswar, or NABL-accredited laboratories, confirming compliance with relevant Indian Standards (ISS).'
    },
    {
      q: 'How long does it take to obtain the ELBO Electrical Contractor License?',
      a: 'Once all documents, employee undertakings, instrument calibration reports, and bank solvency/safety certificates are assembled and filed on the eicelectricityodisha.nic.in portal, scrutiny and issuance typically take 20 to 30 working days.'
    },
    {
      q: 'Can Bizforgex help if we do not currently have qualified supervisors or calibrated tools?',
      a: 'Yes! Bizforgex assists you with complete liaison: staffing compliance guidance, instrument sourcing & calibration coordination with test laboratories, drafting notarized undertakings, and end-to-end portal submission with ELBO.'
    }
  ];

  return (
    <section id="odisha-electrical-license" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header Badge */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase tracking-wider mb-3">
            <Zap className="w-4 h-4 text-amber-600" />
            <span>State Regulatory Approval • Odisha ELBO</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1C37] tracking-tight">
            Odisha Electrical Contractor License <span className="text-[#027D9B]">(ELBO)</span>
          </h2>
          <p className="text-slate-600 mt-4 text-base sm:text-lg leading-relaxed">
            Get your Class MV, HT, or EHT Electrical Contractor License issued by the <strong>Electrical Licensing Board, Odisha (Department of Energy, Bhubaneswar)</strong> with zero application rejection risk.
          </p>
        </div>

        {/* Highlight Grid (Key Authority & Requirements) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm flex items-start space-x-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100/70 text-[#027D9B] flex items-center justify-center flex-shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Governing Authority</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Engineer-in-Chief-cum-Principal Chief Electrical Inspector, <strong>ELBO Bhubaneswar, Odisha</strong>.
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
                Standard <strong>3 Years Validity</strong> across Odisha with hassle-free annual renewal & endorsement support.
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
                Mandatory for bidding on <strong>TPCODL, TPNODL, TPSODL, TPWODL, OPTCL</strong>, and government PWD contracts.
              </p>
            </div>
          </div>
        </div>

        {/* License Classes & Voltage Categories */}
        <div className="mb-16">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-slate-200 mb-8 gap-4">
            <div>
              <h3 className="text-2xl font-bold text-slate-900">Choose Your Contractor License Class</h3>
              <p className="text-sm text-slate-500 mt-1">Select your voltage capacity to inspect requirements and transparent pricing.</p>
            </div>
            
            <div className="inline-flex p-1.5 bg-slate-100 rounded-xl border border-slate-200">
              {(['MV', 'HT', 'EHT'] as const).map((tier) => (
                <button
                  key={tier}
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

          {/* Detailed Tier Display */}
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

                    <h4 className="text-3xl font-extrabold text-white tracking-tight">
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
                      onClick={() => onOpenConsultation(`Odisha Electrical License - Class ${tier.id}`)}
                      className="w-full py-3.5 px-6 rounded-xl font-bold bg-[#027D9B] hover:bg-sky-500 text-white transition-all shadow-lg flex items-center justify-center space-x-2 text-sm cursor-pointer"
                    >
                      <span>Apply for Class {tier.id}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <a
                      href="https://wa.me/918920544114?text=Hi%20Bizforgex%2C%20I%20need%20assistance%20with%20Odisha%20Electrical%20Contractor%20License%20(ELBO)."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-xs text-emerald-400 hover:text-emerald-300 font-semibold"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>Speak with Odisha Licensing Expert</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Mandatory Checklist for Odisha ELBO */}
        <div className="bg-slate-50 rounded-3xl p-8 sm:p-10 border border-slate-200 mb-16">
          <h3 className="text-2xl font-bold text-[#0A1C37] mb-6">
            Essential Documents Required for ELBO Odisha Filing
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center space-x-2 text-[#027D9B] font-bold text-sm">
                <FileText className="w-4 h-4" />
                <span>1. Business Establishment Proof</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Certificate of Incorporation / Partnership Deed / MSME Udyam, registered office rent agreement, and commercial electricity bill.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center space-x-2 text-[#027D9B] font-bold text-sm">
                <FileText className="w-4 h-4" />
                <span>2. Tax & Bank Solvency</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Firm PAN Card, active GST Registration Certificate, and Bank Solvency Certificate from a scheduled bank in Odisha.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center space-x-2 text-[#027D9B] font-bold text-sm">
                <FileText className="w-4 h-4" />
                <span>3. Supervisor & Wireman Permits</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Original SCC (Supervisor Competency Certificate) and valid Workman Permits issued by the Electrical Licensing Board, Odisha.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center space-x-2 text-[#027D9B] font-bold text-sm">
                <FileText className="w-4 h-4" />
                <span>4. Employment Undertakings</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Signed non-conflict declaration affidavits confirming staff are employed full-time and not engaged in any other firm.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center space-x-2 text-[#027D9B] font-bold text-sm">
                <FileText className="w-4 h-4" />
                <span>5. Instrument Purchase Invoices</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Invoices for Earth Resistance Tester, Insulation Megger, Multimeters, safety belts, and industrial rubber gloves.
              </p>
            </div>

            <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center space-x-2 text-[#027D9B] font-bold text-sm">
                <FileText className="w-4 h-4" />
                <span>6. Test Certificates (STL Bhubaneswar)</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Valid calibration and laboratory test certificates from State Testing Laboratory (Bhubaneswar) as per Indian Safety Standards.
              </p>
            </div>
          </div>
        </div>

        {/* Step-by-Step Working Process */}
        <div className="mb-16">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl font-bold text-[#0A1C37]">How Bizforgex Obtains Your License</h3>
            <p className="text-slate-600 text-sm mt-1">4-step streamlined facilitation with Odisha state authorities</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-[#027D9B] font-black text-sm flex items-center justify-center mx-auto">1</div>
              <h4 className="font-bold text-slate-900 text-sm">Eligibility & Staff Verification</h4>
              <p className="text-xs text-slate-500">We inspect your supervisor certificates and wireman permits to ensure compliance with ELBO quotas.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-[#027D9B] font-black text-sm flex items-center justify-center mx-auto">2</div>
              <h4 className="font-bold text-slate-900 text-sm">Instrument & STL Testing</h4>
              <p className="text-xs text-slate-500">Coordination for instrument calibration and test report issuance from testing laboratories in Bhubaneswar.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 text-[#027D9B] font-black text-sm flex items-center justify-center mx-auto">3</div>
              <h4 className="font-bold text-slate-900 text-sm">Online ELBO Portal Filing</h4>
              <p className="text-xs text-slate-500">Complete application submission on official government portals with treasury challan fee receipts.</p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 font-black text-sm flex items-center justify-center mx-auto">4</div>
              <h4 className="font-bold text-slate-900 text-sm">Inspection & License Grant</h4>
              <p className="text-xs text-slate-500">Liaison with the Electrical Inspectorate for verification and dispatch of the 3-Year Contractor License.</p>
            </div>
          </div>
        </div>

        {/* FAQs Section */}
        <div className="max-w-3xl mx-auto mb-14">
          <h3 className="text-2xl font-bold text-[#0A1C37] text-center mb-6">
            Frequently Asked Questions
          </h3>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50/50">
                <button
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                  className="w-full text-left p-4.5 font-bold text-slate-800 text-sm flex items-center justify-between hover:bg-slate-100 transition-colors"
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
              Ready to Apply for your Odisha Electrical License?
            </h3>
            <p className="text-sky-200 text-sm max-w-xl">
              Talk directly to our Bhubaneswar legal and compliance team for documentation review, instrument testing, and fast-track submission.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => onOpenConsultation('Odisha Electrical Contractor License (ELBO)')}
              className="px-6 py-3.5 rounded-xl font-bold bg-white text-[#0A1C37] hover:bg-slate-100 transition-all shadow-md text-sm cursor-pointer whitespace-nowrap"
            >
              Get Free Eligibility Check
            </button>
            <a
              href="https://wa.me/918920544114?text=Hi%20Bizforgex%2C%20I%20want%20to%20apply%20for%20Electrical%20Contractor%20License%20in%20Odisha."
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
