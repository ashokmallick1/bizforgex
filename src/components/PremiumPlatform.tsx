import { BarChart2, ShieldCheck, Users, FileText, Settings, Award, Globe, Zap } from 'lucide-react';

interface PremiumPlatformProps {
  onOpenConsultation: () => void;
}

export const PremiumPlatform = ({ onOpenConsultation }: PremiumPlatformProps) => {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column */}
          <div className="lg:col-span-4 space-y-6">
            <span className="text-xs font-bold text-[#027D9B] tracking-wider uppercase bg-blue-50 border border-blue-200 px-3 py-1 rounded-full">
              Overview
            </span>

            <h2 className="text-3xl font-black text-[#0A1C37] tracking-tight leading-tight">
              Premium Business Management Platform
            </h2>

            <div className="text-xs sm:text-sm text-slate-600 space-y-3 leading-relaxed">
              <p>
                <strong>Bizforgex</strong> is a leading business registration and compliance partner serving entrepreneurs, electrical contractors, and enterprises across all 28 Indian states & 8 UTs.
              </p>
              <p>
                From Company Incorporation, State Electrical Contractor Licenses (ELBO, CEI, Directorate of Electricity), Trademark, GST, FSSAI, ISO, and PSARA approvals, our experienced CS/CA professionals execute filings with transparent pricing and timely updates.
              </p>
              <p>
                Focus on winning contracts and growing revenue while our legal-tech desk handles every statutory formality.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenConsultation}
              className="px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-[#027D9B] hover:bg-[#0A1C37] transition-all shadow-sm cursor-pointer"
            >
              Book Consultation
            </button>
          </div>

          {/* 8 Distinct Feature Boxes */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-2.5">
              <div className="flex items-center space-x-2.5 text-[#0A1C37] font-bold text-sm">
                <BarChart2 className="w-4 h-4 text-[#027D9B]" />
                <span>Startup Registration</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                End-to-end Private Limited, LLP, OPC, and DPIIT Startup India incorporation with SPICe+, PAN, TAN, and bank setup across every Indian ROC.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-2.5">
              <div className="flex items-center space-x-2.5 text-[#0A1C37] font-bold text-sm">
                <Zap className="w-4 h-4 text-amber-500" />
                <span>Electrical Contractor Licensing</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Turnkey MV, HT & EHT licensing under Odisha ELBO, West Bengal Directorate of Electricity, Maharashtra CEI, and all state boards with tool calibration liaison.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-2.5">
              <div className="flex items-center space-x-2.5 text-[#0A1C37] font-bold text-sm">
                <Globe className="w-4 h-4 text-[#027D9B]" />
                <span>Environmental Consultancy</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Consent to Establish (CTE) and Consent to Operate (CTO) clearances from State Pollution Control Boards (OSPCB, WBPCB, MPCB, KSPCB).
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-2.5">
              <div className="flex items-center space-x-2.5 text-[#0A1C37] font-bold text-sm">
                <Users className="w-4 h-4 text-[#027D9B]" />
                <span>Taxation & GST Filings</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Same-week GSTIN issuance, monthly GSTR-1 & GSTR-3B reconciliation, TDS returns, and corporate Income Tax filings with zero late-fee stress.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-2.5">
              <div className="flex items-center space-x-2.5 text-[#0A1C37] font-bold text-sm">
                <ShieldCheck className="w-4 h-4 text-[#027D9B]" />
                <span>Regulatory (BIS, CDSCO, ISO)</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                BIS ISI Mark, CRS electronics compliance, CE European Conformity marking, and ISO 9001/14001/27001 certification audits for tender readiness.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-2.5">
              <div className="flex items-center space-x-2.5 text-[#0A1C37] font-bold text-sm">
                <Award className="w-4 h-4 text-[#027D9B]" />
                <span>Sectoral & Municipal Licensing</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Fast-track processing for FSSAI Food Licenses, PSARA Security Agency approvals, IEC Export Codes, Trade Licenses, and Shop & Establishment Acts.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-2.5">
              <div className="flex items-center space-x-2.5 text-[#0A1C37] font-bold text-sm">
                <Settings className="w-4 h-4 text-[#027D9B]" />
                <span>On-Demand CA / CS Retainers</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Dedicated Chartered Accountants and Company Secretaries for annual ROC compliance (AOC-4, MGT-7, DIR-3 KYC), board resolutions, and secretarial audits.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all space-y-2.5">
              <div className="flex items-center space-x-2.5 text-[#0A1C37] font-bold text-sm">
                <FileText className="w-4 h-4 text-[#027D9B]" />
                <span>Intellectual Property & Templates</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                24-hour Trademark ™ filing, Section 9/11 objection replies, copyright registration, plus custom-drafted MoA, AoA, and employment undertakings.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
