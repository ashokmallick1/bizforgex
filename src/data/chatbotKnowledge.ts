import { ACADEMY_MODULES, ISO_STANDARDS_MATRIX } from './academyData';
import { DAY_CLIENT_PLAYBOOKS } from './academyPlaybooks';

export interface ChatbotTopic {
  id: string;
  day?: number;
  title: string;
  category: string;
  keywords: string[];
  summary: string;
  steps: {
    title: string;
    actor: string;
    sla: string;
    guidance: string;
    watchOut: string;
  }[];
  documents: string[];
  feeAndPenalties: string;
  portals: { label: string; url: string }[];
  clientScripts: { label: string; text: string }[];
  commonErrors: { error: string; fix: string }[];
  clarifyingBranches?: { label: string; prompt: string }[];
}

export interface ChatSessionState {
  activeTopicId: string | null;
  stepIndex: number;
  selectedSubBranch?: 'odisha' | 'west-bengal' | 'pvt-ltd' | 'llp' | null;
}

export interface BotTurnResponse {
  heading: string;
  badge?: string;
  bodyParagraphs: string[];
  bullets?: string[];
  copyableScript?: { label: string; text: string };
  links?: { label: string; url: string }[];
  quickReplies: string[];
  nextState: ChatSessionState;
}

const CUSTOMER_COMMUNICATION_TOPICS: ChatbotTopic[] = [
  {
    id: 'cust-enquiry',
    title: 'Inbound Customer Enquiry Handling & Qualification (15-Min SLA)',
    category: 'Customer Communication SOP',
    keywords: [
      'enquiry', 'inquiry', 'lead', 'whatsapp', 'first reply', 'respond', 'customer',
      'client asked', 'prospect', 'how much cost', 'call', 'qualification', 'greeting'
    ],
    summary:
      'Never quote a blind price or promise unrealistic days on the first message. Always reply within 15 minutes with a polite greeting and 3–4 qualification questions.',
    steps: [
      {
        title: 'Acknowledge Within 15 Minutes (Warm Greeting)',
        actor: 'Compliance Executive',
        sla: '0–15 mins',
        guidance:
          'Greet the prospect by name, establish trust, and confirm Bizforgex handles end-to-end execution across that state/central portal.',
        watchOut: 'Never say "₹X,000 in 5 days" before checking state rules, existing KYC, and govt queues.'
      },
      {
        title: 'Ask 4 Core Qualification Questions',
        actor: 'Compliance Executive',
        sla: 'Min 2–5',
        guidance:
          'Verify (1) State/Jurisdiction, (2) Entity/License Tier (e.g. MV vs HT 33kV, Basic vs State vs Central FSSAI, Udyam status for Trademark), (3) Key Premise/Staff readiness, (4) Target deadline.',
        watchOut: 'Skipping Udyam check costs Trademark clients ₹9,000 instead of ₹4,500; skipping SCC check blocks Electrical Licenses.'
      },
      {
        title: 'Send Transparent Split Quote + Realistic SLA',
        actor: 'Compliance Executive',
        sla: 'Hour 1',
        guidance:
          'Separate Govt Statutory Challans (at actuals with official receipt) from Bizforgex Professional Fee, and give realistic govt SLA windows.',
        watchOut: 'Hiding govt stamp duty or calibration fees leads to payment disputes later.'
      }
    ],
    documents: [
      'Proforma Estimate Sheet (showing Statutory Govt Fee vs Professional Fee)',
      'Day-1 Numbered Document Checklist for the target service'
    ],
    feeAndPenalties:
      'First-touch consultation & Rule 8A / Eligibility preliminary audit = Free before client commits advance.',
    portals: [],
    clientScripts: [
      {
        label: 'Standard First Response Script',
        text: 'Namaste [Client Name]ji! Welcome to Bizforgex. Before quoting exact govt fees & timeline for [Service], let us quickly verify 3 details so your fee stays 100% safe: (1) [State/Tier Question], (2) [Entity/Premises Question], (3) [Urgency/Target Date].'
      },
      {
        label: 'Quote Breakdown Reply',
        text: 'Thank you for confirming! Here is your transparent breakdown:\n• Govt Statutory Fee / Challan: ₹[Actuals] (official receipt shared)\n• Bizforgex Execution Fee: ₹[Fee] (50% advance + 50% at filing SRN)\n• Realistic SLA: [X–Y] Working Days. Reply YES to receive your document checklist & booking link.'
      }
    ],
    commonErrors: [
      {
        error: 'Client keeps asking "Just tell final fixed price!" before sharing details',
        fix: 'Give a tight indicative range (e.g., "Professional fee starts ₹X, while exact Govt Stamp Duty / Challan depends on State/Capital") and lock 2 quick inputs to finalize.'
      }
    ],
    clarifyingBranches: [
      { label: 'How to ask for documents?', prompt: 'Show me how to ask for documents' },
      { label: 'How to ask for payment?', prompt: 'How do I ask for payment & handle objections?' }
    ]
  },
  {
    id: 'cust-docs',
    title: 'Document Collection, KYC Verification & Polite Defective Upload Rejection',
    category: 'Customer Communication SOP',
    keywords: [
      'document', 'docs', 'checklist', 'kyc', 'blurry', 'old bill', 'electricity bill',
      'noc', 'reject doc', 'ask for documents', 'missing document', 'photo', 'pdf'
    ],
    summary:
      'Always send a numbered document list, audit every file against portal rules (e.g. <60 days utility bill, exact PAN-Aadhaar match, owner-signed NOC), and politely reject bad files BEFORE paying govt challans.',
    steps: [
      {
        title: 'Send Numbered WhatsApp / Email Checklist',
        actor: 'Compliance Executive',
        sla: 'Immediately after quote confirmation',
        guidance: 'Send bulleted 1–5 numbered points specifying "Clear color PDF/Scan (avoid dark camera crops)" and exact recency (<60 days utility bills).',
        watchOut: 'Saying "send your documents" causes clients to dump random Aadhaar selfies and expired bills.'
      },
      {
        title: 'Run 4-Point Pre-Upload Quality Audit',
        actor: 'Compliance Executive',
        sla: 'Within 2 hours of receipt',
        guidance:
          'Verify: (1) Utility bill date <60 days old, (2) Name & DOB match identically between PAN and Aadhaar, (3) Owner name on NOC matches Electricity/Tax receipt, (4) Current account cheque has printed entity name.',
        watchOut: 'Uploading a consent letter WITHOUT the landlord electricity bill causes instant GST REG-03 notice!'
      },
      {
        title: 'Politely Reject Defective Docs Before Filing',
        actor: 'Compliance Executive',
        sla: 'Same Hour',
        guidance:
          'Never blame the client — blame the Govt Officer strictness and frame the fix as protecting their statutory fee from forfeiture.',
        watchOut: 'Submitting with "let us try and see" loses ₹1,000–₹5,000 client govt challans or delays approval by 15–30 days.'
      }
    ],
    documents: [
      'Director/Partner PAN + Aadhaar + Photo',
      'Latest Bank Statement (<2 months)',
      'Electricity/Telephone/Gas Bill (<60 days) + Signed Owner NOC + Rent Agreement'
    ],
    feeAndPenalties:
      'Preventing 1 Resubmission saves 15 days + protects MCA ₹1,000 RUN / Govt Challan fees.',
    portals: [
      { label: 'Verify PAN Status (Income Tax)', url: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/verifyYourPAN' }
    ],
    clientScripts: [
      {
        label: 'Numbered Document Request Message',
        text: 'To begin filing cleanly without officer objections, please share clear PDFs of:\n1. PAN & Aadhaar (all Directors/Proprietor)\n2. Latest Electricity / Utility Bill (issued within last 60 days)\n3. Signed Landlord NOC + Rent Agreement (matching owner name on bill)\n4. Entity PAN / Cancelled Cheque (if applicable).'
      },
      {
        label: 'Polite Rejection of Expired / Blurry Document',
        text: 'Thank you for sending these [Client Name]ji! Before uploading to the govt portal, our QA check flagged 2 quick fixes needed so your application is never delayed or rejected:\n• [Issue e.g., Utility bill is >60 days old]\nPlease share a fresh current-month PDF so your statutory challan stays 100% protected.'
      }
    ],
    commonErrors: [
      {
        error: 'Client says "Just try uploading old bill / blurry scan"',
        fix: 'Explain politely: "CRC & GST officers mandate <60-day legible PDFs by rule; uploading old bills guarantees a 15-day Resubmission/REG-03 delay or fee lapse."'
      }
    ]
  },
  {
    id: 'cust-payment',
    title: 'Raising Payment Requests, Challan Transparency & Objection Handling',
    category: 'Customer Communication SOP',
    keywords: [
      'payment', 'pay', 'invoice', 'advance', 'challan', 'fee', 'upi', 'razorpay',
      'pay after certificate', 'discount', 'objection', 'receipt', 'collect money'
    ],
    summary:
      'Collect all client payments strictly via official Bizforgex Current Account / Razorpay Tax Invoice link (NEVER personal UPI), split Govt Statutory Fee from Professional Fee, and handle "pay after certificate" objections smoothly.',
    steps: [
      {
        title: 'Confirm QA Pass Before Sending Payment Link',
        actor: 'Compliance Executive',
        sla: 'Upon KYC audit clear',
        guidance: 'Confirm that names/docs are clean first, then send Proforma Invoice splitting Statutory Govt Challan vs 50% Professional Advance.',
        watchOut: 'Never take payment without confirming client eligibility (e.g. if Electrical Supervisor is missing or trademark word is blocked).'
      },
      {
        title: 'Issue Official Payment Link + GST Tax Invoice',
        actor: 'Compliance Executive',
        sla: 'Same Day',
        guidance: 'Share Company Razorpay / Current Account NEFT / Corporate UPI QR along with 18% GST credit benefit note for B2B clients.',
        watchOut: 'Strictly prohibited: collecting client funds to personal GPay/PhonePe numbers.'
      },
      {
        title: 'Share Govt Filing SRN Receipt for Balance Collection',
        actor: 'Compliance Executive',
        sla: 'Upon Govt Portal Submission',
        guidance: 'Once govt form is filed, send the portal SRN/ARN Receipt screenshot immediately and politely remind client for balance professional fee.',
        watchOut: 'Not sharing SRN receipt makes clients anxious and stalls balance settlement.'
      }
    ],
    documents: [
      'Bizforgex Proforma Invoice',
      'Official Razorpay / Current Account Payment Details',
      'Portal SRN / Challan Receipt PDF'
    ],
    feeAndPenalties:
      'All Govt Challans (MCA, GRIPS, IP India, FoSCoS, DGFT, OCMMS) are non-credit live payments paid directly on govt gateways.',
    portals: [],
    clientScripts: [
      {
        label: 'Payment Link & Split Request Message',
        text: 'Great news [Client Name]ji — all your KYC documents passed our Pre-Submission Audit! To initiate filing today:\n• Statutory Govt Fee / Challan: ₹[GovtFee] (at actuals, official portal receipt shared)\n• Professional Execution Fee: ₹[ProfAdvance] (50% advance + 18% GST Tax Invoice)\nPlease pay safely via our official corporate Razorpay / Current A/C link: [Link].'
      },
      {
        label: 'Reply When Client Says "Will Pay After Certificate Comes"',
        text: 'I completely understand your concern [Client Name]ji! Since MCA / ELBO / IP India portals require 100% upfront statutory fee before generating an Application Number (SRN), we pay the govt challan live and share the official Govt Tracking Receipt with you on Day 1. You can clear the balance professional fee right after verifying the live portal SRN!'
      }
    ],
    commonErrors: [
      {
        error: 'Client asks to match ₹999 "cheap agent" price for ISO or Pvt Ltd',
        fix: 'Clarify what cheap agents omit: Non-IAF fake ISO (fails govt tenders), hidden Stamp Duty/DSC charges, or zero post-COI INC-20A/Rule 10A support.'
      }
    ]
  }
];

function buildTopicsFromCurriculum(): ChatbotTopic[] {
  const fromDays: ChatbotTopic[] = ACADEMY_MODULES.map((mod) => {
    const playbook = DAY_CLIENT_PLAYBOOKS.find((p) => p.day === mod.day);
    return {
      id: `day-${mod.day}`,
      day: mod.day,
      title: `Day ${mod.day}: ${mod.title}`,
      category: mod.track,
      keywords: [
        mod.code.toLowerCase(),
        `day ${mod.day}`,
        ...mod.title.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 2),
        ...mod.summary.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length > 3),
        ...(mod.day === 1 ? ['spice', 'part a', 'name approval', 'rule 8a', 'dsc', 'din', 'nic', 'emsigner'] : []),
        ...(mod.day === 2 ? ['pvt ltd', 'private limited', 'opc', 'spice part b', 'inc-33', 'inc-34', 'agile', 'inc-20a', 'stamp duty', 'moa', 'aoa'] : []),
        ...(mod.day === 3 ? ['llp', 'fillip', 'form 3', 'partnership', 'udyam', 'msme', '49a', 'llp agreement'] : []),
        ...(mod.day === 4 ? ['electrical', 'elbo', 'odisha', 'west bengal', 'wb', 'grips', 'scc', 'supervisor', 'wireman', 'megger', 'solvency', 'calibration', 'stl', 'nabl', 'ht', 'mv', '33kv', 'tpcodl', 'optcl'] : []),
        ...(mod.day === 5 ? ['gst', 'reg-01', 'reg-03', 'reg-04', 'reg-06', 'rule 10a', 'hsn', 'sac', 'gstr', 'consent letter', 'biometric', 'trn', 'arn'] : []),
        ...(mod.day === 6 ? ['trademark', 'tm-a', 'tm-48', 'nice class', 'section 9', 'section 11', 'vienna', 'brand', 'logo', 'wordmark', 'prior use'] : []),
        ...(mod.day === 7 ? ['iso', '9001', '14001', '45001', '27001', '22000', 'iaf', 'nabcb', 'bis', 'isi', 'crs', 'ce marking', 'manakonline', 'hira', 'ims'] : []),
        ...(mod.day === 8 ? ['fssai', 'foscos', 'food', 'psara', 'security', 'shop act', 'gumasta', 'trade license', 'form ix', 'water test', 'form d-1'] : []),
        ...(mod.day === 9 ? ['spcb', 'pollution', 'cte', 'cto', 'ocmms', 'odocmms', 'wbocmms', 'factory', 'fire noc', 'dgft', 'iec', 'icegate', 'ad code'] : []),
        ...(mod.day === 10 ? ['roc', 'aoc-4', 'mgt-7', 'mgt-7a', 'dir-3', 'kyc', 'adt-1', 'dpt-3', 'form 11', 'form 8', 'annual filing', 'retainer', 'penalty', 'dormant'] : [])
      ],
      summary: mod.summary,
      steps: mod.workflow.map((w) => ({
        title: w.title,
        actor: w.actor,
        sla: w.sla,
        guidance: w.action,
        watchOut: w.commonTrap
      })),
      documents: playbook
        ? playbook.documentRequestTemplate.split('\n').filter((line) => /^\d+\./.test(line.trim()))
        : mod.checklistDownloads,
      feeAndPenalties: playbook ? playbook.feeBreakdownSummary : 'Check service-specific govt challans.',
      portals: mod.officialReferences.map((r) => ({ label: r.label, url: r.url })),
      clientScripts: playbook
        ? [
            { label: 'First Enquiry Response Script', text: playbook.firstResponseTemplate },
            { label: 'Document Request Checklist', text: playbook.documentRequestTemplate },
            { label: 'Polite Defective Upload Fix', text: playbook.docRejectionExample.politeFixReply },
            { label: 'Payment Request & Breakdown', text: playbook.paymentAskTemplate },
            { label: 'Payment Objection Answer', text: playbook.paymentObjectionHandling }
          ]
        : [],
      commonErrors: playbook
        ? playbook.portalErrorFixes.map((e) => ({ error: `${e.errorCode} (${e.cause})`, fix: e.exactFix }))
        : [],
      clarifyingBranches:
        mod.day === 4
          ? [
              { label: 'Odisha ELBO Specifics', prompt: 'Show Odisha ELBO portal & calibration rules' },
              { label: 'West Bengal Directorate + GRIPS', prompt: 'Show West Bengal Electrical License & GRIPS rules' }
            ]
          : mod.day === 7
            ? [
                { label: 'ISO IAF Standard Selector', prompt: 'Compare ISO 9001, 14001, 45001 & 27001' },
                { label: 'BIS CRS vs ISI Rules', prompt: 'Difference between BIS CRS and ISI Mark' }
              ]
            : undefined
    };
  });

  return [...CUSTOMER_COMMUNICATION_TOPICS, ...fromDays];
}

