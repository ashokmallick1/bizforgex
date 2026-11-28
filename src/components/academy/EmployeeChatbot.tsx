import { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Send,
  Copy,
  Check,
  RotateCcw,
  ExternalLink,
  Sparkles,
  User,
  X,
  MessageSquareText
} from 'lucide-react';
import {
  processEmployeeChatQuery,
  type BotTurnResponse,
  type ChatSessionState
} from '../../data/chatbotKnowledge';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text?: string;
  botResponse?: BotTurnResponse;
}

interface EmployeeChatbotProps {
  activeDayNumber: number;
  activeDayTitle: string;
  variant?: 'inline' | 'floating';
}

function createInitialMessages(day: number, title: string): ChatMessage[] {
  return [
    {
      id: 'welcome-bot',
      sender: 'bot',
      botResponse: {
        heading: 'Bizforgex Internal SOP Copilot (Zero-Google Assistant)',
        badge: 'Iterative Multi-Step Guidance Ready',
        bodyParagraphs: [
          `Hi! I know every Bizforgex workflow (Days 1–10), Odisha ELBO & West Bengal Electrical rules, GST REG-03 replies, ISO/BIS standards, and Client Enquiry -> Document -> Payment scripts.`,
          `Ask any question in plain English — and type "Next step" or tap follow-up chips to walk through the complete SOP iteratively.`
        ],
        quickReplies: [
          `Walk me through Day ${day}: ${title.split(':')[0].slice(0, 32)}`,
          'How to respond to a customer enquiry?',
          'How to ask for documents & reject blurry files?',
          'How to ask for payment & handle objections?',
          'Electrical Contractor License (Odisha vs WB)',
          'GST REG-03 clarification notice help'
        ],
        nextState: { activeTopicId: null, stepIndex: 0, selectedSubBranch: null }
      }
    }
  ];
}

