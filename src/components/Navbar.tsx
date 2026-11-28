import { useState } from 'react';
import { Mail, MessageSquare, ChevronDown, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: (service?: string) => void;
  onSelectState: (code: string) => void;
  onOpenAcademy: () => void;
  onGoHome: () => void;
  isAcademyActive?: boolean;
}

export const Navbar = ({
  onOpenConsultation,
  onSelectState,
  onOpenAcademy,
  onGoHome,
  isAcademyActive = false
}: NavbarProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const toggleDropdown = (name: string) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const handleServiceClick = (service: string) => {
    setMobileMenuOpen(false);
    onOpenConsultation(service);
  };

  const handleJumpState = (code: string, hash: string) => {
    setMobileMenuOpen(false);
    onSelectState(code);
    setTimeout(() => {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleJumpPanIndia = (e: React.MouseEvent) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (isAcademyActive) onGoHome();
    setTimeout(() => {
      document.getElementById('pan-india-compliance')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-slate-200 text-slate-800">
      {/* Top micro bar */}
      <div className="bg-[#0A1C37] text-slate-300 text-xs py-1.5 px-3 sm:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-2">
          <div className="flex items-center space-x-3 min-w-0">
            <span className="flex items-center space-x-1 truncate">
              <span className="text-[#027D9B] font-bold">Bizforgex</span>
              <span className="hidden sm:inline">— India's Trusted Legal &amp; Compliance Platform</span>
            </span>
            <span className="hidden lg:inline text-slate-600">|</span>
            <a href="mailto:support@bizforgex.com" className="hidden lg:flex items-center space-x-1 hover:text-white transition-colors whitespace-nowrap">
              <Mail className="w-3.5 h-3.5 text-[#027D9B]" />
              <span>support@bizforgex.com</span>
            </a>
          </div>

          <div className="flex items-center space-x-2.5 sm:space-x-4 flex-shrink-0">
            <div className="hidden xs:flex sm:flex items-center space-x-1.5 text-slate-300">
              <a href="https://www.facebook.com/bizforzex" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-blue-400 px-1 font-bold text-[11px] sm:text-xs">
                FB
              </a>
              <span className="text-slate-600">·</span>
              <a href="https://www.instagram.com/bizforgex" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-pink-400 px-1 font-bold text-[11px] sm:text-xs">
                IG
              </a>
              <span className="text-slate-600">·</span>
              <a href="https://www.youtube.com/@bizforgex" target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="hover:text-red-400 px-1 font-bold text-[11px] sm:text-xs">
                YT
              </a>
            </div>
            <span className="hidden sm:inline text-slate-600">|</span>
            <a
              href="https://wa.me/918920544114?text=Hi%20Bizforgex%20Team%2C%20I%20need%20assistance%20with%20company%20registration%20and%20compliance."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-emerald-400 hover:text-emerald-300 font-semibold whitespace-nowrap text-[11px] sm:text-xs"
            >
              <MessageSquare className="w-3.5 h-3.5 flex-shrink-0" />
              <span className="hidden sm:inline">WhatsApp: +91 89205 44114</span>
              <span className="sm:hidden">+91 89205 44114</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Menu */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2">
          
          {/* Brand Logo */}
          <button
            type="button"
            className="flex items-center space-x-2.5 sm:space-x-3 cursor-pointer text-left min-w-0 lg:flex-shrink-0"
            onClick={() => {
              if (isAcademyActive) {
                onGoHome();
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-[#0A1C37] via-[#027D9B] to-sky-500 flex items-center justify-center text-white font-black text-lg sm:text-xl shadow-md flex-shrink-0">
              B
            </div>
            <div className="min-w-0">
              <span className="text-xl sm:text-2xl font-black tracking-tight text-[#0A1C37] block leading-none">
                BIZFORGE<span className="text-[#027D9B]">X</span>
              </span>
              <p className="text-[9px] sm:text-[10px] uppercase tracking-wider font-semibold text-slate-500 truncate mt-0.5">Corporate & Legal Compliance</p>
            </div>
          </button>

          {/* Desktop Mega Nav Links */}
          <nav className="hidden lg:flex items-center space-x-4 xl:space-x-5 text-[13px] font-semibold text-slate-700 whitespace-nowrap">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onGoHome();
              }}
              className={`hover:text-[#0A1C37] transition-colors ${!isAcademyActive ? 'text-[#027D9B]' : ''}`}
            >
              Home
            </a>
            <a
              href="#pan-india-compliance"
              onClick={handleJumpPanIndia}
              className="hover:text-[#027D9B] transition-colors flex items-center space-x-1"
            >
              <span>All 28 States</span>
              <span className="text-[9px] bg-blue-100 text-[#027D9B] px-1.5 py-0.5 rounded font-black">PAN-INDIA</span>
            </a>

            {/* Startup Registration Dropdown */}
            <div className="relative group py-6">
              <button
                type="button"
                aria-haspopup="true"
                className="flex items-center space-x-1 group-hover:text-[#027D9B] focus:text-[#027D9B] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Business Setup</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#027D9B]" />
              </button>
              <div className="absolute top-full left-0 w-64 bg-white border border-slate-200 shadow-xl rounded-xl py-2 hidden group-hover:block group-focus-within:block animate-fade-in z-50">
                <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Business Registration</div>
                <button type="button" onClick={() => onOpenConsultation('LLP Registration')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">LLP Registration</button>
                <button type="button" onClick={() => onOpenConsultation('Company Registration')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">Company Registration</button>
                <button type="button" onClick={() => onOpenConsultation('Company Registration in USA')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">Company Registration in USA</button>
                <button type="button" onClick={() => onOpenConsultation('Company Registration in UAE')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">Company Registration in UAE</button>
                <button type="button" onClick={() => onOpenConsultation('Partnership Firm Registration')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">Partnership Firm Registration</button>
                <button type="button" onClick={() => onOpenConsultation('Proprietorship Registration')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">Proprietorship Registration</button>
                <div className="border-t border-slate-100 my-1"></div>
                <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Government Licenses</div>
                <button type="button" onClick={() => onOpenConsultation('Startup India Registration')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">Startup Registration (DPIIT)</button>
                <button type="button" onClick={() => onOpenConsultation('MSME Registration')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">MSME / Udyam Registration</button>
              </div>
            </div>

            {/* Licenses & Compliance Dropdown */}
            <div className="relative group py-6">
              <button
                type="button"
                aria-haspopup="true"
                className="flex items-center space-x-1 group-hover:text-[#027D9B] focus:text-[#027D9B] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Licenses</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#027D9B]" />
              </button>
              <div className="absolute top-full left-0 w-72 bg-white border border-slate-200 shadow-xl rounded-xl py-2 hidden group-hover:block group-focus-within:block animate-fade-in z-50">
                <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">Electrical Contractor Desks</div>
                <button type="button" onClick={() => handleJumpState('OD', 'odisha-electrical-license')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-[#027D9B] text-xs font-bold cursor-pointer flex items-center justify-between">
                  <span>Odisha Electrical License (ELBO)</span>
                  <span className="text-[10px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-semibold">Odisha</span>
                </button>
                <button type="button" onClick={() => handleJumpState('WB', 'odisha-electrical-license')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-[#027D9B] text-xs font-bold cursor-pointer flex items-center justify-between">
                  <span>West Bengal Electrical License</span>
                  <span className="text-[10px] bg-sky-100 text-sky-800 px-1.5 py-0.5 rounded font-semibold">Kolkata</span>
                </button>
                <div className="border-t border-slate-100 my-1"></div>
                <div className="px-3 py-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider">BIS, Food & Security</div>
                <button type="button" onClick={() => onOpenConsultation('BIS Certification')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">BIS & ISI Mark Certification</button>
                <button type="button" onClick={() => onOpenConsultation('FSSAI Registration')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">FSSAI Food License</button>
                <button type="button" onClick={() => onOpenConsultation('PSARA License Registration')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">PSARA License (Security)</button>
                <button type="button" onClick={() => onOpenConsultation('IEC Registration')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">IEC (Import Export Code)</button>
                <button type="button" onClick={() => onOpenConsultation('Shop and Establishment License')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">Shop & Establishment License</button>
              </div>
            </div>

            {/* Trademark & IP Dropdown */}
            <div className="relative group py-6">
              <button
                type="button"
                aria-haspopup="true"
                className="flex items-center space-x-1 group-hover:text-[#027D9B] focus:text-[#027D9B] transition-colors cursor-pointer"
              >
                <span>Trademark & IP</span>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#027D9B]" />
              </button>
              <div className="absolute top-full left-0 w-60 bg-white border border-slate-200 shadow-xl rounded-xl py-2 hidden group-hover:block group-focus-within:block animate-fade-in z-50">
                <button type="button" onClick={() => onOpenConsultation('Trademark Registration')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">Trademark Registration</button>
                <button type="button" onClick={() => onOpenConsultation('Trademark Objection Reply')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">Trademark Objection Reply</button>
                <button type="button" onClick={() => onOpenConsultation('Logo Registration')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">Logo Registration</button>
                <button type="button" onClick={() => onOpenConsultation('Copyright Registration')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">Copyright Registration</button>
                <button type="button" onClick={() => onOpenConsultation('Patent Filing')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">Patent Filing</button>
              </div>
            </div>

            {/* Tax & Filings Dropdown */}
            <div className="relative group py-6">
              <button
                type="button"
                aria-haspopup="true"
                className="flex items-center space-x-1 group-hover:text-[#027D9B] focus:text-[#027D9B] transition-colors cursor-pointer"
              >
                <span>Tax & Filings</span>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#027D9B]" />
              </button>
              <div className="absolute top-full left-0 w-60 bg-white border border-slate-200 shadow-xl rounded-xl py-2 hidden group-hover:block group-focus-within:block animate-fade-in z-50">
                <button type="button" onClick={() => onOpenConsultation('GST Registration')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">GST Registration</button>
                <button type="button" onClick={() => onOpenConsultation('GST Return Filing')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">GST Return Filing</button>
                <button type="button" onClick={() => onOpenConsultation('Income Tax (ITR) Filing')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">Income Tax (ITR) Filing</button>
                <button type="button" onClick={() => onOpenConsultation('ROC Annual Compliance')} className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 text-xs font-medium cursor-pointer">ROC Annual Compliance</button>
              </div>
            </div>

            <a
              href="/academy"
              onClick={(e) => {
                e.preventDefault();
                onOpenAcademy();
              }}
              className={`px-2.5 py-1.5 rounded-lg border transition-colors flex items-center space-x-1 ${
                isAcademyActive
                  ? 'bg-[#0A1C37] text-white border-[#0A1C37]'
                  : 'bg-amber-50 text-amber-900 border-amber-200 hover:bg-amber-100'
              }`}
            >
              <span>Academy</span>
              <span className="text-[9px] bg-amber-500 text-white px-1 py-0.2 rounded font-black">LAB</span>
            </a>
          </nav>

          {/* Header Action CTA & Mobile Trigger */}
          <div className="flex items-center space-x-1.5 sm:space-x-3 flex-shrink-0">
            <button
              type="button"
              onClick={() => onOpenConsultation()}
              className="px-2.5 sm:px-5 py-2 sm:py-2.5 rounded-lg text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider bg-[#027D9B] hover:bg-[#0A1C37] shadow-sm transition-all flex items-center space-x-1 whitespace-nowrap cursor-pointer"
            >
              <span className="sm:hidden">Call &gt;</span>
              <span className="hidden sm:inline">Schedule a call &gt;</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 lg:hidden focus:outline-none cursor-pointer"
              aria-label="Toggle Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-5 pt-3 pb-6 space-y-3 shadow-xl max-h-[80vh] overflow-y-auto">
          <a
            href="/academy"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onOpenAcademy();
            }}
            className="flex items-center justify-between py-2 text-sm font-bold text-amber-800 bg-amber-50 px-3 rounded-xl border border-amber-200"
          >
            <span>Employee Training Academy</span>
            <span className="text-[10px] bg-amber-500 text-white px-2 py-0.5 rounded font-black">SIMULATORS</span>
          </a>
          <a
            href="#pan-india-compliance"
            onClick={handleJumpPanIndia}
            className="flex items-center justify-between py-2 text-sm font-bold text-[#027D9B]"
          >
            <span>All 28 States & 8 UTs Hub</span>
            <span className="text-[10px] bg-blue-100 px-2 py-0.5 rounded font-black">PAN-INDIA</span>
          </a>

          {/* Section: Startup Registration */}
          <div>
            <button
              type="button"
              onClick={() => toggleDropdown('startup')}
              className="w-full flex items-center justify-between py-2 text-sm font-bold text-slate-800"
            >
              <span>Startup Registration</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'startup' ? 'rotate-180 text-[#027D9B]' : ''}`} />
            </button>
            {openDropdown === 'startup' && (
              <div className="pl-3 space-y-1.5 py-1 text-xs border-l-2 border-[#027D9B] ml-2">
                <button type="button" onClick={() => handleServiceClick('Company Registration')} className="block py-1 text-slate-600 hover:text-[#027D9B]">Company Registration</button>
                <button type="button" onClick={() => handleServiceClick('LLP Registration')} className="block py-1 text-slate-600 hover:text-[#027D9B]">LLP Registration</button>
                <button type="button" onClick={() => handleServiceClick('Partnership Firm')} className="block py-1 text-slate-600 hover:text-[#027D9B]">Partnership Firm</button>
                <button type="button" onClick={() => handleServiceClick('Proprietorship Registration')} className="block py-1 text-slate-600 hover:text-[#027D9B]">Proprietorship Registration</button>
                <button type="button" onClick={() => handleServiceClick('MSME Registration')} className="block py-1 text-slate-600 hover:text-[#027D9B]">MSME Udyam Registration</button>
              </div>
            )}
          </div>

          {/* Section: Licenses & Compliance */}
          <div>
            <button
              type="button"
              onClick={() => toggleDropdown('licenses')}
              className="w-full flex items-center justify-between py-2 text-sm font-bold text-slate-800"
            >
              <span>Licenses & Compliance</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'licenses' ? 'rotate-180 text-[#027D9B]' : ''}`} />
            </button>
            {openDropdown === 'licenses' && (
              <div className="pl-3 space-y-1.5 py-1 text-xs border-l-2 border-[#027D9B] ml-2">
                <button type="button" onClick={() => handleJumpState('OD', 'odisha-electrical-license')} className="block py-1 text-[#027D9B] font-bold">⚡ Odisha Electrical License (ELBO)</button>
                <button type="button" onClick={() => handleJumpState('WB', 'odisha-electrical-license')} className="block py-1 text-[#027D9B] font-bold">⚡ West Bengal Electrical License</button>
                <button type="button" onClick={() => handleServiceClick('FSSAI Registration')} className="block py-1 text-slate-600 hover:text-[#027D9B]">FSSAI Food License</button>
                <button type="button" onClick={() => handleServiceClick('BIS Certification')} className="block py-1 text-slate-600 hover:text-[#027D9B]">BIS & ISI Mark</button>
                <button type="button" onClick={() => handleServiceClick('IEC Registration')} className="block py-1 text-slate-600 hover:text-[#027D9B]">Import Export Code (IEC)</button>
                <button type="button" onClick={() => handleServiceClick('PSARA License Registration')} className="block py-1 text-slate-600 hover:text-[#027D9B]">PSARA Security License</button>
                <button type="button" onClick={() => handleServiceClick('Shop and Establishment License')} className="block py-1 text-slate-600 hover:text-[#027D9B]">Shop & Establishment License</button>
              </div>
            )}
          </div>

          {/* Section: Trademark & IP */}
          <div>
            <button
              type="button"
              onClick={() => toggleDropdown('ip')}
              className="w-full flex items-center justify-between py-2 text-sm font-bold text-slate-800"
            >
              <span>Trademark & IP</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'ip' ? 'rotate-180 text-[#027D9B]' : ''}`} />
            </button>
            {openDropdown === 'ip' && (
              <div className="pl-3 space-y-1.5 py-1 text-xs border-l-2 border-[#027D9B] ml-2">
                <button type="button" onClick={() => handleServiceClick('Trademark Registration')} className="block py-1 text-slate-600 hover:text-[#027D9B]">Trademark Filing (™)</button>
                <button type="button" onClick={() => handleServiceClick('Logo Registration')} className="block py-1 text-slate-600 hover:text-[#027D9B]">Logo Registration</button>
                <button type="button" onClick={() => handleServiceClick('Copyright Registration')} className="block py-1 text-slate-600 hover:text-[#027D9B]">Copyright Registration</button>
                <button type="button" onClick={() => handleServiceClick('Patent Filing')} className="block py-1 text-slate-600 hover:text-[#027D9B]">Patent Filing</button>
              </div>
            )}
          </div>

          {/* Section: Tax & Filings */}
          <div>
            <button
              type="button"
              onClick={() => toggleDropdown('tax')}
              className="w-full flex items-center justify-between py-2 text-sm font-bold text-slate-800"
            >
              <span>Tax & Filings</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'tax' ? 'rotate-180 text-[#027D9B]' : ''}`} />
            </button>
            {openDropdown === 'tax' && (
              <div className="pl-3 space-y-1.5 py-1 text-xs border-l-2 border-[#027D9B] ml-2">
                <button type="button" onClick={() => handleServiceClick('GST Registration')} className="block py-1 text-slate-600 hover:text-[#027D9B]">GST Registration</button>
                <button type="button" onClick={() => handleServiceClick('GST Return Filing')} className="block py-1 text-slate-600 hover:text-[#027D9B]">GST Return Filing</button>
                <button type="button" onClick={() => handleServiceClick('Income Tax (ITR) Filing')} className="block py-1 text-slate-600 hover:text-[#027D9B]">Income Tax (ITR) Filing</button>
                <button type="button" onClick={() => handleServiceClick('ROC Annual Compliance')} className="block py-1 text-slate-600 hover:text-[#027D9B]">ROC Annual Compliance</button>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col space-y-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full py-2.5 rounded-lg text-white font-bold text-xs uppercase tracking-wider bg-[#027D9B] cursor-pointer"
            >
              Book Free Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
