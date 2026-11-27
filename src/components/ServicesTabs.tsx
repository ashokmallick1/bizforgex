import { useState } from 'react';
import { SERVICES } from '../data/servicesData';
import type { ServiceItem } from '../data/servicesData';
import { ArrowRight, BarChart2 } from 'lucide-react';

interface ServicesTabsProps {
  onSelectServiceModal: (service: ServiceItem) => void;
  onOpenConsultation: (serviceTitle?: string) => void;
}

export const ServicesTabs = ({ onSelectServiceModal, onOpenConsultation }: ServicesTabsProps) => {
  const [activeTab, setActiveTab] = useState<'business' | 'gov-reg' | 'gov-lic'>('business');

  const businessCards = [
    {
      id: 'pvt-ltd',
      title: 'Company Registration',
      heading: 'Company Registration in India — Save 50% Today on Professional Services. Avail end-to-end MCA SPICe+ filing from seasoned consultants.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'llp',
      title: 'LLP Registration',
      heading: 'LLP Registration Online — Register a Limited Liability Partnership in just 7 days through a 100% digital process with transparent pricing.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'opc',
      title: 'One Person Company Registration',
      heading: 'Rated 4.8/5 by Entrepreneurs — From ₹1,499 in 5–7 Days. Launch your solo corporate structure with full limited liability shield.',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'partnership',
      title: 'Partnership Firm Registration',
      heading: 'Partnership Firm Registration in India — Custom partnership deed drafting, state stamp duty advisory, and Registrar of Firms (ROF) filing.',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=400&q=80',
    }
  ];

  const govRegCards = [
    {
      id: 'msme',
      title: 'MSME / Udyam Registration',
      heading: 'Get your official Udyam Certificate effortlessly to unlock collateral-free loans, tender preferences, and government subsidies.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'iec',
      title: 'IEC Registration',
      heading: 'Import Export Code (DGFT) Registration — Scale your business globally with fast PAN-based IEC & ICEGATE onboarding.',
      image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'fssai',
      title: 'FSSAI Registration',
      heading: 'FSSAI Food License — Same-day FoSCoS filing for Basic, State, and Central licenses for restaurants, cloud kitchens, and FMCG units.',
      image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'epf',
      title: 'EPF Registration',
      heading: 'Employer EPFO Registration Online — Complete Shram Suvidha setup, DSC integration, and monthly ECR compliance guidance.',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=400&q=80',
    }
  ];

  const govLicCards = [
    {
      id: 'odisha-electrical-license',
      title: 'Electrical Contractor License',
      heading: 'State Electrical Contractor License (ELBO Odisha, West Bengal Directorate of Electricity, CEI Maharashtra) with STL/NABL calibration support.',
      image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'shop-act',
      title: 'Shop & Establishment License',
      heading: 'Commercial Shop & Establishment (Gumasta) registration across all Indian states for offices, retail stores, and warehouses.',
      image: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'psara',
      title: 'PSARA License',
      heading: 'Private Security Agency (PSARA) licensing across all 28 states including training institute MOUs and police verification coordination.',
      image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'ce-iso',
      title: 'CE & ISO Certification',
      heading: 'Fast-track CE Marking and ISO 9001/14001/27001 quality audits to qualify for government tenders and global exports.',
      image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80',
    }
  ];

  const currentCards = activeTab === 'business' ? businessCards : activeTab === 'gov-reg' ? govRegCards : govLicCards;

  return (
    <section id="services-tabs" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0A1C37] tracking-tight">
            Legal Help Across Wide Range of Services
          </h2>
          <div className="w-20 h-1 bg-[#027D9B] mx-auto my-4 rounded-full"></div>
          <h3 className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
            Bizforgex empowers entrepreneurs, contractors, and enterprises with Company Registration, State Electrical Licenses, Government Approvals, Tax Compliance, Trademark Registration, and ISO Certification across India.
          </h3>
        </div>

        {/* Tab Buttons */}
        <div className="flex justify-center mb-10 overflow-x-auto px-2 scrollbar-none">
          <div className="inline-flex p-1 sm:p-1.5 bg-slate-100 rounded-2xl border border-slate-200 shadow-inner max-w-full">
            <button
              type="button"
              onClick={() => setActiveTab('business')}
              className={`px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'business'
                  ? 'bg-[#027D9B] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Business Registration
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('gov-reg')}
              className={`px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'gov-reg'
                  ? 'bg-[#027D9B] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Government Registration
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('gov-lic')}
              className={`px-3.5 sm:px-6 py-2.5 sm:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'gov-lic'
                  ? 'bg-[#027D9B] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Government Licenses
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentCards.map((card) => {
            const fullService = SERVICES.find((s) => s.id === card.id);
            return (
              <div
                key={card.id}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  <div className="h-44 overflow-hidden relative bg-slate-100">
                    <img
                      src={card.image}
                      alt={card.title}
                      loading="lazy"
                      width={400}
                      height={240}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="p-5">
                    <div className="flex items-center space-x-2 text-[#027D9B] font-bold text-xs uppercase tracking-wide mb-2">
                      <BarChart2 className="w-4 h-4 text-[#027D9B] flex-shrink-0" />
                      <span>{card.title}</span>
                    </div>

                    <p className="text-xs text-slate-700 leading-relaxed line-clamp-4">
                      {card.heading}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    type="button"
                    onClick={() => {
                      if (fullService) {
                        onSelectServiceModal(fullService);
                      } else {
                        onOpenConsultation(card.title);
                      }
                    }}
                    className="w-full py-2.5 px-4 rounded-xl font-bold text-xs text-[#027D9B] bg-slate-50 hover:bg-[#027D9B] hover:text-white border border-slate-200 hover:border-[#027D9B] transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                  >
                    <span>Explore & Apply</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
