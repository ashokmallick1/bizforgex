import { lazy, Suspense, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PremiumPlatform } from './components/PremiumPlatform';
import { ServicesTabs } from './components/ServicesTabs';
import { PanIndiaStateExplorer } from './components/PanIndiaStateExplorer';
import { ElectricalLicenseOdisha } from './components/ElectricalLicenseOdisha';
import { CostEstimator } from './components/CostEstimator';
import { Process } from './components/Process';
import { WhyUs } from './components/WhyUs';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { ConsultationModal } from './components/ConsultationModal';

const TrainingAcademy = lazy(() =>
  import('./components/academy/TrainingAcademy').then((m) => ({ default: m.TrainingAcademy }))
);
import { LegalPolicyModal } from './components/LegalPolicyModal';
import type { LegalPolicyType } from './components/LegalPolicyModal';
import { SERVICES } from './data/servicesData';
import type { ServiceItem } from './data/servicesData';
import { ALL_INDIAN_STATES } from './data/stateComplianceData';
import { MessageSquare } from 'lucide-react';

function resolveInitialStateFromLocation(): string {
  if (typeof window === 'undefined') return 'OD';
  const urlParams = new URLSearchParams(window.location.search);
  const queryParam = urlParams.get('state');
  if (queryParam) {
    const matched = ALL_INDIAN_STATES.find(
      (s) =>
        s.code.toLowerCase() === queryParam.toLowerCase() ||
        s.slug.toLowerCase() === queryParam.toLowerCase() ||
        s.name.toLowerCase() === queryParam.toLowerCase()
    );
    if (matched) return matched.code;
  }

  const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (path) {
    const segments = path.split('/');
    const slugCandidate = segments[segments.length - 1];
    const matched = ALL_INDIAN_STATES.find(
      (s) => s.slug === slugCandidate || s.code.toLowerCase() === slugCandidate
    );
    if (matched) return matched.code;
  }

  return 'OD';
}

function resolveIsAcademyRoute(): boolean {
  if (typeof window === 'undefined') return false;
  return window.location.pathname.toLowerCase().startsWith('/academy');
}

