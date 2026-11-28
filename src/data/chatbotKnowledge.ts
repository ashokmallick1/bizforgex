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

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text?: string;
  botResponse?: BotTurnResponse;
}

export function createInitialChatMessages(day: number, title: string): ChatMessage[] {
  return [
    {
      id: 'welcome-bot',
      sender: 'bot',
      botResponse: {
        heading: 'Bizforgex Internal SOP Copilot (Zero-Google Assistant)',
        badge: 'Iterative Multi-Step Guidance Ready',
        bodyParagraphs: [
          `Hi! I know every Bizforgex workflow (Days 1–10), Odisha ELBO & West Bengal Electrical rules, GST REG-03 replies, ISO/BIS standards, Missing Electricity Bill workarounds, State Stamp Duties, GeM/Startup/NGO setup, and Client Enquiry -> Document -> Payment scripts.`,
          `Ask any question in plain English — and type "Next step" or tap follow-up chips to walk through the complete SOP iteratively.`
        ],
        quickReplies: [
          `Walk me through Day ${day}: ${title.split(':')[0].slice(0, 32)}`,
          'How to respond to a customer enquiry?',
          'How to ask for documents & reject blurry files?',
          'How to ask for payment & handle objections?',
          'Electrical Contractor License (Odisha vs WB)',
          'What if client has no electricity bill?',
          'Odisha vs West Bengal Stamp Duty',
          'GeM, DPIIT Startup India & Section 8 NGO'
        ],
        nextState: { activeTopicId: null, stepIndex: 0, selectedSubBranch: null }
      }
    }
  ];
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
  },
  {
    id: 'missing-electricity-bill',
    title: 'Client Missing Electricity Bill / Premises Proof Workarounds (MCA & GST)',
    category: 'Zero-Google Premises Desk',
    keywords: [
      'no electricity bill', 'electricity bill missing', 'utility bill', 'khata', 'property tax',
      'sale deed', 'landlord bill', 'old bill', 'water bill', 'gas bill', 'coworking', 'virtual office'
    ],
    summary:
      'What to collect when a client does not have an Electricity Bill in their name (e.g., commercial complex, joint family property, newly purchased flat, or coworking hub).',
    steps: [
      {
        title: 'Check Primary Valid Utility Alternatives (<60 Days)',
        actor: 'Compliance Executive',
        sla: 'Hour 0–2',
        guidance:
          'Under MCA SPICe+ & GST REG-01, valid alternatives to Electricity Bill are: Piped PNG Gas Bill, Municipal Water Bill, Postpaid Landline/Broadband Bill on fixed address, OR latest Municipal Property/Holding Tax Receipt.',
        watchOut: 'Never accept Mobile Postpaid bills — CRC & GST officers reject mobile numbers for Registered Office.'
      },
      {
        title: 'Match Ownership Chain (Owned vs Rented vs Family Consent)',
        actor: 'Compliance Executive',
        sla: 'Same Day',
        guidance:
          'If utility bill is in Grandfather/Father/Landlord name: attach Registered Sale Deed/Khata + Landlord Signed Consent Letter/NOC + Landlord PAN/Aadhaar.',
        watchOut: 'Submitting Consent Letter alone without underlying owner tax/utility bill triggers instant GST REG-03 notice.'
      },
      {
        title: 'Verify Co-Working / Virtual Office Seat Agreements',
        actor: 'CA / CS Reviewer',
        sla: 'Pre-Filing',
        guidance:
          'For Virtual Offices: attach Coworking GST Certificate + Board Authorization + Desk Service Agreement + Master Premises Utility Bill.',
        watchOut: 'Verify whether multiple GSTINs on the same coworking suite trigger biometric site check in that ward.'
      }
    ],
    documents: [
      'Alternative 1: Latest Municipal Holding / Property Tax Receipt',
      'Alternative 2: Piped Gas / Municipal Water / Fixed Broadband Bill (<60 days)',
      'Alternative 3: Registered Sale Deed / Index II + Owner NOC + Rent Agreement'
    ],
    feeAndPenalties: 'Zero extra govt fee — prevents ₹1,000 MCA RUN loss or 15-day GST REG-03 rejection.',
    portals: [],
    clientScripts: [
      {
        label: 'No Electricity Bill Alternative Request',
        text: 'No problem [Client Name]ji! If the electricity meter is shared or unavailable in your name, you can share ANY ONE of these valid govt proofs:\n1. Latest Municipal Holding / Property Tax Receipt\n2. Piped Gas or Municipal Water Bill (<60 days old)\n3. Property Registered Sale Deed / Khata + signed Landlord NOC.\nOur team will format the ownership chain cleanly!'
      }
    ],
    commonErrors: [
      {
        error: 'Client sends Mobile Postpaid bill or Airtel Fiber PDF without installation address',
        fix: 'Ask for Fixed Landline/Broadband bill showing full installation floor & PIN code, or Municipal Tax Receipt.'
      }
    ]
  },
  {
    id: 'stamp-duty-states',
    title: 'State Stamp Duty Comparison (Odisha, West Bengal, Maharashtra, Delhi, Karnataka)',
    category: 'Zero-Google Fee & Stamp Desk',
    keywords: [
      'stamp duty', 'odisha stamp duty', 'west bengal stamp duty', 'authorized capital',
      'e-moa stamp', 'llp stamp paper', 'roc bench', 'maharashtra', 'delhi', 'karnataka'
    ],
    summary:
      'State-wise Stamp Duty differences directly change Pvt Ltd Incorporation (SPICe+ Part B) & LLP Agreement budgets — check state tier BEFORE quoting fixed prices.',
    steps: [
      {
        title: 'Check Authorized Capital vs State Stamp Schedule',
        actor: 'Compliance Executive',
        sla: 'Before Quote',
        guidance:
          'Up to ₹1 Lakh / ₹10 Lakh Authorized Capital: Delhi & Odisha keep SPICe+ e-MOA/AOA + Form INC-7/2 stamp duties low (~₹500–₹2,100), whereas West Bengal, Kerala, Punjab & Madhya Pradesh charge significantly higher capital-slab stamp duties!',
        watchOut: 'Recommending ₹15 Lakh Authorized Capital in West Bengal on Day 1 inflates client stamp duty needlessly; keep initial Authorized Capital at ₹1L–₹5L unless tender/investor requires ₹10L+.'
      },
      {
        title: 'Compute State Non-Judicial Stamp Paper for LLP Form 3 Agreement',
        actor: 'CA / CS Reviewer',
        sla: 'Pre-Notary',
        guidance:
          'LLP Agreement stamp value follows each state Stamp Act Schedule based on Total Capital Contribution (e.g. Odisha ₹500–₹1,000 for up to ₹1L–₹10L; Maharashtra/Karnataka/WB higher %).',
        watchOut: 'Buying ₹100 e-Stamp when state requires ₹500+ triggers Form 3 Resubmission or inadequate stamp penalty.'
      }
    ],
    documents: [
      'Proposed State of Registered Office (Pin Code + ROC Jurisdiction)',
      'Authorized & Paid-up Capital amount (₹1L / ₹5L / ₹10L / ₹15L)'
    ],
    feeAndPenalties:
      'Always verify exact figure on MCA Fee Calculator (mca.gov.in) after typing State + Authorized Capital before issuing final Proforma.',
    portals: [
      {
        label: 'MCA Official Stamp Duty Calculator',
        url: 'https://www.mca.gov.in/content/mca/global/en/mca/fee-calculator/fee-calculator.html'
      }
    ],
    clientScripts: [
      {
        label: 'Explaining State Stamp Duty Before Quoting',
        text: 'Quick tip to optimize your Govt fee [Client Name]ji: Starting with ₹1 Lakh Authorized Capital (fully upgradeable anytime later via SH-7) keeps State Stamp Duty lowest in [State], whereas starting at ₹15 Lakhs adds extra State Stamp Challan charges.'
      }
    ],
    commonErrors: [
      {
        error: 'Quoting flat ₹6,999 "All-Inclusive Pvt Ltd" in West Bengal / Kerala for ₹15L Capital',
        fix: 'Quote Statutory State Stamp Duty at actuals verified on MCA Fee Calculator.'
      }
    ]
  },
  {
    id: 'gem-startup-ngo',
    title: 'GeM Portal Seller, DPIIT Startup India, Section 8 NGO & EPFO/ESIC SOP',
    category: 'Government & Growth Registrations',
    keywords: [
      'gem', 'gem portal', 'startup india', 'dpiit', '80-iac', 'section 8', 'ngo', '12a', '80g',
      'darpan', 'epfo', 'esic', 'pf', 'shram suvidha', 'tender registration'
    ],
    summary:
      'Execution steps for high-demand tender & funding registrations: GeM Seller Account (Caution Money + OEM), DPIIT Startup Recognition, Section 8 NGO (INC-12), and EPFO/ESIC.',
    steps: [
      {
        title: 'GeM Portal Seller Account (gem.gov.in)',
        actor: 'Compliance Executive',
        sla: '2–3 Days',
        guidance:
          'Verify Authorized Signatory Aadhaar-linked Mobile + Company PAN + ITR (or Startup exemption) + Cancelled Cheque + Udyam -> Complete Seller profile (100%) + deposit GeM Caution Money tier to bid on Govt tenders.',
        watchOut: 'Contractors with Udyam & Startup India get EMD exemption in major GeM bids!'
      },
      {
        title: 'DPIIT Startup India Recognition (startupindia.gov.in)',
        actor: 'Compliance Executive',
        sla: '3–7 Days',
        guidance:
          'Eligible ONLY for Pvt Ltd, LLP, or Registered Partnership (<10 yrs old, turnover <₹100 Cr, innovative/scalable model). Draft clear Innovation Write-up + Pitch Deck (PDF) -> Submit on NSWS/Startup India portal.',
        watchOut: 'Proprietorships are NOT eligible for DPIIT Recognition! Upgrade proprietorship to Pvt Ltd/LLP first.'
      },
      {
        title: 'Section 8 NGO + Darpan + 12A / 80G Tax Exemptions',
        actor: 'CA / CS Reviewer',
        sla: '10–18 Days',
        guidance:
          'Reserve unique NGO name (Suffix like Foundation / Council / Association) -> Draft Charitable Objects (INC-13 MOA) -> Submit SPICe+ (INC-12 license inbuilt) -> Apply NITI Aayog NGO Darpan + Form 10A (12A & 80G).',
        watchOut: 'Profits/Surplus cannot be distributed as dividends; minimum 2 Directors mandatory.'
      }
    ],
    documents: [
      'GeM: PAN, Aadhaar, Cancelled Cheque, Udyam, 3-yr ITR (if non-startup)',
      'DPIIT Startup: COI/LLPIN + 1-page Innovation Pitch Deck + Website/Product snapshots',
      'EPFO/ESIC: Auto-allotted in AGILE-PRO-S during incorporation or separately on Shram Suvidha (mandatory >=20 employees for EPF, >=10 for ESIC)'
    ],
    feeAndPenalties:
      'GeM Portal Caution Money (₹5,000 to ₹25,000 refundable deposit held in buyer/seller GeM wallet depending on turnover) | DPIIT Startup Recognition Govt Fee = ₹0.',
    portals: [
      { label: 'GeM Official Portal', url: 'https://gem.gov.in/' },
      { label: 'Startup India Portal', url: 'https://www.startupindia.gov.in/' },
      { label: 'Shram Suvidha (EPFO/ESIC)', url: 'https://shramsuvidha.gov.in/' }
    ],
    clientScripts: [
      {
        label: 'Pitching Udyam + DPIIT + GeM Bundle to Startups',
        text: 'Namaste [Client Name]ji! Since you want to bid on Govt tenders & claim 50% Trademark discount, we can bundle: (1) Udyam MSME (Zero govt fee), (2) DPIIT Startup Recognition (Tax & EMD benefits), and (3) GeM Seller Profile Setup cleanly within 5–7 days!'
      }
    ],
    commonErrors: [
      {
        error: 'Client tries applying DPIIT Startup Recognition on a Sole Proprietorship',
        fix: 'DPIIT rules strictly restrict recognition to Pvt Ltd, LLP, or Registered Partnership.'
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

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function matchesKeyword(query: string, kw: string): boolean {
  if (kw.length <= 3 && !kw.includes(' ')) {
    return new RegExp(`\\b${escapeRegex(kw)}\\b`, 'i').test(query);
  }
  return query.includes(kw);
}

function scoreTopic(query: string, topic: ChatbotTopic): number {
  const q = query.toLowerCase();
  let score = 0;
  for (const kw of topic.keywords) {
    if (matchesKeyword(q, kw)) {
      score += kw.includes(' ') ? 12 : 6;
    }
  }
  const titleWords = topic.title.toLowerCase().split(/[^a-z0-9]+/);
  for (const w of titleWords) {
    if (w.length > 3 && matchesKeyword(q, w)) score += 3;
  }
  return score;
}

export function processEmployeeChatQuery(
  rawInput: string,
  prevState: ChatSessionState
): BotTurnResponse {
  const q = rawInput.trim();
  const lower = q.toLowerCase();

  // Menu / switch workflow reset command
  if (
    lower.includes('switch to another') ||
    lower === 'menu' ||
    lower === 'all workflows' ||
    lower === 'help'
  ) {
    return {
      heading: 'Select Any Bizforgex Compliance or Client Workflow',
      badge: 'Workflow Switcher',
      bodyParagraphs: [
        'Choose a workflow below or type any service, state, form number (e.g., SPICe+, ELBO, GRIPS, GST REG-03, TM-A, ISO, BIS, FSSAI, SPCB, ROC), or client objection:'
      ],
      quickReplies: [
        'How to respond to a customer enquiry?',
        'Electrical Contractor License (Odisha vs WB)',
        'SPICe+ Part A & Part B (Pvt Ltd)',
        'LLP FiLLiP & Form 3 Penalty Rules',
        'GST REG-01 & REG-03 Clarification',
        'ISO / BIS / CE Certification Guide',
        'What if client has no electricity bill?',
        'Odisha vs West Bengal Stamp Duty'
      ],
      nextState: { activeTopicId: null, stepIndex: 0, selectedSubBranch: null }
    };
  }

  // Dedicated BIS CRS vs ISI vs CE comparison handler
  if (
    (lower.includes('bis') && (lower.includes('crs') || lower.includes('isi') || lower.includes('diff') || lower.includes('rule'))) ||
    lower.includes('crs vs isi')
  ) {
    const isoTopic = CHATBOT_TOPICS.find((t) => t.id === 'day-7')!;
    return {
      heading: 'BIS CRS vs BIS ISI Mark vs CE Marking — Exact Operational Guide',
      badge: 'Zero-Google Product Conformity Desk',
      bodyParagraphs: [
        'Use this breakdown whenever an Indian manufacturer or electronics/machinery exporter asks which product certification applies:'
      ],
      bullets: [
        'BIS CRS (Compulsory Registration Scheme): Mandatory for Electronics, IT Hardware, LED Drivers/Bulbs, Power Adapters, Batteries & Solar Modules under MeitY QCOs. Process: Sample tested at BIS-recognized lab -> Online registration on manakonline.in (NO factory visit). Turnaround: 15–25 days.',
        'BIS ISI Mark (Scheme I): Mandatory for Steel, Cement, Electrical Cables, Household Appliances, Toys & Helmets. Process: Mandatory BIS Officer Factory Audit + in-house lab verification + sample testing. Turnaround: 30–45 days.',
        'CE Marking (EU Exports): Required for EEA/European markets under LVD, EMC & Machinery directives -> Technical Construction File + Test Reports + EU Declaration of Conformity (DoC).'
      ],
      links: isoTopic.portals,
      quickReplies: [
        'Compare ISO 9001, 14001, 45001 & 27001',
        'Start Day 7 ISO Workflow Step 1',
        'Show client script',
        'Switch to another service workflow'
      ],
      nextState: { activeTopicId: 'day-7', stepIndex: 0, selectedSubBranch: prevState.selectedSubBranch }
    };
  }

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
        'Payment objection script'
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
      copyableScript: day4.clientScripts[0],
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

  const isNextCmd =
    /^(next|next step|done|continue|step next|proceed|what next|move on|complete workflow|finish workflow)$/i.test(q) ||
    lower.includes('next step') ||
    lower.includes('complete workflow');
  const isPrevCmd = /^(prev|previous|back|previous step|go back)$/i.test(q);
  const isStep1Cmd = lower.includes('step 1') || lower.includes('start workflow') || lower.includes('guide me step');

  if (activeTopic && (isNextCmd || isPrevCmd || isStep1Cmd)) {
    let newIndex = prevState.stepIndex;
    if (isStep1Cmd) newIndex = 0;
    else if (lower.includes('complete workflow')) newIndex = activeTopic.steps.length;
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
    const isExplicitSubFollowUp =
      lower.includes('script') ||
      lower.includes('reject blurry') ||
      lower.includes('expired doc') ||
      lower.includes('polite doc fix') ||
      lower.includes('what documents needed') ||
      lower.includes('fees & penalty') ||
      lower.includes('common portal error') ||
      lower.includes('official portal') ||
      lower.includes('payment objection');

    const mentionsAnotherTopic =
      !isExplicitSubFollowUp &&
      CHATBOT_TOPICS.some(
        (t) => t.id !== activeTopic.id && !t.id.startsWith('cust-') && scoreTopic(q, t) >= 12
      );

    if (!mentionsAnotherTopic) {
      if (
        lower.includes('reject blurry') ||
        lower.includes('expired doc') ||
        lower.includes('polite doc fix') ||
        (lower.includes('reject') && lower.includes('doc'))
      ) {
        const fixScript =
          activeTopic.clientScripts.find(
            (s) => s.label.toLowerCase().includes('reject') || s.label.toLowerCase().includes('fix')
          ) || activeTopic.clientScripts[0];
        return {
          heading: `Polite Defective Upload Rejection — ${activeTopic.title}`,
          badge: fixScript ? fixScript.label : 'KYC QA Rejection Script',
          bodyParagraphs: [
            'Never upload blurry phone photos or >60-day utility bills. Send this exact polite message to protect the client’s statutory challan:'
          ],
          copyableScript: fixScript,
          quickReplies: ['Next step', 'Show client payment script', 'Common portal errors'],
          nextState: prevState
        };
      }

      if (lower.includes('script') || lower.includes('whatsapp') || lower.includes('what to say') || lower.includes('what to reply') || lower.includes('reply')) {
        const picked =
          lower.includes('objection') || lower.includes('pay after') || lower.includes('cheap')
            ? activeTopic.clientScripts.find((s) => s.label.toLowerCase().includes('objection')) ||
              activeTopic.clientScripts.find((s) => s.label.toLowerCase().includes('payment')) ||
              activeTopic.clientScripts[0]
            : lower.includes('payment')
              ? activeTopic.clientScripts.find((s) => s.label.toLowerCase().includes('payment')) || activeTopic.clientScripts[0]
              : lower.includes('reject') || lower.includes('blurry') || lower.includes('old') || lower.includes('fix')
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