export const EmployeeChatbot = ({
  activeDayNumber,
  activeDayTitle,
  variant = 'inline'
}: EmployeeChatbotProps) => {
  const [isOpen, setIsOpen] = useState(variant === 'inline');
  const [input, setInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sessionState, setSessionState] = useState<ChatSessionState>({
    activeTopicId: null,
    stepIndex: 0,
    selectedSubBranch: null
  });
  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    createInitialMessages(activeDayNumber, activeDayTitle)
  );
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendMessage = (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'user',
      text: trimmed
    };

    const reply = processEmployeeChatQuery(trimmed, sessionState);
    const botMsg: ChatMessage = {
      id: `b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: 'bot',
      botResponse: reply
    };

    setSessionState(reply.nextState);
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleReset = () => {
    setSessionState({ activeTopicId: null, stepIndex: 0, selectedSubBranch: null });
    setMessages(createInitialMessages(activeDayNumber, activeDayTitle));
  };

  if (variant === 'floating' && !isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center space-x-2.5 px-4 py-3 rounded-2xl bg-[#0A1C37] hover:bg-[#027D9B] text-white shadow-2xl border border-sky-400/40 font-bold text-xs sm:text-sm transition-all cursor-pointer"
        aria-label="Open Employee SOP Copilot Chatbot"
      >
        <Bot className="w-5 h-5 text-sky-300" />
        <span>Ask SOP Copilot</span>
        <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-black">
          Live
        </span>
      </button>
    );
  }

  const wrapperClass =
    variant === 'floating'
      ? 'fixed bottom-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[440px] max-h-[82vh] flex flex-col bg-white rounded-3xl border border-slate-300 shadow-2xl overflow-hidden'
      : 'bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col h-[640px] overflow-hidden';

  return (
    <div className={wrapperClass}>
      {/* Copilot Header */}
      <div className="bg-gradient-to-r from-[#0A1C37] via-slate-900 to-[#027D9B] text-white px-5 py-3.5 flex items-center justify-between gap-2 flex-shrink-0">
        <div className="flex items-center space-x-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-sky-500/20 border border-sky-400/40 flex items-center justify-center flex-shrink-0">
            <Bot className="w-5 h-5 text-sky-300" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-extrabold truncate flex items-center space-x-1.5">
              <span>Bizforgex Employee SOP Copilot</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-300 flex-shrink-0" />
            </h3>
            <p className="text-[11px] text-sky-200 truncate">
              {sessionState.activeTopicId
                ? `Active Step ${sessionState.stepIndex + 1} • Ask "next", "docs", "script", or "errors"`
                : `Instant Internal Workflows & Client Scripts • Day ${activeDayNumber} Context`}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-1.5 flex-shrink-0">
          <button
            type="button"
            onClick={handleReset}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 transition-colors cursor-pointer"
            title="Reset conversation"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          {variant === 'floating' && (
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 transition-colors cursor-pointer"
              title="Minimize Copilot"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Chat Messages Scroll Feed */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-slate-50">
        {messages.map((m) => {
          if (m.sender === 'user') {
            return (
              <div key={m.id} className="flex justify-end">
                <div className="max-w-[85%] bg-[#027D9B] text-white px-4 py-2.5 rounded-2xl rounded-tr-sm text-xs sm:text-sm font-medium shadow-sm flex items-start space-x-2">
                  <span className="leading-relaxed">{m.text}</span>
                  <User className="w-4 h-4 text-sky-100 flex-shrink-0 mt-0.5" />
                </div>
              </div>
            );
          }

          const resp = m.botResponse!;
          return (
            <div key={m.id} className="flex justify-start">
              <div className="max-w-[94%] bg-white border border-slate-200 rounded-2xl rounded-tl-sm p-4 shadow-sm space-y-3">
                <div className="space-y-1">
                  {resp.badge && (
                    <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-50 text-[#027D9B] border border-cyan-200">
                      {resp.badge}
                    </span>
                  )}
                  <h4 className="text-sm font-extrabold text-[#0A1C37] leading-snug">{resp.heading}</h4>
                </div>

                <div className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {resp.bodyParagraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>

                {resp.bullets && resp.bullets.length > 0 && (
                  <ul className="space-y-1.5 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-3 list-disc list-inside">
                    {resp.bullets.map((b, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {b}
                      </li>
                    ))}
                  </ul>
                )}

                {resp.copyableScript && (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold text-emerald-800 flex items-center space-x-1">
                        <MessageSquareText className="w-3.5 h-3.5" />
                        <span>{resp.copyableScript.label}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(m.id, resp.copyableScript!.text)}
                        className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-[11px] font-bold cursor-pointer"
                      >
                        {copiedId === m.id ? (
                          <>
                            <Check className="w-3 h-3" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy Script</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="text-xs text-emerald-950 whitespace-pre-wrap font-sans leading-relaxed">
                      {resp.copyableScript.text}
                    </pre>
                  </div>
                )}

                {resp.links && resp.links.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {resp.links.map((lk, idx) => (
                      <a
                        key={idx}
                        href={lk.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#027D9B] border border-blue-200 text-[11px] font-bold"
                      >
                        <span>{lk.label}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                )}

                {resp.quickReplies.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1 border-t border-slate-100">
                    {resp.quickReplies.map((qr, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => sendMessage(qr)}
                        className="text-left px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-[#027D9B] hover:text-white text-slate-800 text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        {qr}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 flex-shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Ask workflow, e.g. "Odisha ELBO", "GST REG-03", "next step", "payment script"...'
          className="flex-1 px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-300 text-xs sm:text-sm text-slate-900 focus:ring-2 focus:ring-[#027D9B] outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="px-4 py-2.5 rounded-xl bg-[#027D9B] hover:bg-[#0A1C37] disabled:opacity-40 text-white text-xs sm:text-sm font-bold inline-flex items-center space-x-1.5 transition-colors cursor-pointer"
        >
          <span>Ask</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
