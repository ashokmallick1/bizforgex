import { lazy, Suspense, useEffect, useState } from 'react';
import {
  GraduationCap,
  Lock,
  Unlock,
  Clock,
  BookOpen,
  Terminal,
  PlayCircle,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Award,
  FileCheck2,
  ArrowLeft,
  ShieldCheck,
  Download,
  Film,
  Bot,
  MessageSquareText,
  Copy,
  Check,
  Wrench,
  Search,
  RotateCcw,
  Briefcase,
  Scale,
  HelpCircle
} from 'lucide-react';
import { ACADEMY_MODULES, ISO_STANDARDS_MATRIX } from '../../data/academyData';
import { DAY_CLIENT_PLAYBOOKS } from '../../data/academyPlaybooks';
import { DAY_DEEP_DIVE_CONTENT } from '../../data/academyDeepDive';
import {
  createInitialChatMessages,
  type ChatMessage,
  type ChatSessionState
} from '../../data/chatbotKnowledge';
import { TrainingSimulators } from './TrainingSimulators';
import { ClientRoleplayLab } from './ClientRoleplayLab';
import { EmployeeChatbot } from './EmployeeChatbot';

const AcademyRemotionPlayer = lazy(() =>
  import('./AcademyRemotionPlayer').then((m) => ({ default: m.AcademyRemotionPlayer }))
);

interface TrainingAcademyProps {
  onExitAcademy: () => void;
}

const STORAGE_PROGRESS_KEY = 'bizforgex_academy_passed_days';
const STORAGE_EMPLOYEE_KEY = 'bizforgex_academy_employee_id';
const STORAGE_CHAT_MSGS_KEY = 'bizforgex_academy_chat_messages';
const STORAGE_CHAT_STATE_KEY = 'bizforgex_academy_chat_state';

function loadSessionChatState(): ChatSessionState {
  try {
    const raw = sessionStorage.getItem(STORAGE_CHAT_STATE_KEY);
    return raw ? JSON.parse(raw) : { activeTopicId: null, stepIndex: 0, selectedSubBranch: null };
  } catch {
    return { activeTopicId: null, stepIndex: 0, selectedSubBranch: null };
  }
}