export const CHATBOT_TOPICS: ChatbotTopic[] = buildTopicsFromCurriculum();

function scoreTopic(query: string, topic: ChatbotTopic): number {
  const q = query.toLowerCase();
  let score = 0;
  for (const kw of topic.keywords) {
    if (q.includes(kw)) {
      score += kw.includes(' ') ? 12 : 6;
    }
  }
  const titleWords = topic.title.toLowerCase().split(/[^a-z0-9]+/);
  for (const w of titleWords) {
    if (w.length > 3 && q.includes(w)) score += 3;
  }
  return score;
}

export function processEmployeeChatQuery(
  rawInput: string,
  prevState: ChatSessionState
): BotTurnResponse {
  const q = rawInput.trim();
  const lower = q.toLowerCase();

  // Check ISO comparison specific prompt
  if (
    lower.includes('compare iso') ||
    lower.includes('which iso') ||
    (lower.includes('iso') && (lower.includes('table') || lower.includes('9001') || lower.includes('14001') || lower.includes('45001') || lower.includes('27001') || lower.includes('22000')))
  ) {
    const isoTopic = CHATBOT_TOPICS.find((t) => t.id === 'day-7')!;
    return {
      heading: 'ISO & Product Standards Decision Guide (IAF vs Non-IAF)',
      badge: 'Zero-Google ISO Lookup',
      bodyParagraphs: [
        'Use this internal rulebook before quoting ANY ISO certificate. Remember: Govt/GeM/OPTCL/PWD tenders ONLY accept IAF-accredited (NABCB/EGAC/UKAS) verified on iafcertsearch.org!'
      ],
      bullets: ISO_STANDARDS_MATRIX.map(
        (m) => `${m.standard} (${m.domain}) — Ideal: ${m.idealClients}. Turnaround: ${m.turnaround}.`
      ),
      links: isoTopic.portals,
      quickReplies: [
        'Start Day 7 ISO Workflow Step 1',
        'Show ISO client script',
        'BIS CRS vs ISI difference',
        'What if client asks for cheap ₹1,500 ISO?'
      ],
      nextState: { activeTopicId: 'day-7', stepIndex: 0, selectedSubBranch: prevState.selectedSubBranch }
    };
  }

  // Check State Branching inside Electrical License
  if (lower.includes('odisha') && (lower.includes('elbo') || lower.includes('electric') || prevState.activeTopicId === 'day-4')) {
    const day4 = CHATBOT_TOPICS.find((t) => t.id === 'day-4')!;
    return {
      heading: 'Odisha ELBO Electrical Contractor License — Step-by-Step SOP',
      badge: 'Odisha State Portal: eicelectricityodisha.nic.in',
      bodyParagraphs: [
        'Mandatory before bidding in TPCODL, TPNODL, TPSODL, TPWODL, OPTCL & Odisha PWD electrical works (3-year validity).',
        'First check whether the contractor holds matching SCC Supervisor permit (MV 650V vs HT 33kV) + at least 50% licensed Wireman permits not mapped anywhere else.'
      ],
      bullets: [
        'Portal: eicelectricityodisha.nic.in (Online Contractor / SCC / Wireman module)',
        'Instrument Testing: Megger (500V/1000V MV or 2500V/5000V HT) & Earth Tester calibrated at STL Bhubaneswar or NABL Lab (<1 year)',
        'Financial Proof: Scheduled Bank Solvency Certificate in Firm Name (Current Account)',
        'Mandatory Undertakings: Notarized exclusive employment affidavits of Supervisor & Wiremen + GST/Trade License'
      ],
      copyableScript: day4.clientScripts[0],
      links: [{ label: 'Odisha ELBO Official Portal', url: 'https://eicelectricityodisha.nic.in/' }],
      quickReplies: [
        'Next step',
        'Show Odisha document checklist',
        'Common ELBO rejection traps',
        'Ask for payment script'
      ],
      nextState: { activeTopicId: 'day-4', stepIndex: 0, selectedSubBranch: 'odisha' }
    };
  }

  if ((lower.includes('west bengal') || lower.includes('wb') || lower.includes('grips')) && (lower.includes('electric') || prevState.activeTopicId === 'day-4')) {
    const day4 = CHATBOT_TOPICS.find((t) => t.id === 'day-4')!;
    return {
      heading: 'West Bengal Directorate of Electricity — Class I & II + GRIPS SOP',
      badge: 'WB e-District + GRIPS Challan',
      bodyParagraphs: [
        'Issued by Directorate of Electricity, Govt of West Bengal (Class II = LT up to 415V/650V; Class I = HT/EHT). Mandatory for WBSEDCL, CESC & WBSETCL tenders.',
        'Critical West Bengal Trap: Municipal Trade License (KMC / Municipality) MUST explicitly print "Electrical Contractor" under Nature of Trade — generic "Hardware" or "Supply" triggers rejection!'
      ],
      bullets: [
        'Application Portal: edistrict.wb.gov.in',
        'Challan Gateway: wbifms.gov.in/GRIPS/ (Head 0043 Electrical Inspectorate Fees)',
        'Technical Staff: Valid WB SCC Supervisor + Wireman Permits with Non-Conflict Affidavits',
        'Calibration & Solvency: NABL Test Report for Megger/Earth Tester + Scheduled Bank Solvency'
      ],
      copyableScript: day4.clientScripts[2],
      links: [
        { label: 'West Bengal e-District Portal', url: 'https://edistrict.wb.gov.in/' },
        { label: 'WB GRIPS Finance Challan', url: 'https://wbifms.gov.in/GRIPS/' }
      ],
      quickReplies: [
        'Next step',
        'Show WB document checklist',
        'Common GRIPS / WB traps',
        'How to ask for payment?'
      ],
      nextState: { activeTopicId: 'day-4', stepIndex: 0, selectedSubBranch: 'west-bengal' }
    };
  }

  // Iterative navigation within active topic
  const activeTopic = prevState.activeTopicId
    ? CHATBOT_TOPICS.find((t) => t.id === prevState.activeTopicId)
    : null;

  const isNextCmd = /^(next|next step|done|continue|step next|proceed|what next|move on)$/i.test(q) || lower.includes('next step');
  const isPrevCmd = /^(prev|previous|back|previous step|go back)$/i.test(q);
  const isStep1Cmd = lower.includes('step 1') || lower.includes('start workflow') || lower.includes('guide me step');

  if (activeTopic && (isNextCmd || isPrevCmd || isStep1Cmd)) {
    let newIndex = prevState.stepIndex;
    if (isStep1Cmd) newIndex = 0;
    else if (isNextCmd) newIndex = prevState.stepIndex + 1;
    else if (isPrevCmd) newIndex = Math.max(0, prevState.stepIndex - 1);

    if (newIndex >= activeTopic.steps.length) {
      return {
        heading: `Workflow Complete: ${activeTopic.title}`,
        badge: 'All SOP Steps Verified',
        bodyParagraphs: [
          `You have stepped through all ${activeTopic.steps.length} execution phases of ${activeTopic.title}.`,
          `Fees & Handover Note: ${activeTopic.feeAndPenalties}`
        ],
        bullets: [
          'Save all SRN / ARN / Portal Payment Receipts inside the client folder.',
          'Deliver final PDF kit via Email & WhatsApp and pitch annual compliance retainer if Pvt Ltd / LLP / GST.'
        ],
        quickReplies: [
          'Show client payment script',
          'Show common portal errors',
          'Switch to another service workflow'
        ],
        nextState: { activeTopicId: activeTopic.id, stepIndex: activeTopic.steps.length - 1, selectedSubBranch: prevState.selectedSubBranch }
      };
    }

    const st = activeTopic.steps[newIndex];
    const hasMore = newIndex < activeTopic.steps.length - 1;
    return {
      heading: `${activeTopic.title} — Step ${newIndex + 1} of ${activeTopic.steps.length}: ${st.title}`,
      badge: `Owner: ${st.actor} • SLA: ${st.sla}`,
      bodyParagraphs: [
        `Action to Perform: ${st.guidance}`,
        `CRITICAL TRAP TO AVOID: ${st.watchOut}`
      ],
      links: activeTopic.portals.slice(0, 2),
      quickReplies: [
        ...(hasMore ? ['Next step'] : ['Complete workflow']),
        ...(newIndex > 0 ? ['Previous step'] : []),
        'What documents needed?',
        'Show client script',
        'Common portal errors'
      ],
      nextState: { activeTopicId: activeTopic.id, stepIndex: newIndex, selectedSubBranch: prevState.selectedSubBranch }
    };
  }

  // Contextual sub-queries within active topic (Docs / Scripts / Fees / Errors / Portals)
  if (activeTopic) {
    const mentionsAnotherTopic = CHATBOT_TOPICS.some(
      (t) => t.id !== activeTopic.id && scoreTopic(q, t) >= 12
    );

    if (!mentionsAnotherTopic) {
      if (lower.includes('script') || lower.includes('whatsapp') || lower.includes('what to say') || lower.includes('what to reply') || lower.includes('reply')) {
        const picked =
          lower.includes('payment') || lower.includes('objection')
            ? activeTopic.clientScripts.find((s) => s.label.toLowerCase().includes('payment') || s.label.toLowerCase().includes('objection')) || activeTopic.clientScripts[0]
            : lower.includes('reject') || lower.includes('blurry') || lower.includes('old')
              ? activeTopic.clientScripts.find((s) => s.label.toLowerCase().includes('reject') || s.label.toLowerCase().includes('fix')) || activeTopic.clientScripts[0]
              : lower.includes('doc')
                ? activeTopic.clientScripts.find((s) => s.label.toLowerCase().includes('doc')) || activeTopic.clientScripts[0]
                : activeTopic.clientScripts[0];
        return {
          heading: `Copy-Ready Client Message — ${activeTopic.title}`,
          badge: picked ? picked.label : 'Client Communication SOP',
          bodyParagraphs: [
            'Copy and personalize the bracketed fields before sending to the customer on WhatsApp or Email:'
          ],
          copyableScript: picked,
          quickReplies: [
            'Next step',
            'What documents needed?',
            'Payment objection script',
            'Show fees & penalties'
          ],
          nextState: prevState
        };
      }

      if (lower.includes('doc') || lower.includes('checklist') || lower.includes('paper')) {
        return {
          heading: `Mandatory Documents — ${activeTopic.title}`,
          badge: 'Pre-Upload KYC Audit Checklist',
          bodyParagraphs: [
            'Collect clear color PDFs only. Reject blurry phone crops or >60-day utility bills before submitting on the portal:'
          ],
          bullets: activeTopic.documents,
          copyableScript: activeTopic.clientScripts.find((s) => s.label.toLowerCase().includes('doc')),
          quickReplies: ['How to reject blurry/expired docs?', 'Next step', 'Show fees & penalties'],
          nextState: prevState
        };
      }

      if (lower.includes('fee') || lower.includes('penalty') || lower.includes('cost') || lower.includes('challan') || lower.includes('price')) {
        return {
          heading: `Fees, Challans & Penalty Rules — ${activeTopic.title}`,
          badge: 'Transparent Pricing Policy',
          bodyParagraphs: [activeTopic.feeAndPenalties],
          copyableScript: activeTopic.clientScripts.find((s) => s.label.toLowerCase().includes('payment')),
          quickReplies: ['What if client says pay after certificate?', 'Next step', 'Show portal links'],
          nextState: prevState
        };
      }

      if (lower.includes('error') || lower.includes('trap') || lower.includes('fail') || lower.includes('problem') || lower.includes('notice') || lower.includes('reject')) {
        return {
          heading: `Portal Errors & Rejection Fixes — ${activeTopic.title}`,
          badge: 'Internal Troubleshooting Desk',
          bodyParagraphs: ['Use these exact resolution steps before escalating to CA/CS Reviewer:'],
          bullets: activeTopic.commonErrors.map((e) => `${e.error}  ->  FIX: ${e.fix}`),
          links: activeTopic.portals,
          quickReplies: ['Next step', 'Show polite doc fix message', 'Show official portals'],
          nextState: prevState
        };
      }

      if (lower.includes('portal') || lower.includes('link') || lower.includes('url') || lower.includes('website')) {
        return {
          heading: `Official Govt Portals — ${activeTopic.title}`,
          badge: 'Direct Portal Bookmarks',
          bodyParagraphs: ['Always use official government gateways (never third-party lookalike ads):'],
          links: activeTopic.portals,
          quickReplies: ['Step 1 guidance', 'What documents needed?', 'Show common errors'],
          nextState: prevState
        };
      }
    }
  }

  // Score all topics for a fresh match
  const scored = CHATBOT_TOPICS.map((t) => ({ topic: t, score: scoreTopic(q, t) })).sort(
    (a, b) => b.score - a.score
  );

  const best = scored[0];
  if (!best || best.score < 3) {
    return {
      heading: 'Bizforgex Employee SOP Copilot — Ask Any Workflow Question',
      badge: 'Iterative Guidance Mode',
      bodyParagraphs: [
        'I did not catch the exact service or error keyword from your message. Pick a quick workflow below or type keywords like "Odisha ELBO HT", "GST REG-03 notice", "LLP Form 3 penalty", "How to ask for payment", or "emSigner error".'
      ],
      quickReplies: [
        'How to respond to a customer enquiry?',
        'How to ask for documents & payment?',
        'Electrical Contractor License (Odisha ELBO vs WB)',
        'SPICe+ Part A & Part B (Pvt Ltd)',
        'GST REG-01 & REG-03 Notice Reply',
        'ISO / BIS / CE Certification Rules'
      ],
      nextState: { activeTopicId: null, stepIndex: 0, selectedSubBranch: null }
    };
  }

  const chosen = best.topic;
  const firstStep = chosen.steps[0];
  return {
    heading: chosen.title,
    badge: `${chosen.category} • ${chosen.steps.length}-Step SOP`,
    bodyParagraphs: [
      chosen.summary,
      `Step 1 of ${chosen.steps.length} (${firstStep.actor} • SLA ${firstStep.sla}): ${firstStep.guidance}`,
      `Watch Out: ${firstStep.watchOut}`
    ],
    bullets: chosen.documents.slice(0, 4),
    links: chosen.portals.slice(0, 2),
    copyableScript: chosen.clientScripts[0],
    quickReplies: [
      'Next step',
      'What documents needed?',
      'Fees & penalty rules',
      'Common portal errors',
      'Show client payment script',
      ...(chosen.clarifyingBranches ? chosen.clarifyingBranches.map((b) => b.label) : [])
    ],
    nextState: { activeTopicId: chosen.id, stepIndex: 0, selectedSubBranch: null }
  };
}