export function App() {
  const [isAcademyMode, setIsAcademyMode] = useState<boolean>(resolveIsAcademyRoute);
  const [activeStateCode, setActiveStateCode] = useState<string>(resolveInitialStateFromLocation);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalKey, setModalKey] = useState(0);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [modalServiceLabel, setModalServiceLabel] = useState<string | undefined>(undefined);
  const [modalInitialPhone, setModalInitialPhone] = useState<string>('');
  const [activePolicy, setActivePolicy] = useState<LegalPolicyType>(null);

  const activeState = ALL_INDIAN_STATES.find((s) => s.code === activeStateCode) || ALL_INDIAN_STATES[0];

  // Sync browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setIsAcademyMode(resolveIsAcademyRoute());
      setActiveStateCode(resolveInitialStateFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to target section if landing directly on /electrical-contractor-license/<slug>
  useEffect(() => {
    const path = window.location.pathname.toLowerCase();
    if (path.startsWith('/electrical-contractor-license/')) {
      document.getElementById('odisha-electrical-license')?.scrollIntoView({ behavior: 'smooth' });
    } else if (path.startsWith('/states/') || window.location.search.includes('state=')) {
      document.getElementById('pan-india-compliance')?.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleOpenAcademy = () => {
    setIsAcademyMode(true);
    window.history.pushState({}, '', '/academy');
    document.title = 'Bizforgex Employee Training Academy & Compliance Simulators (80h Lab)';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitAcademy = () => {
    setIsAcademyMode(false);
    window.history.pushState({}, '', '/');
    document.title = 'Bizforgex | Pan-India Company Registration, Electrical Licenses & Corporate Compliance';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStateChange = (
    code: string,
    routeBase: 'states' | 'electrical-contractor-license' = 'states'
  ) => {
    const target = ALL_INDIAN_STATES.find((s) => s.code === code);
    if (!target) return;
    setIsAcademyMode(false);
    setActiveStateCode(target.code);

    const newPath = `/${routeBase}/${target.slug}`;
    window.history.pushState({}, '', newPath);
    document.title =
      routeBase === 'electrical-contractor-license'
        ? `${target.name} Electrical Contractor License (${target.electricalBoard}) | Bizforgex`
        : `Company Registration, GST, FSSAI & Licensing in ${target.name} (${target.rocBench}) | Bizforgex`;
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', `https://bizforgex.bhashaai.in${newPath}`);
    }
  };

  const handleOpenConsultation = (serviceIdentifier?: string, phoneNumber = '') => {
    if (serviceIdentifier) {
      const lower = serviceIdentifier.toLowerCase();
      const found = SERVICES.find(
        (s) => s.id === serviceIdentifier || s.title.toLowerCase().includes(lower) || lower.includes(s.id)
      );
      setSelectedService(found || null);
      setModalServiceLabel(found ? found.title : serviceIdentifier);
    } else {
      setSelectedService(null);
      setModalServiceLabel(undefined);
    }
    setModalInitialPhone(phoneNumber);
    setModalKey((prev) => prev + 1);
    setModalOpen(true);
  };

  const handleSelectServiceModal = (service: ServiceItem) => {
    setSelectedService(service);
    setModalServiceLabel(service.title);
    setModalInitialPhone('');
    setModalKey((prev) => prev + 1);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-[#027D9B] selection:text-white">
      <Navbar
        onOpenConsultation={(svc) => handleOpenConsultation(svc)}
        onSelectState={(code) => handleStateChange(code, 'electrical-contractor-license')}
        onOpenAcademy={handleOpenAcademy}
        onGoHome={handleExitAcademy}
        isAcademyActive={isAcademyMode}
      />

      {isAcademyMode ? (
        <main className="flex-grow">
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex items-center justify-center bg-slate-900 text-sky-300 text-sm font-bold">
                Loading Bizforgex Training Academy &amp; Simulators...
              </div>
            }
          >
            <TrainingAcademy onExitAcademy={handleExitAcademy} />
          </Suspense>
        </main>
      ) : (
        <main className="flex-grow">
          <Hero
            activeState={activeState}
            onQuickApply={(serviceId, phone) => handleOpenConsultation(serviceId, phone)}
          />

          {/* Smooth Marquee Strip */}
          <div className="bg-[#0A1C37] text-white py-3 overflow-hidden border-y border-slate-800">
            <div className="flex w-max animate-marquee space-x-8 text-xs uppercase tracking-widest font-semibold">
              <span className="flex items-center space-x-2">★ <span>Certification &amp; Licensing</span></span>
              <span className="flex items-center space-x-2">★ <span>Electrical Contractor License (All States)</span></span>
              <span className="flex items-center space-x-2">★ <span>Trademark &amp; IP</span></span>
              <span className="flex items-center space-x-2">★ <span>Startup India</span></span>
              <span className="flex items-center space-x-2">★ <span>Income Tax &amp; GST</span></span>
              <span className="flex items-center space-x-2">★ <span>ROC Annual Compliance</span></span>
              <span className="flex items-center space-x-2">★ <span>FSSAI &amp; BIS Approvals</span></span>
              <span className="flex items-center space-x-2">★ <span>Certification &amp; Licensing</span></span>
              <span className="flex items-center space-x-2">★ <span>Electrical Contractor License (All States)</span></span>
              <span className="flex items-center space-x-2">★ <span>Trademark &amp; IP</span></span>
              <span className="flex items-center space-x-2">★ <span>Startup India</span></span>
              <span className="flex items-center space-x-2">★ <span>Income Tax &amp; GST</span></span>
              <span className="flex items-center space-x-2">★ <span>ROC Annual Compliance</span></span>
              <span className="flex items-center space-x-2">★ <span>FSSAI &amp; BIS Approvals</span></span>
            </div>
          </div>

          <PremiumPlatform onOpenConsultation={() => handleOpenConsultation()} />

          <ServicesTabs
            onSelectServiceModal={handleSelectServiceModal}
            onOpenConsultation={(svc) => handleOpenConsultation(svc)}
          />

          <PanIndiaStateExplorer
            activeStateCode={activeStateCode}
            onStateChange={handleStateChange}
            onOpenConsultation={(svc) => handleOpenConsultation(svc)}
          />

          <ElectricalLicenseOdisha
            activeStateCode={activeStateCode}
            onStateChange={handleStateChange}
            onOpenConsultation={(svc) => handleOpenConsultation(svc)}
          />

          <CostEstimator
            activeStateCode={activeStateCode}
            onStateChange={(code) => handleStateChange(code, 'states')}
            onOpenConsultation={(svc) => handleOpenConsultation(svc)}
          />

          <Process onOpenConsultation={() => handleOpenConsultation()} />

          <WhyUs />

          <FAQ />
        </main>
      )}

      <Footer
        onOpenConsultation={(svc) => handleOpenConsultation(svc)}
        onOpenPolicy={(policy) => setActivePolicy(policy)}
        onSelectState={(code) => handleStateChange(code, 'electrical-contractor-license')}
        onOpenAcademy={handleOpenAcademy}
        onNavigateSection={(hashId) => {
          if (isAcademyMode) {
            setIsAcademyMode(false);
            window.history.pushState({}, '', '/');
          }
          setTimeout(() => {
            if (hashId) {
              document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }, 50);
        }}
      />

      {/* Floating Instant WhatsApp Button (Public Site Only) */}
      {!isAcademyMode && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40">
          <a
            href={`https://wa.me/918920544114?text=${encodeURIComponent(`Hi Bizforgex, I need assistance with company registration and compliance in ${activeState.name}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="flex items-center justify-center sm:space-x-2 bg-emerald-600 hover:bg-emerald-500 text-white w-12 h-12 sm:w-auto sm:h-auto sm:px-5 sm:py-3 rounded-full shadow-2xl shadow-emerald-600/50 transition-all hover:scale-105"
          >
            <MessageSquare className="w-5 h-5" />
            <span className="hidden sm:inline text-xs font-bold">Chat on WhatsApp</span>
          </a>
        </div>
      )}

      {/* Consultation Modal (remounted via modalKey so state initializes cleanly for each trigger) */}
      <ConsultationModal
        key={modalKey}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        selectedService={selectedService}
        serviceLabel={modalServiceLabel}
        initialPhone={modalInitialPhone}
        defaultCityState={`${activeState.capital}, ${activeState.name}`}
      />

      {/* Privacy / Terms / Refund Policy Modal */}
      <LegalPolicyModal policy={activePolicy} onClose={() => setActivePolicy(null)} />
    </div>
  );
}

export default App;
