import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';
import type { LegalPolicyType } from './LegalPolicyModal';

interface FooterProps {
  onOpenConsultation: (service?: string) => void;
  onOpenPolicy: (policy: Exclude<LegalPolicyType, null>) => void;
  onSelectState: (code: string) => void;
  onOpenAcademy: () => void;
  onNavigateSection: (hashId?: string) => void;
}

const COPYRIGHT_YEAR = new Date().getFullYear();

export const Footer = ({ onOpenConsultation, onOpenPolicy, onSelectState, onOpenAcademy, onNavigateSection }: FooterProps) => {
  return (
    <footer className="bg-[#0A1C37] text-slate-300 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 border-b border-slate-800 pb-12">
          
          {/* Column 1: Company Profile & Contacts */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#027D9B] to-sky-400 flex items-center justify-center text-white font-black text-xl shadow-md">
                B
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                BIZFORGE<span className="text-[#027D9B]">X</span>
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Bizforgex is a trusted Pan-India business compliance and licensing platform, helping startups, electrical contractors, MSMEs, and enterprises simplify registrations across all 28 states & 8 UTs.
            </p>

            <div className="space-y-2.5 pt-2 text-xs">
              <div className="flex items-start space-x-2 text-slate-400">
                <MapPin className="w-4 h-4 text-[#027D9B] flex-shrink-0 mt-0.5" />
                <span>Madhusudan Nagar / Saheed Nagar, Bhubaneswar, Odisha 751007</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-400">
                <Mail className="w-4 h-4 text-[#027D9B] flex-shrink-0" />
                <a href="mailto:support@bizforgex.com" className="hover:text-white">support@bizforgex.com</a>
              </div>
              <div className="flex items-center space-x-2 text-slate-400">
                <Phone className="w-4 h-4 text-[#027D9B] flex-shrink-0" />
                <a href="tel:+918920544114" className="hover:text-white">+91 89205 44114</a>
              </div>
            </div>

            <div className="pt-2">
              <h4 className="text-white text-xs font-bold uppercase tracking-wider mb-2">Follow Us</h4>
              <div className="flex items-center space-x-2">
                <a href="https://www.facebook.com/bizforzex" target="_blank" rel="noopener noreferrer" aria-label="Bizforgex Facebook" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center text-white text-xs font-bold transition-colors">
                  FB
                </a>
                <a href="https://www.instagram.com/bizforgex" target="_blank" rel="noopener noreferrer" aria-label="Bizforgex Instagram" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-pink-600 flex items-center justify-center text-white text-xs font-bold transition-colors">
                  IG
                </a>
                <a href="https://www.youtube.com/@bizforgex" target="_blank" rel="noopener noreferrer" aria-label="Bizforgex YouTube" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-red-600 flex items-center justify-center text-white text-xs font-bold transition-colors">
                  YT
                </a>
                <a href="https://wa.me/918920544114" target="_blank" rel="noopener noreferrer" aria-label="Bizforgex WhatsApp" className="w-8 h-8 rounded-full bg-slate-800 hover:bg-emerald-600 flex items-center justify-center text-white transition-colors">
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Our Services */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-[#027D9B] pl-2">
              Our Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><button type="button" onClick={() => onOpenConsultation('Company Registration')} className="hover:text-white transition-colors cursor-pointer">Company Registration</button></li>
              <li><button type="button" onClick={() => onOpenConsultation('LLP Registration')} className="hover:text-white transition-colors cursor-pointer">LLP Registration</button></li>
              <li><button type="button" onClick={() => onOpenConsultation('Partnership Firm')} className="hover:text-white transition-colors cursor-pointer">Partnership Firm</button></li>
              <li><button type="button" onClick={() => onOpenConsultation('Proprietorship Registration')} className="hover:text-white transition-colors cursor-pointer">Proprietorship Registration</button></li>
              <li><button type="button" onClick={() => onOpenConsultation('Startup India Registration')} className="hover:text-white transition-colors cursor-pointer">Startup India Registration</button></li>
              <li><button type="button" onClick={() => onOpenConsultation('MSME Udyam Registration')} className="hover:text-white transition-colors cursor-pointer">MSME Udyam Registration</button></li>
              <li><button type="button" onClick={() => onOpenConsultation('GST Registration')} className="hover:text-white transition-colors cursor-pointer">GST Registration</button></li>
              <li><button type="button" onClick={() => onOpenConsultation('GEM Portal Registration')} className="hover:text-white transition-colors cursor-pointer">GeM Registration</button></li>
            </ul>
          </div>

          {/* Column 3: Licenses & Compliance */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-[#027D9B] pl-2">
              Licenses & State Desks
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href="#odisha-electrical-license" onClick={() => onSelectState('OD')} className="hover:text-white transition-colors">
                  Odisha Electrical License (ELBO)
                </a>
              </li>
              <li>
                <a href="#odisha-electrical-license" onClick={() => onSelectState('WB')} className="hover:text-white transition-colors">
                  West Bengal Electrical License
                </a>
              </li>
              <li><button type="button" onClick={() => onOpenConsultation('BIS Certification')} className="hover:text-white transition-colors cursor-pointer">BIS Certification & ISI Mark</button></li>
              <li><button type="button" onClick={() => onOpenConsultation('FSSAI License')} className="hover:text-white transition-colors cursor-pointer">FSSAI Food License</button></li>
              <li><button type="button" onClick={() => onOpenConsultation('Import Export (IEC)')} className="hover:text-white transition-colors cursor-pointer">Import Export (IEC)</button></li>
              <li><button type="button" onClick={() => onOpenConsultation('PSARA License Registration')} className="hover:text-white transition-colors cursor-pointer">PSARA Security License</button></li>
              <li><button type="button" onClick={() => onOpenConsultation('Trademark Registration')} className="hover:text-white transition-colors cursor-pointer">Trademark Registration</button></li>
              <li><button type="button" onClick={() => onOpenConsultation('CE & ISO Certification')} className="hover:text-white transition-colors cursor-pointer">CE & ISO Certification</button></li>
            </ul>
          </div>

          {/* Column 4: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4 border-l-2 border-[#027D9B] pl-2">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="/" onClick={(e) => { e.preventDefault(); onNavigateSection(); }} className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#why-us" onClick={(e) => { e.preventDefault(); onNavigateSection('why-us'); }} className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#pan-india-compliance" onClick={(e) => { e.preventDefault(); onNavigateSection('pan-india-compliance'); }} className="hover:text-white transition-colors">Pan-India State Directory</a></li>
              <li><a href="#cost-estimator" onClick={(e) => { e.preventDefault(); onNavigateSection('cost-estimator'); }} className="hover:text-white transition-colors">Fee & Stamp Duty Calculator</a></li>
              <li><a href="#faq" onClick={(e) => { e.preventDefault(); onNavigateSection('faq'); }} className="hover:text-white transition-colors">FAQs</a></li>
              <li>
                <a
                  href="/academy"
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenAcademy();
                  }}
                  className="text-amber-300 hover:text-white font-semibold transition-colors"
                >
                  Employee Training Center (Simulators)
                </a>
              </li>
              <li><button type="button" onClick={() => onOpenConsultation()} className="hover:text-white transition-colors cursor-pointer">Contact Us</button></li>
              <li><button type="button" onClick={() => onOpenPolicy('privacy')} className="hover:text-white transition-colors cursor-pointer">Privacy Policy</button></li>
              <li><button type="button" onClick={() => onOpenPolicy('terms')} className="hover:text-white transition-colors cursor-pointer">Terms & Conditions</button></li>
              <li><button type="button" onClick={() => onOpenPolicy('refund')} className="hover:text-white transition-colors cursor-pointer">Refund Policy</button></li>
            </ul>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {COPYRIGHT_YEAR} Bizforgex. All Rights Reserved.</p>
          <p className="text-[11px] text-slate-500 text-center sm:text-right">
            Bizforgex is a private legal-tech platform and is not affiliated with the Ministry of Corporate Affairs (MCA), ELBO, or any government body.
          </p>
        </div>

      </div>
    </footer>
  );
};
