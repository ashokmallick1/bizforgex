import { useEffect, useState } from 'react';
import { X, CheckCircle2, ShieldCheck, ArrowRight, MessageSquare, Mail } from 'lucide-react';
import type { ServiceItem } from '../data/servicesData';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedService?: ServiceItem | null;
  serviceLabel?: string;
  initialPhone?: string;
  defaultCityState?: string;
}

interface StoredInquiry {
  id: string;
  service: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  createdAt: string;
}

export const ConsultationModal = ({
  isOpen,
  onClose,
  selectedService,
  serviceLabel,
  initialPhone = '',
  defaultCityState = ''
}: ConsultationModalProps) => {
  const resolvedDefaultTitle =
    serviceLabel || selectedService?.title || 'Private Limited Company Registration';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState(initialPhone);
  const [email, setEmail] = useState('');
  const [city, setCity] = useState(defaultCityState);
  const [entityType, setEntityType] = useState(resolvedDefaultTitle);
  const [phoneError, setPhoneError] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [inquiryRef, setInquiryRef] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Close on Escape key when modal is open
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const normalizeDigits = (val: string) => val.replace(/\D/g, '').slice(-10);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhone = normalizeDigits(phone);
    if (cleanedPhone.length !== 10) {
      setPhoneError('Please enter a valid 10-digit Indian mobile number.');
      return;
    }
    setPhoneError('');
    setIsSubmitting(true);

    const refCode = `BFX-${Math.floor(100000 + Math.random() * 900000)}`;
    const inquiry: StoredInquiry = {
      id: refCode,
      service: entityType,
      name: name.trim(),
      phone: `+91${cleanedPhone}`,
      email: email.trim(),
      city: city.trim(),
      createdAt: new Date().toISOString()
    };

    try {
      const existingRaw = localStorage.getItem('bizforgex_inquiries');
      const existing: StoredInquiry[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem('bizforgex_inquiries', JSON.stringify([inquiry, ...existing].slice(0, 20)));
    } catch {
      // Ignore storage quota / private mode issues
    }

    const webhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL;
    if (webhookUrl) {
      try {
        await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(inquiry)
        });
      } catch {
        // Non-blocking fallback to WhatsApp / mailto confirmation
      }
    }

    setInquiryRef(refCode);
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setPhoneError('');
    onClose();
  };

  const whatsappText = encodeURIComponent(
    `Hi Bizforgex (${inquiryRef || 'New Inquiry'}), I submitted a request for:\nService: ${entityType}\nName: ${name || 'Founder'}\nPhone: +91${normalizeDigits(phone)}\nCity/State: ${city || 'India'}`
  );

  const mailtoHref = `mailto:support@bizforgex.com?subject=${encodeURIComponent(
    `[${inquiryRef || 'Inquiry'}] ${entityType} - ${name}`
  )}&body=${whatsappText}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleReset();
      }}
    >
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-slate-200 relative">
        
        {/* Close Button */}
        <button
          onClick={handleReset}
          aria-label="Close consultation modal"
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {isSuccess ? (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold">
              Reference ID: {inquiryRef}
            </div>
            <h3 id="consultation-modal-title" className="text-2xl font-bold text-slate-900">
              Application Initiated!
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed max-w-sm mx-auto">
              Thank you, <strong>{name || 'Founder'}</strong>. Your request for <strong>{entityType}</strong> is logged. Click below to start instant document review with a Senior Associate on WhatsApp or Email.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={`https://wa.me/918920544114?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl font-bold bg-emerald-600 text-white hover:bg-emerald-700 transition-all flex items-center justify-center space-x-2 text-sm shadow-md"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send on WhatsApp</span>
              </a>
              <a
                href={mailtoHref}
                className="px-4 py-2.5 rounded-xl font-semibold bg-blue-50 text-[#027D9B] hover:bg-blue-100 transition-all flex items-center justify-center space-x-1.5 text-sm"
              >
                <Mail className="w-4 h-4" />
                <span>Email Desk</span>
              </a>
              <button
                onClick={handleReset}
                className="px-4 py-2.5 rounded-xl font-semibold bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all text-sm cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-5 pr-6">
              <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2.5 py-1 rounded-md">
                Fast-Track Corporate Desk
              </span>
              <h3 id="consultation-modal-title" className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">
                Apply for {entityType}
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Avail up to 50% waiver on professional charges today. 100% digital Pan-India filing support.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Service / License Needed</label>
                <input
                  type="text"
                  required
                  value={entityType}
                  onChange={(e) => setEntityType(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-slate-50 font-medium"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-xs font-semibold text-slate-500">+91</span>
                    <input
                      type="tel"
                      required
                      inputMode="numeric"
                      placeholder="10-digit mobile"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (phoneError) setPhoneError('');
                      }}
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  {phoneError && <p className="text-[11px] text-red-600 mt-1">{phoneError}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">City / State</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kolkata, West Bengal"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              {selectedService && (
                <div className="p-3 bg-blue-50/70 rounded-xl border border-blue-100 text-xs text-blue-900 space-y-1">
                  <p className="font-bold">Required Documents for this filing:</p>
                  <ul className="list-disc list-inside text-[11px] text-blue-800 space-y-0.5">
                    {selectedService.documentsRequired.map((doc, idx) => (
                      <li key={idx}>{doc}</li>
                    ))}
                  </ul>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 px-4 rounded-xl font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-60 active:scale-[0.99] transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center space-x-2 cursor-pointer mt-2"
              >
                <span>{isSubmitting ? 'Submitting...' : 'Submit & Assign Senior Associate'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center space-x-2 text-[11px] text-slate-500 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Zero spam • 100% Confidential • Data encrypted</span>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