function loadSessionChatMessages(day: number, title: string): ChatMessage[] {
  try {
    const raw = sessionStorage.getItem(STORAGE_CHAT_MSGS_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
  } catch {
    // Ignore storage error
  }
  return createInitialChatMessages(day, title);
}

function loadPassedDays(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_PROGRESS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function loadEmployeeId(): string {
  try {
    return localStorage.getItem(STORAGE_EMPLOYEE_KEY) || '';
  } catch {
    return '';
  }
}

export const TrainingAcademy = ({ onExitAcademy }: TrainingAcademyProps) => {
  const [employeeId, setEmployeeId] = useState<string>(loadEmployeeId);
  const [empInput, setEmpInput] = useState('BFX-TRAINEE-01');
  const [authError, setAuthError] = useState('');
  const [activeDayNum, setActiveDayNum] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'theory' | 'simulator' | 'playbook' | 'references' | 'chatbot'>('theory');
  const [remotionMode, setRemotionMode] = useState<'sop' | 'client'>('sop');
  const [copiedScriptKey, setCopiedScriptKey] = useState<string | null>(null);
  const [curriculumSearch, setCurriculumSearch] = useState('');
  const [passedDays, setPassedDays] = useState<number[]>(loadPassedDays);
  const [downloadedNote, setDownloadedNote] = useState<string | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const activeModule = ACADEMY_MODULES.find((m) => m.day === activeDayNum) || ACADEMY_MODULES[0];
  const activePlaybook = DAY_CLIENT_PLAYBOOKS.find((p) => p.day === activeDayNum) || DAY_CLIENT_PLAYBOOKS[0];
  const activeDeepDive = DAY_DEEP_DIVE_CONTENT.find((d) => d.day === activeDayNum) || DAY_DEEP_DIVE_CONTENT[0];

  const [chatSessionState, setChatSessionState] = useState<ChatSessionState>(loadSessionChatState);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() =>
    loadSessionChatMessages(activeModule.day, activeModule.title)
  );

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_CHAT_STATE_KEY, JSON.stringify(chatSessionState));
      sessionStorage.setItem(STORAGE_CHAT_MSGS_KEY, JSON.stringify(chatMessages.slice(-40)));
    } catch {
      // Ignore storage error
    }
  }, [chatSessionState, chatMessages]);

  const handleResetChat = () => {
    const freshState: ChatSessionState = { activeTopicId: null, stepIndex: 0, selectedSubBranch: null };
    const freshMsgs = createInitialChatMessages(activeModule.day, activeModule.title);
    setChatSessionState(freshState);
    setChatMessages(freshMsgs);
    try {
      sessionStorage.removeItem(STORAGE_CHAT_STATE_KEY);
      sessionStorage.removeItem(STORAGE_CHAT_MSGS_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const filteredModules = ACADEMY_MODULES.filter((mod) => {
    const q = curriculumSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      mod.title.toLowerCase().includes(q) ||
      mod.track.toLowerCase().includes(q) ||
      mod.summary.toLowerCase().includes(q) ||
      mod.code.toLowerCase().includes(q)
    );
  });

  const handleResetProgress = () => {
    setPassedDays([]);
    try {
      localStorage.removeItem(STORAGE_PROGRESS_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const handleDownloadCertificate = () => {
    const certHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Bizforgex Readiness Certificate — ${employeeId}</title><style>body{font-family:system-ui,sans-serif;background:#f8fafc;display:flex;justify-content:center;align-items:center;min-height:100vh;margin:0;padding:24px}.card{background:#fff;border:8px double #027d9b;max-width:780px;width:100%;padding:48px;border-radius:16px;text-align:center;color:#0a1c37}h1{font-size:32px;margin:12px 0}.badge{display:inline-block;background:#0a1c37;color:#38bdf8;padding:6px 18px;border-radius:999px;font-size:12px;font-weight:800;letter-spacing:.1em;text-transform:uppercase}.emp{font-size:28px;font-weight:900;color:#027d9b;margin:18px 0}.meta{font-size:13px;color:#475569;margin-top:24px;border-top:1px solid #e2e8f0;padding-top:16px}</style></head><body><div class="card"><div class="badge">Bizforgex Operations Academy</div><h1>Certificate of Operations Readiness</h1><p>This certifies that Operations Trainee ID</p><div class="emp">${employeeId}</div><p>has completed all <strong>80 Curriculum Hours</strong> (30h SOP Theory + 50h Live Portal Simulator Labs across Days 1–10: MCA V3 SPICe+, LLP Form 3, Odisha ELBO &amp; WB Electrical Licensing, GST REG-01/03, Trademark TM-A, ISO/BIS/CE, FSSAI FoSCoS, SPCB/DGFT IEC &amp; Annual ROC Filings).</p><div class="meta">Issued Date: ${new Date().toISOString().slice(0, 10)} • Status: Cleared for Live Client Delivery</div></div></body></html>`;
    const blob = new Blob([certHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bizforgex-readiness-certificate-${employeeId.toLowerCase()}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyPlaybook = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedScriptKey(key);
    setTimeout(() => setCopiedScriptKey(null), 2000);
  };
  const progressPercent = Math.round((passedDays.length / ACADEMY_MODULES.length) * 100);
  const totalTheoryDone = passedDays.length * 3;
  const totalLabDone = passedDays.length * 5;

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = empInput.trim().toUpperCase();
    if (!cleaned.startsWith('BFX-') && cleaned !== 'BIZFORGEX2026') {
      setAuthError('Enter an Employee/Trainee ID starting with BFX- (e.g., BFX-TRAINEE-01).');
      return;
    }
    setAuthError('');
    setEmployeeId(cleaned);
    try {
      localStorage.setItem(STORAGE_EMPLOYEE_KEY, cleaned);
    } catch {
      // Ignore storage error
    }
  };

  const handleLockPortal = () => {
    setEmployeeId('');
    try {
      localStorage.removeItem(STORAGE_EMPLOYEE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const handleMarkDayPassed = (day: number) => {
    if (passedDays.includes(day)) return;
    const updated = [...passedDays, day].sort((a, b) => a - b);
    setPassedDays(updated);
    try {
      localStorage.setItem(STORAGE_PROGRESS_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage error
    }
  };

  const handleDownloadChecklist = (itemName: string) => {
    const content = `BIZFORGEX OPERATIONS SOP & CHECKLIST\nTrack: ${activeModule.code} — ${activeModule.title}\nDocument: ${itemName}\nTrainee ID: ${employeeId || 'BFX-TRAINEE-01'}\n\n---\nStandard Operating Steps:\n${activeModule.workflow
      .map((w) => `${w.step}. [${w.actor}] ${w.title} (SLA: ${w.sla})\n   Action: ${w.action}\n   Watch Out: ${w.commonTrap}`)
      .join('\n\n')}\n`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeModule.code}-${itemName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadedNote(`Downloaded SOP guide: ${itemName}`);
    setTimeout(() => setDownloadedNote(null), 3000);
  };

  // Employee Access Gate View (Preview + Ready for Employee-Only RBAC)
  if (!employeeId) {
    return (
      <section className="min-h-[80vh] py-16 bg-gradient-to-b from-[#0A1C37] via-slate-900 to-[#0A1C37] text-white flex items-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 w-full">
          <button
            type="button"
            onClick={onExitAcademy}
            className="inline-flex items-center space-x-2 text-xs text-sky-300 hover:text-white mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Public Client Website</span>
          </button>

          <div className="bg-slate-800/80 backdrop-blur-md rounded-3xl p-8 sm:p-10 border border-slate-700 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-300 text-xs font-bold">
                <Lock className="w-3.5 h-3.5" />
                <span>Restricted Preview • Employee-Only Access Ready</span>
              </div>
              <span className="text-xs text-slate-400 font-semibold">80-Hour Curriculum (10 Days × 8h)</span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                Bizforgex Compliance Training Center &amp; Simulators
              </h1>
              <p className="text-slate-300 text-sm sm:text-base mt-3 leading-relaxed">
                Welcome to our internal operations academy. Every new joinee completes <strong>3 hours of SOP theory + 5 hours of live dummy portal simulations per day</strong> across Company Registration, Odisha/West Bengal Electrical Licenses, GST, Trademark, ISO (9001/14001/27001/45001), BIS, FSSAI &amp; ROC filings before handling live client files.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-700">
                <p className="font-bold text-sky-400 text-base">10 Modules</p>
                <p className="text-slate-400 mt-0.5">3h Theory + 5h Practice daily</p>
              </div>
              <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-700">
                <p className="font-bold text-emerald-400 text-base">10 Live Simulators</p>
                <p className="text-slate-400 mt-0.5">Dummy MCA, ELBO, GST &amp; ISO labs</p>
              </div>
              <div className="bg-slate-900/70 p-4 rounded-xl border border-slate-700">
                <p className="font-bold text-amber-400 text-base">Videos &amp; SOP Copilot</p>
                <p className="text-slate-400 mt-0.5">3 HD Films, Scripts &amp; Chatbot</p>
              </div>
            </div>

            <form onSubmit={handleSignIn} className="space-y-4 pt-2 border-t border-slate-700">
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Employee / Trainee Pass ID
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    value={empInput}
                    onChange={(e) => { setEmpInput(e.target.value); setAuthError(''); }}
                    placeholder="BFX-TRAINEE-01"
                    className="flex-1 px-4 py-3 rounded-xl bg-slate-900 border border-slate-600 text-sm text-white font-semibold focus:ring-2 focus:ring-[#027D9B] outline-none"
                  />
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl font-bold bg-[#027D9B] hover:bg-sky-500 text-white text-sm flex items-center justify-center space-x-2 shadow-lg cursor-pointer whitespace-nowrap"
                  >
                    <Unlock className="w-4 h-4" />
                    <span>Enter Training Center</span>
                  </button>
                </div>
                {authError && <p className="text-xs text-red-400 mt-1.5">{authError}</p>}
                <p className="text-[11px] text-slate-400 mt-2">
                  Preview Mode: Use pre-filled demo ID <code>BFX-TRAINEE-01</code> or any assigned <code>BFX-*</code> Employee ID. Later this gate connects to your Coolify/JWT employee directory.
                </p>
              </div>
            </form>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="training-academy" className="min-h-screen bg-slate-100 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Academy Dashboard Header */}
        <div className="bg-gradient-to-r from-[#0A1C37] via-slate-900 to-[#0A1C37] rounded-3xl p-6 sm:p-8 text-white shadow-xl">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onExitAcademy}
                  className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Client Site</span>
                </button>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold">
                  Trainee: {employeeId}
                </span>
                <button
                  type="button"
                  onClick={handleLockPortal}
                  className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-semibold cursor-pointer"
                  title="Lock Employee Portal"
                >
                  <Lock className="w-3 h-3" />
                  <span>Lock Portal</span>
                </button>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black tracking-tight flex items-center space-x-3">
                <GraduationCap className="w-8 h-8 text-sky-400 flex-shrink-0" />
                <span>Bizforgex Operations Academy &amp; Lab Sandbox</span>
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                10-Day Bootcamp Structure: <strong>3 Hours SOP Theory + 5 Hours Hands-On Simulator Labs</strong> per day. Pass all 10 simulators to handle real client filings independently.
              </p>
            </div>

            {/* Readiness Progress Box */}
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 min-w-[260px] space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-sky-200">Operations Readiness</span>
                <span className="text-white text-base">{progressPercent}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-[#027D9B] to-emerald-400 h-2.5 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-300 pt-1">
                <span>Labs Passed: <strong>{passedDays.length}/10</strong></span>
                <div className="flex items-center space-x-2">
                  <span>Hours: <strong>{totalTheoryDone}h</strong> / <strong>{totalLabDone}h</strong></span>
                  {passedDays.length > 0 && (
                    <button
                      type="button"
                      onClick={handleResetProgress}
                      className="inline-flex items-center space-x-1 text-slate-400 hover:text-amber-300 cursor-pointer"
                      title="Reset simulator lab progress"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {passedDays.length === ACADEMY_MODULES.length && (
            <div className="mt-6 p-4 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center space-x-3">
                <Award className="w-8 h-8 text-emerald-300 flex-shrink-0" />
                <div>
                  <h2 className="font-bold text-white text-sm">Congratulations! 100% Certified Bizforgex Operations Associate</h2>
                  <p className="text-xs text-emerald-200">Trainee {employeeId} has completed all 80 curriculum hours and cleared all 10 compliance portal simulators.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleDownloadCertificate}
                className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-900 font-black text-xs uppercase tracking-wider cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Certificate</span>
              </button>
            </div>
          )}
        </div>

        {/* Mobile Compact Horizontal Day Picker */}
        <div className="flex lg:hidden overflow-x-auto gap-2 pb-1">
          {ACADEMY_MODULES.map((mod) => {
            const isDone = passedDays.includes(mod.day);
            const isActive = activeDayNum === mod.day;
            return (
              <button
                key={mod.day}
                type="button"
                onClick={() => { setActiveDayNum(mod.day); setActiveTab('theory'); }}
                className={`flex-shrink-0 px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center space-x-1.5 cursor-pointer ${
                  isActive
                    ? 'bg-[#0A1C37] text-white border-[#0A1C37]'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                <span>Day {mod.day}</span>
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
              </button>
            );
          })}
        </div>

        {/* Main Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Day-by-Day Sidebar (Desktop) */}
          <aside className="hidden lg:block lg:col-span-4 bg-white rounded-2xl border border-slate-200 shadow-sm p-4 space-y-3 lg:sticky lg:top-24">
            <div className="px-2 pb-2 border-b border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">10-Day Training Plan</span>
              <span className="text-[11px] font-bold text-[#027D9B]">8 Hrs / Day</span>
            </div>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={curriculumSearch}
                onChange={(e) => setCurriculumSearch(e.target.value)}
                placeholder="Search day topic (e.g. ELBO, GST, ISO)..."
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800 focus:ring-2 focus:ring-[#027D9B] outline-none"
              />
            </div>

            <div className="space-y-1.5 max-h-[600px] overflow-y-auto pr-1">
              {filteredModules.map((mod) => {
                const isDone = passedDays.includes(mod.day);
                const isActive = activeDayNum === mod.day;
                return (
                  <button
                    key={mod.day}
                    type="button"
                    onClick={() => { setActiveDayNum(mod.day); setActiveTab('theory'); }}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      isActive
                        ? 'bg-[#0A1C37] text-white border-[#0A1C37] shadow-md'
                        : 'bg-slate-50/70 hover:bg-slate-100 text-slate-800 border-slate-200'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center space-x-2">
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded ${isActive ? 'bg-[#027D9B] text-white' : 'bg-blue-100 text-[#027D9B]'}`}>
                          DAY {mod.day}
                        </span>
                        <span className={`text-[10px] font-semibold ${isActive ? 'text-sky-300' : 'text-slate-500'}`}>
                          {mod.track}
                        </span>
                      </div>
                      <p className="text-xs font-bold leading-snug line-clamp-2">{mod.title}</p>
                      <p className={`text-[10px] ${isActive ? 'text-slate-300' : 'text-slate-500'}`}>
                        {mod.theoryHours}h Theory + {mod.handsOnHours}h Simulator
                      </p>
                    </div>
                    {isDone && <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-1" />}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Day Detail Panel */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Module Header Card */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-[#027D9B] text-xs font-bold">
                    {activeModule.code} • Day {activeModule.day} of 10
                  </span>
                  <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{activeModule.theoryHours}h Theory + {activeModule.handsOnHours}h Hands-On</span>
                  </span>
                </div>

                {passedDays.includes(activeModule.day) ? (
                  <span className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Day {activeModule.day} Verified</span>
                  </span>
                ) : (
                  <span className="text-xs font-semibold text-slate-400">Pass Simulator Lab to Complete</span>
                )}
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-[#0A1C37] tracking-tight">
                {activeModule.title}
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{activeModule.summary}</p>

              {/* Inner Section Tabs */}
              <div className="flex flex-wrap gap-2 pt-3 border-t border-slate-100">
                {[
                  { id: 'theory', label: '1. Theory (3h) & SOP', icon: BookOpen },
                  { id: 'simulator', label: '2. Simulator (5h Lab)', icon: Terminal },
                  { id: 'playbook', label: '3. Client Scripts, Errors & ISO', icon: MessageSquareText },
                  { id: 'references', label: '4. HyperFrames Videos & Portals', icon: PlayCircle },
                  { id: 'chatbot', label: '5. Employee SOP Chatbot', icon: Bot }
                ].map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setActiveTab(t.id as typeof activeTab)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all cursor-pointer ${
                        activeTab === t.id
                          ? 'bg-[#027D9B] text-white shadow-sm'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* TAB 1: THEORY (3H) & SOP WORKFLOW */}
            {activeTab === 'theory' && (
              <div className="space-y-6">
                {/* Interactive Remotion Animated Lesson Player */}
                <div className="bg-slate-950 rounded-2xl border border-slate-800 p-4 sm:p-5 space-y-3 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center space-x-2 text-cyan-400">
                      <Film className="w-4 h-4" />
                      <span className="text-xs font-extrabold uppercase tracking-wider">
                        Day {activeModule.day} Remotion Interactive Player (24s)
                      </span>
                    </div>
                    <div className="inline-flex rounded-lg bg-slate-900 p-0.5 border border-slate-700">
                      <button
                        type="button"
                        onClick={() => setRemotionMode('sop')}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                          remotionMode === 'sop' ? 'bg-[#027D9B] text-white' : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        SOP Workflow
                      </button>
                      <button
                        type="button"
                        onClick={() => setRemotionMode('client')}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                          remotionMode === 'client' ? 'bg-emerald-600 text-white' : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        Client Enquiry -&gt; Docs -&gt; Pay
                      </button>
                    </div>
                  </div>
                  <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#0A1C37]">
                    <Suspense
                      fallback={
                        <div className="w-full aspect-video flex items-center justify-center text-xs text-sky-300 font-semibold">
                          Loading interactive Remotion player...
                        </div>
                      }
                    >
                      <AcademyRemotionPlayer
                        mode={remotionMode}
                        module={activeModule}
                        playbook={activePlaybook}
                      />
                    </Suspense>
                  </div>
                </div>

                {/* Learning Outcomes */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#027D9B]">
                    Operational Learning Outcomes
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                    {activeModule.learningOutcomes.map((out, i) => (
                      <div key={i} className="flex items-start space-x-2 bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{out}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3-Hour Theory Study Breakdown */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-extrabold text-[#0A1C37]">
                      Structured Theory Syllabus (3 Hours Study)
                    </h3>
                    <span className="text-xs font-bold text-slate-500">Read before lab</span>
                  </div>

                  <div className="space-y-4">
                    {activeModule.theoryTopics.map((block, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-bold text-slate-900 text-sm">{block.topic}</h4>
                          <span className="text-[11px] font-bold bg-blue-100 text-[#027D9B] px-2.5 py-0.5 rounded-full whitespace-nowrap">
                            {block.duration}
                          </span>
                        </div>
                        <ul className="space-y-1.5 text-xs text-slate-600 list-disc list-inside leading-relaxed">
                          {block.notes.map((n, j) => (
                            <li key={j}>{n}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step-by-Step SOP Execution Workflow */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                  <h3 className="text-lg font-extrabold text-[#0A1C37]">
                    Standard Operating Workflow (Step-by-Step)
                  </h3>
                  <div className="space-y-3">
                    {activeModule.workflow.map((wf) => (
                      <div key={wf.step} className="p-4 rounded-xl border border-slate-200 bg-white hover:border-[#027D9B] transition-colors space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center space-x-2.5">
                            <span className="w-6 h-6 rounded-full bg-[#0A1C37] text-white text-xs font-black flex items-center justify-center">
                              {wf.step}
                            </span>
                            <h4 className="font-bold text-slate-900 text-sm">{wf.title}</h4>
                          </div>
                          <div className="flex items-center space-x-2 text-[11px]">
                            <span className="px-2 py-0.5 rounded bg-slate-100 font-semibold text-slate-700">{wf.actor}</span>
                            <span className="px-2 py-0.5 rounded bg-emerald-50 font-bold text-emerald-700">SLA: {wf.sla}</span>
                          </div>
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{wf.action}</p>
                        <div className="flex items-start space-x-1.5 text-[11px] text-amber-800 bg-amber-50 px-3 py-2 rounded-lg border border-amber-200">
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                          <span><strong>Common Rejection Trap:</strong> {wf.commonTrap}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setActiveTab('simulator')}
                      className="px-5 py-2.5 rounded-xl bg-[#027D9B] hover:bg-[#0A1C37] text-white text-xs font-bold cursor-pointer"
                    >
                      Proceed to 5-Hour Hands-On Simulator &rarr;
                    </button>
                  </div>
                </div>

                {/* Real-World Case Study & Statutory Forms Quick Reference */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                  <div className="flex items-center space-x-2 text-[#027D9B] text-xs font-extrabold uppercase tracking-wider">
                    <Briefcase className="w-4 h-4" />
                    <span>Real-World Rejection Case Study (Day {activeModule.day})</span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs">
                    <h4 className="text-sm font-extrabold text-[#0A1C37]">{activeDeepDive.caseStudy.title}</h4>
                    <p className="text-slate-600"><strong>Client Profile:</strong> {activeDeepDive.caseStudy.clientProfile}</p>
                    <p className="text-red-800 bg-red-50 border border-red-200 p-2.5 rounded-lg">
                      <strong>What Went Wrong:</strong> {activeDeepDive.caseStudy.whatWentWrong}
                    </p>
                    <p className="text-emerald-900 bg-emerald-50 border border-emerald-200 p-2.5 rounded-lg">
                      <strong>Bizforgex SOP Fix:</strong> {activeDeepDive.caseStudy.bizforgexFix}
                    </p>
                    <p className="text-[#027D9B] font-bold">Impact: {activeDeepDive.caseStudy.moneyAndTimeSaved}</p>
                  </div>

                  {/* Statutory Forms & Penalties Reference Table */}
                  <div className="space-y-2.5 pt-2 border-t border-slate-100">
                    <div className="flex items-center space-x-2 text-[#0A1C37]">
                      <Scale className="w-4 h-4 text-[#027D9B]" />
                      <h4 className="text-sm font-extrabold">Statutory Forms, Timelines &amp; Penalties Quick Table</h4>
                    </div>
                    <div className="overflow-x-auto rounded-xl border border-slate-200">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-[#0A1C37] text-white">
                          <tr>
                            <th className="px-3.5 py-2.5 font-bold">Form / Rule</th>
                            <th className="px-3.5 py-2.5 font-bold">Purpose</th>
                            <th className="px-3.5 py-2.5 font-bold">Timeline / Validity</th>
                            <th className="px-3.5 py-2.5 font-bold">Penalty / Risk</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200 bg-white">
                          {activeDeepDive.statutoryForms.map((row, idx) => (
                            <tr key={idx} className="hover:bg-slate-50">
                              <td className="px-3.5 py-2.5 font-extrabold text-[#0A1C37] whitespace-nowrap">{row.formOrRule}</td>
                              <td className="px-3.5 py-2.5 text-slate-700">{row.purpose}</td>
                              <td className="px-3.5 py-2.5 text-slate-600">{row.statutoryTimeline}</td>
                              <td className="px-3.5 py-2.5 text-amber-800 font-semibold">{row.latePenalty}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* 3-Question Theory Self-Check Rapid Quiz */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center space-x-2 text-[#0A1C37]">
                      <HelpCircle className="w-4 h-4 text-[#027D9B]" />
                      <h3 className="text-base font-extrabold">Theory Checkpoint Quiz (Day {activeModule.day})</h3>
                    </div>
                    <span className="text-[11px] font-bold text-[#027D9B] bg-blue-50 px-2.5 py-0.5 rounded-full">
                      Verify Theory Before Simulator
                    </span>
                  </div>
                  <div className="space-y-4">
                    {activeDeepDive.rapidQuiz.map((qItem, qIdx) => {
                      const qKey = `d${activeModule.day}-q${qIdx}`;
                      const chosen = quizAnswers[qKey];
                      return (
                        <div key={qKey} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                          <p className="text-xs font-extrabold text-[#0A1C37]">
                            Q{qIdx + 1}. {qItem.question}
                          </p>
                          <div className="grid grid-cols-1 gap-2">
                            {qItem.options.map((opt, oIdx) => {
                              const picked = chosen === oIdx;
                              const isRight = oIdx === qItem.correctIndex;
                              const cls = !picked
                                ? 'bg-white border-slate-200 hover:border-[#027D9B] text-slate-700'
                                : isRight
                                  ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                                  : 'bg-red-50 border-red-400 text-red-900 font-bold';
                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  onClick={() => setQuizAnswers((prev) => ({ ...prev, [qKey]: oIdx }))}
                                  className={`text-left px-3.5 py-2.5 rounded-lg border text-xs transition-colors cursor-pointer ${cls}`}
                                >
                                  {opt}
                                </button>
                              );
                            })}
                          </div>
                          {chosen !== undefined && (
                            <p className={`text-[11px] font-semibold ${chosen === qItem.correctIndex ? 'text-emerald-700' : 'text-red-700'}`}>
                              {chosen === qItem.correctIndex ? 'Correct! ' : 'Review Rule: '}
                              {qItem.explanation}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: 5H HANDS-ON SIMULATOR + EXERCISE */}
            {activeTab === 'simulator' && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                  <div className="flex items-center space-x-2 text-[#027D9B] text-xs font-bold uppercase tracking-wider">
                    <FileCheck2 className="w-4 h-4" />
                    <span>Daily Practical Assignment ({activeModule.exercise.id})</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0A1C37]">{activeModule.exercise.title}</h3>
                  <p className="text-xs text-slate-700"><strong>Client Scenario:</strong> {activeModule.exercise.scenario}</p>
                  <p className="text-xs text-slate-700"><strong>Trainee Deliverable (5h Practice):</strong> {activeModule.exercise.deliverable}</p>
                  <p className="text-[11px] text-emerald-700 font-semibold">
                    Passing Criteria: {activeModule.exercise.passingCriteria}
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base font-extrabold text-[#0A1C37]">
                    {activeModule.simulatorTitle}
                  </h3>
                  <p className="text-xs text-slate-600">{activeModule.simulatorGoal}</p>
                  <TrainingSimulators
                    key={activeModule.simulatorType}
                    type={activeModule.simulatorType}
                    isPassed={passedDays.includes(activeModule.day)}
                    onPass={() => handleMarkDayPassed(activeModule.day)}
                  />
                </div>

                {/* Interactive Client Conversation Roleplay Drill */}
                <ClientRoleplayLab
                  key={`roleplay-${activeModule.day}`}
                  day={activeModule.day}
                  turns={activeDeepDive.roleplay}
                />
              </div>
            )}

            {/* TAB 3: CLIENT PLAYBOOK, SCRIPTS, PORTAL ERRORS & ISO MATRIX */}
            {activeTab === 'playbook' && (
              <div className="space-y-6">
                {/* Customer Handling Playbook for Active Day */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#027D9B]">
                        Day {activeModule.day} Client Execution Playbook
                      </span>
                      <h3 className="text-xl font-extrabold text-[#0A1C37] mt-1">
                        Enquiry Response, Document Request &amp; Payment Collection Scripts
                      </h3>
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {activePlaybook.feeBreakdownSummary}
                    </span>
                  </div>

                  {/* Typical Customer Enquiry + Discovery Questions */}
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Typical Inbound Customer Enquiry
                    </p>
                    <p className="text-sm font-bold text-[#0A1C37] italic">
                      {activePlaybook.enquiryTrigger}
                    </p>
                    <div className="pt-2 border-t border-slate-200">
                      <p className="text-xs font-extrabold text-[#027D9B] mb-2">
                        4 Mandatory Discovery Questions Before Quoting:
                      </p>
                      <ul className="space-y-1.5 text-xs text-slate-700 list-disc list-inside">
                        {activePlaybook.discoveryQuestions.map((dq, i) => (
                          <li key={i}>{dq}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Copy-Ready WhatsApp / Email Templates */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { key: 'first', title: '1. First Enquiry Response (15-Min SLA)', text: activePlaybook.firstResponseTemplate },
                      { key: 'docs', title: '2. Numbered Document Request', text: activePlaybook.documentRequestTemplate },
                      { key: 'pay', title: '3. Proforma & Payment Link Request', text: activePlaybook.paymentAskTemplate },
                      { key: 'obj', title: '4. Handling Payment / Fee Objections', text: activePlaybook.paymentObjectionHandling }
                    ].map((card) => (
                      <div key={card.key} className="p-4 rounded-xl border border-slate-200 bg-white flex flex-col justify-between space-y-3">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-xs font-extrabold text-[#0A1C37]">{card.title}</h4>
                            <button
                              type="button"
                              onClick={() => handleCopyPlaybook(card.key, card.text)}
                              className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#027D9B] hover:text-white text-slate-700 text-[11px] font-bold transition-colors cursor-pointer"
                            >
                              {copiedScriptKey === card.key ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                              <span>{copiedScriptKey === card.key ? 'Copied' : 'Copy'}</span>
                            </button>
                          </div>
                          <pre className="text-xs text-slate-700 whitespace-pre-wrap font-sans leading-relaxed bg-slate-50 p-3 rounded-lg border border-slate-100">
                            {card.text}
                          </pre>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Polite Rejection of Defective Upload */}
                  <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-extrabold text-amber-900">
                        Defective Document Scenario: {activePlaybook.docRejectionExample.badUpload}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyPlaybook('reject', activePlaybook.docRejectionExample.politeFixReply)}
                        className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-amber-200/80 hover:bg-amber-300 text-amber-950 text-[11px] font-bold cursor-pointer"
                      >
                        {copiedScriptKey === 'reject' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedScriptKey === 'reject' ? 'Copied' : 'Copy Polite Fix'}</span>
                      </button>
                    </div>
                    <p className="text-xs text-amber-950 leading-relaxed">
                      <strong>Polite Reply Script:</strong> {activePlaybook.docRejectionExample.politeFixReply}
                    </p>
                  </div>

                  {/* Portal Error Troubleshooting Desk */}
                  <div className="space-y-3 pt-2 border-t border-slate-200">
                    <div className="flex items-center space-x-2 text-[#0A1C37]">
                      <Wrench className="w-4 h-4 text-[#027D9B]" />
                      <h4 className="text-sm font-extrabold">
                        Portal Error &amp; Resubmission Troubleshooting Desk (No Google Needed)
                      </h4>
                    </div>
                    <div className="space-y-2.5">
                      {activePlaybook.portalErrorFixes.map((err, i) => (
                        <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
                          <p className="font-extrabold text-red-700">{err.errorCode}</p>
                          <p className="text-slate-600"><strong>Root Cause:</strong> {err.cause}</p>
                          <p className="text-emerald-800 font-semibold"><strong>Exact Internal Fix:</strong> {err.exactFix}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Master ISO Standards Matrix */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                  <div className="flex items-center space-x-2 text-[#027D9B]">
                    <ShieldCheck className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Master Standards Reference</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0A1C37]">
                    ISO (9001, 14001, 45001, 27001, 22000), CE Marking &amp; BIS Workflows
                  </h3>
                  <div className="space-y-3">
                    {ISO_STANDARDS_MATRIX.map((iso, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="font-black text-[#0A1C37] text-sm">
                            {iso.standard} — <span className="text-[#027D9B]">{iso.domain}</span>
                          </h4>
                          <span className="text-[11px] font-bold bg-white border border-slate-200 px-2.5 py-0.5 rounded-full text-slate-700">
                            {iso.turnaround} • {iso.validity}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600">
                          <p><strong>Ideal Clients:</strong> {iso.idealClients}</p>
                          <p><strong>Accreditation Rule:</strong> {iso.accreditationRule}</p>
                        </div>
                        <p className="text-[11px] text-slate-700 bg-white p-2.5 rounded-lg border border-slate-200">
                          <strong>Audit Flow:</strong> {iso.auditStages}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4: HYPERFRAMES VIDEO EXAMPLES, OFFICIAL PORTALS & DOWNLOADS */}
            {activeTab === 'references' && (
              <div className="space-y-6">
                {/* Video Training Suite (3 Narrated HyperFrames Films) */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#027D9B] bg-cyan-50 border border-cyan-200 px-2.5 py-0.5 rounded-full">
                      HyperFrames Narrated Training Library • 3 HD Video Examples
                    </span>
                    <h3 className="text-lg font-extrabold text-[#0A1C37] mt-1.5">
                      Internal Onboarding &amp; Real Client Handling Video Examples
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      Watch these real customer-to-executive walkthroughs to see exactly how leads arrive, how to respond within 15 minutes, how to audit/reject bad KYC files, and how to ask for statutory challan + professional fee payments.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5">
                    {[
                      {
                        badge: 'Video Example 01 • 68s HD + Dual Indian English Voice',
                        title: 'How Customers Send Enquiries & How to Respond (15-Min SLA Discovery)',
                        src: '/training/bizforgex-enquiry-to-response.mp4',
                        file: 'bizforgex-enquiry-to-response.mp4'
                      },
                      {
                        badge: 'Video Example 02 • 76s HD + Dual Indian English Voice',
                        title: 'Asking for Documents, Polite Rejection of Bad KYC & Payment Collection',
                        src: '/training/bizforgex-docs-and-payment.mp4',
                        file: 'bizforgex-docs-and-payment.mp4'
                      },
                      {
                        badge: 'Master Onboarding Briefing • 59s HD + Audio',
                        title: 'Bizforgex 80-Hour Compliance & Operations Architecture Overview',
                        src: '/training/bizforgex-onboarding.mp4',
                        file: 'bizforgex-onboarding.mp4'
                      }
                    ].map((vid, idx) => (
                      <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div>
                            <span className="text-[10px] font-bold uppercase text-[#027D9B] bg-white border border-slate-200 px-2 py-0.5 rounded">
                              {vid.badge}
                            </span>
                            <h4 className="text-sm font-extrabold text-[#0A1C37] mt-1">{vid.title}</h4>
                          </div>
                          <a
                            href={vid.src}
                            download={vid.file}
                            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#0A1C37] hover:bg-[#132c52] text-white text-[11px] font-bold transition-colors"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Download MP4</span>
                          </a>
                        </div>
                        <div className="rounded-xl overflow-hidden border border-slate-300 bg-slate-950">
                          <video
                            src={vid.src}
                            controls
                            preload="metadata"
                            playsInline
                            className="w-full aspect-video"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                    <span>
                      Trainer Live Slide Deck available for classroom sessions with branching ISO deep-dives &amp; speaker notes.
                    </span>
                    <code className="px-2 py-0.5 rounded bg-slate-200/80 text-slate-800 font-mono text-[11px]">
                      npx hyperframes present training-media/bizforgex-training-deck
                    </code>
                  </div>
                </div>

                {/* YouTube Reference Library */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                  <div className="flex items-center space-x-2 text-red-600 font-bold text-sm">
                    <PlayCircle className="w-5 h-5" />
                    <span>Recommended YouTube Tutorial References (Day {activeModule.day})</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {activeModule.youtubeReferences.map((vid, idx) => (
                      <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3">
                        <div className="space-y-1.5">
                          <span className="text-[10px] font-bold uppercase text-red-700 bg-red-50 border border-red-200 px-2 py-0.5 rounded">
                            Video Guide • {vid.duration}
                          </span>
                          <h4 className="font-bold text-slate-900 text-sm">{vid.title}</h4>
                          <p className="text-[11px] text-slate-500">{vid.channelHint}</p>
                          <ul className="text-[11px] text-slate-600 list-disc list-inside pt-1 space-y-0.5">
                            {vid.keyTakeaways.map((k, j) => (
                              <li key={j}>{k}</li>
                            ))}
                          </ul>
                        </div>
                        <a
                          href={vid.searchQuery}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-colors"
                        >
                          <PlayCircle className="w-3.5 h-3.5" />
                          <span>Watch Tutorials on YouTube</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Official Govt Portals */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
                  <h3 className="text-base font-extrabold text-[#0A1C37]">Official Government Portals &amp; Lookup Tools</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeModule.officialReferences.map((ref, idx) => (
                      <a
                        key={idx}
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3.5 rounded-xl bg-slate-50 hover:bg-blue-50/70 border border-slate-200 hover:border-[#027D9B] transition-all flex items-center justify-between gap-2"
                      >
                        <div>
                          <p className="text-xs font-bold text-[#027D9B]">{ref.label}</p>
                          <p className="text-[11px] text-slate-600 mt-0.5">{ref.purpose}</p>
                        </div>
                        <ExternalLink className="w-4 h-4 text-slate-400 flex-shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Downloadable SOP Templates */}
                <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
                  <h3 className="text-base font-extrabold text-[#0A1C37]">Downloadable SOP Templates &amp; Checklists</h3>
                  {downloadedNote && (
                    <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                      {downloadedNote}
                    </div>
                  )}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeModule.checklistDownloads.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleDownloadChecklist(item)}
                        className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-left flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <span className="text-xs font-semibold text-slate-800">{item}</span>
                        <Download className="w-4 h-4 text-[#027D9B] flex-shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: ITERATIVE EMPLOYEE SOP COPILOT CHATBOT */}
            {activeTab === 'chatbot' && (
              <EmployeeChatbot
                activeDayNumber={activeModule.day}
                activeDayTitle={activeModule.title}
                variant="inline"
                messages={chatMessages}
                sessionState={chatSessionState}
                onMessagesChange={setChatMessages}
                onSessionStateChange={setChatSessionState}
                onResetChat={handleResetChat}
              />
            )}

          </div>

        </div>

      </div>

      {/* Persistent Floating Copilot Drawer inside Academy */}
      {activeTab !== 'chatbot' && (
        <EmployeeChatbot
          activeDayNumber={activeModule.day}
          activeDayTitle={activeModule.title}
          variant="floating"
          messages={chatMessages}
          sessionState={chatSessionState}
          onMessagesChange={setChatMessages}
          onSessionStateChange={setChatSessionState}
          onResetChat={handleResetChat}
        />
      )}
    </section>
  );
};
