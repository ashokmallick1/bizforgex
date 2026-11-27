import { useEffect } from 'react';
import { X, ShieldCheck, FileText, RefreshCw } from 'lucide-react';

export type LegalPolicyType = 'privacy' | 'terms' | 'refund' | null;

interface LegalPolicyModalProps {
  policy: LegalPolicyType;
  onClose: () => void;
}

const POLICIES: Record<Exclude<LegalPolicyType, null>, { title: string; updated: string; sections: { heading: string; body: string }[] }> = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Last Updated: November 2026',
    sections: [
      {
        heading: '1. Information We Collect',
        body: 'Bizforgex collects only the information necessary to prepare and file statutory business registrations, licenses, and tax returns—including applicant name, contact number, email address, city/state, and KYC documents voluntarily shared during onboarding.'
      },
      {
        heading: '2. Purpose & Confidentiality',
        body: 'Your KYC and business documents are used strictly for filings with authorized Indian regulatory portals (MCA, GSTN, IP India, FoSCoS, DGFT, and State Electrical Licensing Boards). We never sell, rent, or distribute client contact data to third-party telemarketers.'
      },
      {
        heading: '3. Data Protection & Retention',
        body: 'All transmissions occur over TLS-encrypted channels. You may request deletion or export of stored inquiry records at any time by writing to support@bizforgex.com.'
      }
    ]
  },
  terms: {
    title: 'Terms & Conditions',
    updated: 'Last Updated: November 2026',
    sections: [
      {
        heading: '1. Nature of Platform',
        body: 'Bizforgex is an independent private legal-tech and corporate compliance facilitation platform operated from Bhubaneswar, Odisha. We are not affiliated with the Ministry of Corporate Affairs (MCA), ELBO, or any government department.'
      },
      {
        heading: '2. Turnaround Times & Statutory Approvals',
        body: 'Estimated processing timelines (e.g., 7–10 working days for Company Incorporation or 20–30 days for State Electrical Contractor Licenses) depend on accurate client documentation and official processing times of government authorities.'
      },
      {
        heading: '3. Pricing & Government Fees',
        body: 'Displayed starting prices represent professional consultation charges unless itemized in our Cost Estimator. Official government challans, state stamp duties, and laboratory testing fees are payable at actuals.'
      }
    ]
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    updated: 'Last Updated: November 2026',
    sections: [
      {
        heading: '1. Pre-Filing Cancellation',
        body: 'If you cancel an order before our CA/CS executive begins drafting documents or submitting an application on a government portal, 100% of the professional fee is eligible for refund within 5–7 business days.'
      },
      {
        heading: '2. Government Fees & Stamp Duty',
        body: 'Statutory fees, MCA/GRIPS challans, DSC token charges, or laboratory calibration fees already remitted to government portals or third-party authorities are non-refundable.'
      },
      {
        heading: '3. Dispute Resolution',
        body: 'For any service escalation or refund request, reach our compliance desk at support@bizforgex.com or +91 89205 44114 with your inquiry reference.'
      }
    ]
  }
};

export const LegalPolicyModal = ({ policy, onClose }: LegalPolicyModalProps) => {
  useEffect(() => {
    if (!policy) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [policy, onClose]);

  if (!policy) return null;

  const content = POLICIES[policy];
  const Icon = policy === 'privacy' ? ShieldCheck : policy === 'terms' ? FileText : RefreshCw;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-policy-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 relative text-slate-800">
        <button
          onClick={onClose}
          aria-label="Close legal policy"
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#027D9B] flex items-center justify-center">
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h3 id="legal-policy-title" className="text-xl font-extrabold text-slate-900">
              {content.title}
            </h3>
            <p className="text-xs text-slate-500">{content.updated}</p>
          </div>
        </div>

        <div className="space-y-4 pt-2 border-t border-slate-100">
          {content.sections.map((sec, idx) => (
            <div key={idx} className="space-y-1">
              <h4 className="font-bold text-sm text-slate-900">{sec.heading}</h4>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{sec.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-[#027D9B] hover:bg-[#0A1C37] transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
