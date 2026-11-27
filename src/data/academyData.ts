export interface WorkflowStep {
  step: number;
  title: string;
  actor: 'Client' | 'Compliance Executive' | 'Govt Portal' | 'CA / CS Reviewer';
  action: string;
  sla: string;
  commonTrap: string;
}

export interface VideoReference {
  title: string;
  channelHint: string;
  duration: string;
  searchQuery: string;
  keyTakeaways: string[];
}

export interface OfficialReference {
  label: string;
  url: string;
  purpose: string;
}

export interface DayExercise {
  id: string;
  title: string;
  scenario: string;
  deliverable: string;
  passingCriteria: string;
}

export type SimulatorType =
  | 'spice-part-a'
  | 'spice-part-b'
  | 'llp-form3'
  | 'electrical-license'
  | 'gst-reg'
  | 'trademark-tma'
  | 'iso-bis-ce'
  | 'fssai-psara'
  | 'spcb-factory-iec'
  | 'roc-annual-exam';

export interface AcademyDayModule {
  day: number;
  code: string;
  title: string;
  track: 'Incorporation' | 'Electrical & State' | 'Tax & IP' | 'ISO, BIS & Safety' | 'ROC & Governance';
  theoryHours: number;
  handsOnHours: number;
  summary: string;
  learningOutcomes: string[];
  theoryTopics: {
    duration: string;
    topic: string;
    notes: string[];
  }[];
  workflow: WorkflowStep[];
  simulatorType: SimulatorType;
  simulatorTitle: string;
  simulatorGoal: string;
  youtubeReferences: VideoReference[];
  officialReferences: OfficialReference[];
  exercise: DayExercise;
  checklistDownloads: string[];
}

export const ISO_STANDARDS_MATRIX = [
  {
    standard: 'ISO 9001:2015',
    domain: 'Quality Management System (QMS)',
    idealClients: 'Pvt Ltd startups, Govt tender bidders (PWD/OPTCL/GeM), Manufacturers, Agencies',
    accreditationRule: 'IAF (EGAC/NABCB/UKAS) mandatory for Govt tenders; Non-IAF for basic branding',
    auditStages: 'Stage 1 (Documentation Review: Quality Manual, SOPs) → Stage 2 (Process Audit)',
    validity: '3 Years (Annual Surveillance Audit Year 1 & 2)',
    turnaround: '5 - 7 Days'
  },
  {
    standard: 'ISO 14001:2015',
    domain: 'Environmental Management System (EMS)',
    idealClients: 'Factories, Civil/Electrical contractors, Mining, Waste & Chemical units',
    accreditationRule: 'Often bundled with ISO 9001 + ISO 45001 (IMS Integrated Management System)',
    auditStages: 'Environmental Aspect-Impact Register + SPCB legal compliance register review',
    validity: '3 Years (Annual Surveillance)',
    turnaround: '5 - 10 Days'
  },
  {
    standard: 'ISO 45001:2018',
    domain: 'Occupational Health & Safety (OH&S)',
    idealClients: 'HT/EHT Electrical Contractors, Construction firms, Security Agencies (PSARA)',
    accreditationRule: 'Crucial for DISCOM/OPTCL/NTPC/Railways safety qualification bids',
    auditStages: 'Hazard Identification & Risk Assessment (HIRA) + PPE & Safety Gear audit',
    validity: '3 Years (Annual Surveillance)',
    turnaround: '5 - 10 Days'
  },
  {
    standard: 'ISO/IEC 27001:2022',
    domain: 'Information Security Management (ISMS)',
    idealClients: 'SaaS startups, FinTech, IT Outsourcing, Healthcare Tech, BPOs',
    accreditationRule: 'IAF accredited strictly recommended for Enterprise/EU/US client contracts',
    auditStages: 'Statement of Applicability (SoA — 93 controls), Asset Risk Assessment, VAPT check',
    validity: '3 Years (Annual Surveillance)',
    turnaround: '10 - 15 Days'
  },
  {
    standard: 'ISO 22000:2018 / HACCP',
    domain: 'Food Safety Management System (FSMS)',
    idealClients: 'Food manufacturers, Cloud kitchens, Dairy/Spice exporters, Cold storage',
    accreditationRule: 'Complements FSSAI State/Central license & APEDA export registration',
    auditStages: 'HACCP plan, Critical Control Points (CCPs), Hygiene & Traceability records',
    validity: '3 Years (Annual Surveillance)',
    turnaround: '7 - 12 Days'
  },
  {
    standard: 'CE Marking & BIS (ISI / CRS)',
    domain: 'Product Conformity & Safety Standards',
    idealClients: 'Electronics (LED, Adapters, Batteries), Steel, Toys, Industrial Machinery exporters',
    accreditationRule: 'BIS CRS/ISI is statutory (Govt of India QCO); CE Technical File for EU exports',
    auditStages: 'Lab Sample Testing (BIS/NABL recognized lab) → Technical File / DoC / Factory Audit',
    validity: '1 - 2 Years (BIS) / Product Lifecycle (CE)',
    turnaround: '15 - 45 Days'
  }
];

export const ACADEMY_MODULES: AcademyDayModule[] = [
  {
    day: 1,
    code: 'BFX-D01',
    title: 'MCA V3 Ecosystem, Class 3 DSC, DIN & SPICe+ Part A Name Approval',
    track: 'Incorporation',
    theoryHours: 3,
    handsOnHours: 5,
    summary:
      'Master Indian corporate structures, MCA V3 portal architecture, Digital Signature (DSC) token configuration, and foolproof company name reservation under Companies (Incorporation) Rules 8 & 8A.',
    learningOutcomes: [
      'Advise founders accurately between Pvt Ltd, LLP, OPC, Partnership, and Section 8 structures.',
      'Execute clean Trademark + MCA Name Availability searches to avoid Rule 8A rejections.',
      'Configure emBridge/emSigner drivers and register Business User vs Registered User roles on MCA V3.',
      'File SPICe+ Part A with exact 5-digit NIC 2008 industrial activity codes.'
    ],
    theoryTopics: [
      {
        duration: '1.0 Hr',
        topic: 'Indian Entity Structuring & Jurisdiction Mapping',
        notes: [
          'Sole Proprietorship (Zero separation, unlimited liability) vs Partnership Firm (ROF optional, max 50 partners) vs LLP (Limited liability, Form 3/8/11) vs OPC (1 shareholder + 1 nominee) vs Private Limited (2–200 shareholders, ESOP/VC ready).',
          'State ROC Jurisdiction mapping: ROC Cuttack (Odisha), ROC Kolkata (West Bengal), ROC Mumbai/Pune (Maharashtra), ROC Delhi, ROC Bengaluru.'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'Rule 8 & Rule 8A Name Reservation + IP India Conflict Screening',
        notes: [
          'Two-part name anatomy: Prefix/Unique Word (e.g., "Kalinga") + Object Word (e.g., "Powergrid") + Suffix ("Private Limited").',
          'Rule 8A Phonetic & Visual Identity check: Pluralization, spacing, phonetic equivalents ("Kwik" vs "Quick"), and domain suffixes (.com, .in) do NOT make a name unique.',
          'Prohibited words requiring Central Govt/RBI/SEBI approval: "National", "Bank", "Insurance", "Exchange", "Venture Capital", "Nidhi" without compliance.'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'DSC Class 3 Procurement, emBridge Setup & MCA V3 Roles',
        notes: [
          'Individual Class 3 Signing DSC (2-year validity) via eMudhra / Capricorn / VSign: Aadhaar OTP + Video KYC.',
          'Associating DSC on MCA V3 requires Role Check ("Director / Partner / Professional") under Business User ID.'
        ]
      }
    ],
    workflow: [
      {
        step: 1,
        title: 'Collect Proposed Names & Main Objects',
        actor: 'Client',
        action: 'Client submits 3–4 proposed business names and clear description of revenue activities.',
        sla: 'Hour 0–2',
        commonTrap: 'Vague descriptions like "General Trading and IT" trigger CRC resubmission.'
      },
      {
        step: 2,
        title: 'IP India Trademark + MCA Public Search',
        actor: 'Compliance Executive',
        action: 'Search Public Search on ipindiaonline.gov.in across relevant Nice classes + MCA Check Company Name.',
        sla: 'Hour 2–4',
        commonTrap: 'Missing phonetically identical registered trademarks under Rule 8A causes instant ₹1,000 fee loss.'
      },
      {
        step: 3,
        title: 'NIC Code Mapping & SPICe+ Part A Filing',
        actor: 'Compliance Executive',
        action: 'Map primary 5-digit NIC 2008 code and submit SPICe+ Part A with ₹1,000 MCA challan.',
        sla: 'Day 1 EOD',
        commonTrap: 'Submitting only 1 name when confident vs utilizing 2 names wisely; mismatching object word with NIC code.'
      },
      {
        step: 4,
        title: 'CRC Scrutiny & Name Approval Letter',
        actor: 'Govt Portal',
        action: 'Central Registration Centre (Manesar) approves or raises 15-day Resubmission remark.',
        sla: '1–3 Working Days',
        commonTrap: 'Approved name stays valid for only 20 days (new company)—Part B must be filed before expiry!'
      }
    ],
    simulatorType: 'spice-part-a',
    simulatorTitle: 'MCA V3 SPICe+ Part A Name Reservation & Conflict Simulator',
    simulatorGoal: 'Clear trademark conflicts, fix Rule 8 violations, select a valid NIC code, and reserve 2 compliant names.',
    youtubeReferences: [
      {
        title: 'MCA V3 Portal Complete Registration & DSC Association Guide',
        channelHint: 'Search: "MCA V3 business user registration DSC association"',
        duration: '18 mins',
        searchQuery: 'https://www.youtube.com/results?search_query=MCA+V3+business+user+DSC+association+SPICe+Part+A',
        keyTakeaways: ['Registering Director DIN vs Business User', 'Solving emSigner localhost bridge errors']
      },
      {
        title: 'Rule 8A Company Name Approval Strategy & Trademark Check',
        channelHint: 'Search: "SPICe+ Part A name approval rules trademark search India"',
        duration: '22 mins',
        searchQuery: 'https://www.youtube.com/results?search_query=SPICe%2B+Part+A+name+approval+Rule+8A+trademark+search',
        keyTakeaways: ['Avoiding CRC resubmissions', 'NOC format when using family member/group trademark']
      }
    ],
    officialReferences: [
      { label: 'MCA V3 Portal', url: 'https://www.mca.gov.in/content/mca/global/en/home.html', purpose: 'SPICe+ Part A filing & Master Data check' },
      { label: 'IP India Public Trademark Search', url: 'https://tmrsearch.ipindia.gov.in/tmrpublicsearch/', purpose: 'Rule 8A conflicting mark screening' },
      { label: 'NIC 2008 Code Directory', url: 'https://udyamregistration.gov.in/docs/NIC-code-for-MSME-classification-definition.pdf', purpose: '5-digit industrial activity mapping' }
    ],
    exercise: {
      id: 'EX-D01',
      title: 'Real-World Naming Audit Exercise',
      scenario: 'A Bhubaneswar founder wants to register "Tata Odisha Solar Solutions Private Limited" OR "Odisha Solargrid Private Limited" (existing trademark "ODISHASOLAR" exists in Class 37).',
      deliverable: 'Identify why Option 1 & Option 2 fail under Rule 8/8A, draft 2 compliant alternative names, and find the exact 5-digit NIC code for Solar Power EPC.',
      passingCriteria: 'Complete Simulator 1 with 100% Rule 8/8A compliance score.'
    },
    checklistDownloads: ['SPICe+ Part A Client Intake Form', 'Trademark Owner NOC Format (Board Resolution)', 'NIC 2008 Quick Reference Sheet']
  },
  {
    day: 2,
    code: 'BFX-D02',
    title: 'Private Limited & OPC Incorporation (SPICe+ Part B, e-MOA/AOA, AGILE-PRO-S & INC-20A)',
    track: 'Incorporation',
    theoryHours: 3,
    handsOnHours: 5,
    summary:
      'Execute end-to-end corporate incorporation: capital structure planning, linked e-forms INC-33/INC-34/INC-9/DIR-2, state-specific stamp duty calculation, and post-incorporation mandatory filings.',
    learningOutcomes: [
      'Prepare error-free SPICe+ Part B, e-MOA (INC-33), e-AOA (INC-34), and AGILE-PRO-S.',
      'Audit KYC proofs (PAN-Aadhaar exact match, <2 month old utility bills, Landlord NOC).',
      'Calculate state stamp duties accurately across Odisha, West Bengal, Maharashtra, and Delhi.',
      'Execute Day-1 to Day-180 post-COI compliance (ADT-1, Share Certificates, INC-20A).'
    ],
    theoryTopics: [
      {
        duration: '1.0 Hr',
        topic: 'SPICe+ Part B Architecture & Linked e-Forms',
        notes: [
          'Part B Sections: Company Structure, Capital (Authorized vs Subscribed vs Paid-up), Registered Office (within 30 days via INC-22 if correspondence address used first), Directors & Subscribers (Max 3 new DINs free via SPICe+).',
          'Linked Forms Order: SPICe+ Part B → INC-33 (e-MOA) → INC-34 (e-AOA) → AGILE-PRO-S (GST optional, EPFO/ESIC/Bank/Prof Tax mandatory) → INC-9 (auto-generated PDF/web declaration).'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'KYC Precision Audit & Top 5 CRC Resubmission Reasons',
        notes: [
          'Top Rejection #1: Utility bill (Electricity/Telephone/Gas) older than 2 months from date of filing.',
          'Top Rejection #2: Name/Father Name/DOB mismatch between PAN database and Aadhaar card.',
          'Top Rejection #3: Unsigned NOC or NOC signed by a tenant instead of the registered property owner shown on the Electricity bill.',
          'Top Rejection #4: Unclear or non-attested bank statement used as residential address proof.'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'Post-Incorporation Statutory Timeline (Zero Penalty Zone)',
        notes: [
          'Day 0: Receive COI (Certificate of Incorporation) + PAN + TAN + EPFO + ESIC.',
          'Within 30 Days: First Board Meeting + Appoint First Statutory Auditor (Form ADT-1 — wait: ADT-1 filing optional for 1st auditor technically, best practice at first AGM or 30d board resolution) + Open Corporate Current Account.',
          'Within 60 Days: Issue Stamped Share Certificates (SH-1) & pay share certificate stamp duty.',
          'Within 180 Days: Subscribers deposit subscription capital from personal bank accounts → File Form INC-20A (Commencement of Business). Missing 180d triggers ₹50,000 company penalty + ₹1,000/day director penalty!'
        ]
      }
    ],
    workflow: [
      {
        step: 1,
        title: 'KYC & Premise Verification Audit',
        actor: 'Compliance Executive',
        action: 'Verify PAN-Aadhaar consistency, <60 day electricity bill, and owner-matched NOC.',
        sla: 'Day 1',
        commonTrap: 'Mismatch in house number between Rent Agreement and Electricity Bill.'
      },
      {
        step: 2,
        title: 'Draft SPICe+ Part B, INC-33, INC-34 & AGILE-PRO-S',
        actor: 'Compliance Executive',
        action: 'Fill Part B, paste custom object clauses in INC-33, choose bank in AGILE-PRO-S.',
        sla: 'Day 2',
        commonTrap: 'Forgot to tick Professional Tax in Maharashtra/Karnataka/West Bengal inside AGILE-PRO-S.'
      },
      {
        step: 3,
        title: 'Affix DSCs & CA/CS Certification',
        actor: 'CA / CS Reviewer',
        action: 'Download PDFs, affix Director & Subscriber DSCs + practicing CA/CS/CMA digital signature.',
        sla: 'Day 2–3',
        commonTrap: 'Editing any field in Part B AFTER generating INC-33/34 invalidates linked forms!'
      },
      {
        step: 4,
        title: 'Fee Challan Payment & CRC Approval',
        actor: 'Govt Portal',
        action: 'Pay state stamp duty + MCA fee; track SRN until COI + PAN + TAN issuance.',
        sla: '3–6 Working Days',
        commonTrap: 'Ignoring CRC Resubmission email past 15 days cancels the SRN permanently.'
      }
    ],
    simulatorType: 'spice-part-b',
    simulatorTitle: 'SPICe+ Part B Document Auditor & Post-COI Compliance Simulator',
    simulatorGoal: 'Spot KYC traps in a dummy dossier, select correct state stamp tier, and lock mandatory post-COI deadlines.',
    youtubeReferences: [
      {
        title: 'SPICe+ Part B, INC-33, INC-34 & AGILE-PRO-S Live Walkthrough (MCA V3)',
        channelHint: 'Search: "SPICe+ Part B MCA V3 live filing step by step"',
        duration: '42 mins',
        searchQuery: 'https://www.youtube.com/results?search_query=SPICe%2B+Part+B+MCA+V3+live+filing+INC-33+INC-34+AGILE+PRO+S',
        keyTakeaways: ['Sequence of form locking', 'Pre-scrutiny validation errors', 'INC-20A filing']
      }
    ],
    officialReferences: [
      { label: 'MCA Fee & Stamp Duty Calculator', url: 'https://www.mca.gov.in/content/mca/global/en/mca/fee-calculator/fee-calculator.html', purpose: 'Verify exact state stamp duties before quoting clients' },
      { label: 'Income Tax PAN Verify', url: 'https://eportal.incometax.gov.in/iec/foservices/#/pre-login/verifyYourPAN', purpose: 'Cross-check director PAN active status & name format' }
    ],
    exercise: {
      id: 'EX-D02',
      title: 'Dossier Audit & Stamp Duty Worksheet',
      scenario: 'Client provides an Electricity Bill dated 4 months ago, a father-in-law property NOC without lease agreement, and wants ₹15 Lakhs Authorized Capital in West Bengal.',
      deliverable: 'List every compliance defect to reject upfront before filing and look up West Bengal vs Odisha Stamp Duty delta.',
      passingCriteria: 'Pass Simulator 2 with zero missed KYC traps.'
    },
    checklistDownloads: ['Landlord NOC Template (Company Incorporation)', 'DIR-2 Director Consent Format', 'INC-20A Bank Statement Verification Checklist']
  },
  {
    day: 3,
    code: 'BFX-D03',
    title: 'LLP Incorporation (FiLLiP & Form 3), Partnership Firms & MSME Udyam',
    track: 'Incorporation',
    theoryHours: 3,
    handsOnHours: 5,
    summary:
      'Execute Limited Liability Partnership (LLP) incorporation under MCA V3, draft customized LLP Agreements with accurate stamp duty & 30-day Form 3 filing, Partnership Deeds, and Udyam Certificates.',
    learningOutcomes: [
      'Reserve LLP names and incorporate via Form FiLLiP (up to 2 DPINs allotted).',
      'Draft LLP Agreements covering capital contribution, profit sharing, and partner exit clauses.',
      'Calculate LLP Agreement stamp duty & prevent the ₹100/day unlimited Form 3 late penalty.',
      'Issue same-day MSME Udyam certificates with exact NIC 2-digit/4-digit/5-digit mapping.'
    ],
    theoryTopics: [
      {
        duration: '1.0 Hr',
        topic: 'FiLLiP Form vs SPICe+ Key Differences',
        notes: [
          'Minimum 2 Designated Partners (1 must be Resident of India — stayed >= 120 days in previous FY).',
          'Consent of Partners in Form 9 + Subscriber Sheet must be signed and witnessed properly.',
          'PAN/TAN is NOT auto-issued inside FiLLiP like SPICe+ (must apply via NSDL/UTIITSL Form 49A immediately after LLPIN generation — critical operational step!).'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'LLP Agreement Drafting, Stamp Duty & Form 3 (30-Day Critical Trap)',
        notes: [
          'LLP Agreement MUST be executed on non-judicial stamp paper (value depends on state + total capital contribution, e.g., Maharashtra/West Bengal/Odisha) and notarized.',
          'Form 3 MUST be filed on MCA V3 within 30 DAYS of Certificate of Incorporation date. Late fee is ₹100 PER DAY with NO UPPER CAP!'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'Traditional Partnership Firm (ROF) & MSME Udyam Registration',
        notes: [
          'Partnership Deed (Indian Partnership Act 1932) → Stamp Paper → Notary → PAN Card → State Registrar of Firms (Form 1) for legal suit rights under Section 69.',
          'Udyam Registration (udyamregistration.gov.in) is 100% OTP-based (Aadhaar + PAN + GSTIN linkage); Micro (< ₹1 Cr inv / ₹5 Cr turnover), Small, Medium.'
        ]
      }
    ],
    workflow: [
      {
        step: 1,
        title: 'LLP RUN Name Reservation & Partner DPIN KYC',
        actor: 'Compliance Executive',
        action: 'Reserve LLP name via RUN-LLP and gather Aadhaar/PAN/utility bills for Designated Partners.',
        sla: 'Day 1–2',
        commonTrap: 'Leaving suffix as "Private Limited" instead of "LLP" during draft prep.'
      },
      {
        step: 2,
        title: 'Submit Form FiLLiP & Obtain LLPIN',
        actor: 'Compliance Executive',
        action: 'File FiLLiP with Subscriber Sheet & Form 9; pay MCA fee to receive LLPIN Certificate.',
        sla: 'Day 3–6',
        commonTrap: 'Forgetting that Form FiLLiP does not issue PAN/TAN automatically — must file Form 49A immediately!'
      },
      {
        step: 3,
        title: 'Execute Stamped LLP Agreement & File Form 3',
        actor: 'CA / CS Reviewer',
        action: 'Print on state-specific Stamp Paper, get all partners + 2 witnesses to sign & notarize, file Form 3 within 30 days.',
        sla: 'Within 15 Days of COI',
        commonTrap: 'Agreement execution date cannot be BEFORE the Date of Incorporation!'
      },
      {
        step: 4,
        title: 'PAN, Current Account & MSME Udyam Issuance',
        actor: 'Compliance Executive',
        action: 'Apply NSDL PAN/TAN + open bank account + generate Udyam certificate for 50% Trademark rebate.',
        sla: 'Day 10',
        commonTrap: 'Applying Trademark before Udyam forces ₹9,000 govt fee instead of ₹4,500!'
      }
    ],
    simulatorType: 'llp-form3',
    simulatorTitle: 'LLP Form 3 Deadline, Penalty & Agreement Stamp Validator',
    simulatorGoal: 'Audit an LLP Agreement date/stamp discrepancy, calculate Form 3 late penalties, and sequence PAN + Udyam.',
    youtubeReferences: [
      {
        title: 'LLP Registration Full Process (RUN-LLP, FiLLiP & Form 3 on MCA V3)',
        channelHint: 'Search: "LLP registration MCA V3 Form FiLLiP Form 3 filing"',
        duration: '35 mins',
        searchQuery: 'https://www.youtube.com/results?search_query=LLP+registration+MCA+V3+FiLLiP+Form+3+filing',
        keyTakeaways: ['Form 9 & Subscriber Sheet signing', 'Form 3 Table of Capital Contribution', 'NSDL LLP PAN filing']
      },
      {
        title: 'MSME Udyam Registration Step-by-Step + NIC Code Selection',
        channelHint: 'Search: "Udyam registration online process NIC code selection"',
        duration: '14 mins',
        searchQuery: 'https://www.youtube.com/results?search_query=Udyam+registration+online+process+NIC+code',
        keyTakeaways: ['Correct NIC 5-digit tagging', 'Linking GSTIN & ITR automatically']
      }
    ],
    officialReferences: [
      { label: 'Official Udyam Portal', url: 'https://udyamregistration.gov.in/', purpose: 'Zero-fee Govt MSME certificate generation' },
      { label: 'NSDL Protean PAN Form 49A', url: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html', purpose: 'LLP & Partnership PAN allotment' }
    ],
    exercise: {
      id: 'EX-D03',
      title: 'LLP Agreement & Penalty Calculation Drill',
      scenario: 'An LLP was incorporated on 01-Oct-2026 with ₹1,00,000 contribution. The partner executed the LLP Agreement on 29-Sep-2026 and still has not filed Form 3 as of 15-Nov-2026.',
      deliverable: 'Identify the two fatal legal defects (pre-incorporation agreement date & missed 30-day statutory window) and compute exact statutory additional fee.',
      passingCriteria: 'Clear Simulator 3 with 100% score on Form 3 & Udyam checks.'
    },
    checklistDownloads: ['Standard LLP Agreement Draft (Word)', 'Form 9 Consent of Designated Partners', 'Partnership Deed Stamp Duty Chart']
  },
  {
    day: 4,
    code: 'BFX-D04',
    title: 'Electrical Contractor License (Odisha ELBO, West Bengal Directorate & State Boards)',
    track: 'Electrical & State',
    theoryHours: 3,
    handsOnHours: 5,
    summary:
      'Specialized mastery of Bizforgex’s flagship state licensing vertical: Odisha ELBO (MV, HT, EHT), West Bengal Directorate of Electricity (Class I & II + GRIPS), Maharashtra CEI, Supervisor SCC & Wireman permits, and laboratory calibration.',
    learningOutcomes: [
      'Differentiate MV (650V / Class II), HT (33kV / Class I), and EHT (132kV+) licensing criteria.',
      'Verify Supervisor Certificate of Competency (SCC) & 50% certified Wireman employment rules.',
      'Coordinate instrument purchase bills & STL Bhubaneswar / NABL lab calibration for Meggers & Earth Testers.',
      'Prepare complete portal dossiers for Odisha (`eicelectricityodisha.nic.in`) & West Bengal (`edistrict.wb.gov.in`).'
    ],
    theoryTopics: [
      {
        duration: '1.0 Hr',
        topic: 'CEA Safety Regulations & Voltage Classes (MV / HT / EHT)',
        notes: [
          'Under Electricity Act 2003 & CEA Measures relating to Safety and Electric Supply Regulations, no entity can execute electrical installation works without a valid State Electrical Contractor License.',
          'Odisha (ELBO Bhubaneswar): 3-year validity; unlocks TPCODL, TPNODL, TPSODL, TPWODL, OPTCL & PWD tenders.',
          'West Bengal (Directorate of Electricity, Kolkata): Class II (LT up to 415V/650V) & Class I (HT/EHT); fees paid via GRIPS Challan; unlocks WBSEDCL, CESC & WBSETCL tenders.'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'Technical Staff Rules & Non-Conflict Undertakings',
        notes: [
          'Mandatory employment of at least 1 Supervisor (SCC holder of matching voltage grade) + licensed Wiremen/Linemen.',
          'CRITICAL REJECTION REASON #1: A Supervisor or Wireman mapped to Company A cannot simultaneously be mapped to Company B. Must verify board portal/affidavit before filing.',
          'All technical staff must sign notarized Employment Declaration Undertakings + appointment letters.'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'Testing Instruments, Lab Calibration (STL / NABL) & Bank Solvency',
        notes: [
          'Mandatory Tools: Earth Resistance Tester (0–10 Ohms), Insulation Tester / Megger (500V/1000V for MV; 2500V/5000V for HT), Tong Tester, Phase Sequence Indicator, ISS 4770 Rubber Hand Gloves, Discharge Rods.',
          'Must attach GST tax invoices of instruments + fresh calibration/test certificates from State Testing Laboratory (STL Bhubaneswar) or NABL-accredited lab.',
          'West Bengal Trade License MUST explicitly list "Electrical Contractor" under Nature of Trade, plus Scheduled Bank Solvency Certificate.'
        ]
      }
    ],
    workflow: [
      {
        step: 1,
        title: 'Eligibility, Entity & Staffing Audit',
        actor: 'Compliance Executive',
        action: 'Verify 10th pass certificate, Firm PAN, GST, Trade License wording, and valid SCC Supervisor + Wiremen permits.',
        sla: 'Day 1–2',
        commonTrap: 'Supervisor holds MV permit while firm is applying for HT (33kV) Contractor License!'
      },
      {
        step: 2,
        title: 'Equipment Verification & STL / NABL Calibration',
        actor: 'Compliance Executive',
        action: 'Audit GST bills for Megger & Earth Tester; send instruments to STL Bhubaneswar / NABL lab for valid test certificates.',
        sla: 'Day 3–10',
        commonTrap: 'Calibration report older than 1 year or serial number mismatch between invoice and calibration report.'
      },
      {
        step: 3,
        title: 'Notarized Undertakings & Bank Solvency',
        actor: 'Client',
        action: 'Obtain Bank Solvency Certificate in firm name + notarize Supervisor/Wireman exclusive employment undertakings.',
        sla: 'Day 5–12',
        commonTrap: 'Bank Solvency missing proprietor/authorized signatory details or issued on savings account instead of current account.'
      },
      {
        step: 4,
        title: 'Portal Submission, Challan & Inspectorate Verification',
        actor: 'Govt Portal',
        action: 'Submit via eicelectricityodisha.nic.in / WB e-District + GRIPS challan; coordinate Electrical Inspector physical verification.',
        sla: '20–30 Working Days',
        commonTrap: 'Office lacks physical signage or testing equipment missing during surprise inspectorate visit.'
      }
    ],
    simulatorType: 'electrical-license',
    simulatorTitle: 'Odisha ELBO & West Bengal Electrical License Pre-Submission Auditor',
    simulatorGoal: 'Inspect a dummy Electrical Contractor application (Odisha HT & WB Class I) and flag all 4 fatal rejection flaws.',
    youtubeReferences: [
      {
        title: 'How to Apply Electrical Contractor License Online (Odisha / State Portal)',
        channelHint: 'Search: "Odisha ELBO electrical contractor license online apply"',
        duration: '20 mins',
        searchQuery: 'https://www.youtube.com/results?search_query=Odisha+ELBO+electrical+contractor+license+online+apply',
        keyTakeaways: ['eicelectricityodisha.nic.in portal fields', 'Uploading supervisor consent & tool bills']
      },
      {
        title: 'West Bengal Electrical Contractor & Supervisor License Guide (e-District + GRIPS)',
        channelHint: 'Search: "West Bengal electrical contractor license apply online GRIPS"',
        duration: '16 mins',
        searchQuery: 'https://www.youtube.com/results?search_query=West+Bengal+electrical+contractor+license+apply+online+GRIPS',
        keyTakeaways: ['WB Class I vs Class II requirements', 'GRIPS e-challan payment head selection']
      }
    ],
    officialReferences: [
      { label: 'Odisha ELBO Portal', url: 'https://eicelectricityodisha.nic.in/', purpose: 'Official Odisha Electrical Contractor, SCC & Wireman licensing' },
      { label: 'West Bengal e-District Portal', url: 'https://edistrict.wb.gov.in/', purpose: 'WB Directorate of Electricity licensing filings' },
      { label: 'WB GRIPS Finance Portal', url: 'https://wbifms.gov.in/GRIPS/', purpose: 'Statutory fee payment for West Bengal licenses' }
    ],
    exercise: {
      id: 'EX-D04',
      title: 'Multi-State Electrical Dossier Scrub Exercise',
      scenario: 'A client in Cuttack applies for Odisha HT License (33kV) with a 500V Megger, an SCC certificate expiring next month, and a Trade License saying "Hardware Store".',
      deliverable: 'Draft the client deficiency memo specifying exact 5kV Megger requirement, SCC renewal order, and Trade License amendment.',
      passingCriteria: 'Pass Simulator 4 across both Odisha ELBO and West Bengal modes.'
    },
    checklistDownloads: ['ELBO Supervisor Exclusive Employment Undertaking', 'Mandatory Testing Instruments & Calibration Checklist (MV/HT)', 'Bank Solvency Request Letter Format']
  },
  {
    day: 5,
    code: 'BFX-D05',
    title: 'GST Registration (REG-01), Clarification Notices (REG-03/04) & Return Filings',
    track: 'Tax & IP',
    theoryHours: 3,
    handsOnHours: 5,
    summary:
      'Complete command of GSTIN registration, Place of Business document scrutiny, Aadhaar vs Biometric verification, drafting formal REG-04 replies to officer REG-03 objections, and GSTR-1/3B workflows.',
    learningOutcomes: [
      'Determine mandatory vs voluntary GST thresholds (₹40L Goods / ₹20L Services / ₹10L-₹20L Special States; zero threshold for Inter-state & E-commerce).',
      'Assemble foolproof Place of Business proof bundles for Owned, Rented, and Consent/Virtual Offices.',
      'Draft crisp legal replies in Form GST REG-04 against Officer Clarifications (REG-03).',
      'Reconcile GSTR-1, GSTR-2B (ITC) & GSTR-3B return calendars cleanly.'
    ],
    theoryTopics: [
      {
        duration: '1.0 Hr',
        topic: 'GST REG-01 Anatomy & Aadhaar vs Biometric Risk Scoring',
        notes: [
          'TRN Generation (Valid 15 days) → Part B 10-section form (Business details, Promoters, Authorized Signatory, Principal Place of Business, HSN/SAC codes max 5).',
          'Aadhaar Authentication gives 3–7 day approval IF risk score is low. High-risk applications trigger Biometric Aadhaar verification at GST Seva Kendra + physical site inspection!'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'Place of Business Proofs (90% of Rejections Happen Here)',
        notes: [
          'Owned Property: Property Tax Receipt OR Municipal Khata Copy OR Electricity Bill in owner’s name.',
          'Rented Premises: Valid Rent Agreement + Owner Electricity Bill/Tax Receipt (signed by landlord!).',
          'Consent / Family / Virtual Office: Notarized/Signed Consent Letter + Owner Ownership Proof (Electricity Bill/Tax Receipt). Never upload ONLY a Consent Letter without underlying ownership proof!'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'Resolving REG-03 Clarifications & Monthly Return Calendar',
        notes: [
          'Officer issues REG-03 within 7 working days → Trainee must file REG-04 within 7 working days or application auto-rejects in REG-05.',
          'Return Dates: GSTR-1 (Sales) by 11th of next month; GSTR-2B (Auto-drafted ITC) generates on 14th; GSTR-3B (Tax Payment) by 20th. Even ZERO sales require Nil Filing (₹20–₹50/day late fee!).'
        ]
      }
    ],
    workflow: [
      {
        step: 1,
        title: 'Generate TRN & Verify Premises Ownership Chain',
        actor: 'Compliance Executive',
        action: 'Verify PAN-linked mobile/email for TRN + inspect Rent Agreement & Electricity Bill match.',
        sla: 'Day 1',
        commonTrap: 'Uploading blurred or truncated electricity bill where consumer address isn’t legible.'
      },
      {
        step: 2,
        title: 'Submit REG-01 & Trigger Aadhaar Auth Link',
        actor: 'Compliance Executive',
        action: 'Submit Part B with top 5 HSN/SAC codes; instruct client to click Aadhaar OTP link within 15 days.',
        sla: 'Day 1–2',
        commonTrap: 'Client ignores Aadhaar Auth SMS link → ARN never goes to Officer queue!'
      },
      {
        step: 3,
        title: 'Handle REG-03 Notice via REG-04 (If Raised)',
        actor: 'CA / CS Reviewer',
        action: 'Respond within 7 working days with missing ownership proof, selfie/geo-tagged office photo, or clarification.',
        sla: 'Within 48 Hours of Notice',
        commonTrap: 'Uploading same invalid PDF again without reading officer remark.'
      },
      {
        step: 4,
        title: 'GSTIN Issuance & Core Bank Account Update',
        actor: 'Compliance Executive',
        action: 'Download Form GST REG-06 certificate; file Non-Core Amendment within 45 days to add Company Current Bank Account (Rule 10A)!',
        sla: 'Day 5–7 (+45d Rule 10A)',
        commonTrap: 'Forgetting Rule 10A Bank Account update within 45 days causes automatic GSTIN suspension!'
      }
    ],
    simulatorType: 'gst-reg',
    simulatorTitle: 'GST REG-01 HSN/Proof Validator & REG-03 Clarification Lab',
    simulatorGoal: 'Match exact HSN/SAC codes, pass premises ownership verification, and resolve a simulated REG-03 objection.',
    youtubeReferences: [
      {
        title: 'New GST Registration Process Step-by-Step + Aadhaar Auth',
        channelHint: 'Search: "New GST registration online 2026 document upload REG-01"',
        duration: '28 mins',
        searchQuery: 'https://www.youtube.com/results?search_query=New+GST+registration+online+REG-01+documents+upload',
        keyTakeaways: ['TRN to ARN generation', 'Consent letter + Electricity bill combo', 'Rule 10A bank update']
      }
    ],
    officialReferences: [
      { label: 'GSTN Official Portal', url: 'https://www.gst.gov.in/', purpose: 'TRN generation, REG-01, REG-04 & returns' },
      { label: 'CBIC HSN / SAC Code Search', url: 'https://services.gst.gov.in/services/searchhsnsac', purpose: 'Verify exact 4/6/8-digit HSN & 6-digit SAC codes' }
    ],
    exercise: {
      id: 'EX-D05',
      title: 'Drafting a REG-04 Legal Clarification Reply',
      scenario: 'Officer issues REG-03: "Premises document invalid — Consent letter uploaded without landlord ownership proof; Nature of business mismatch with HSN 9983."',
      deliverable: 'Compile the exact 3-document bundle and write a 4-line formal REG-04 reply.',
      passingCriteria: 'Resolve the REG-03 simulation and Rule 10A check in Simulator 5.'
    },
    checklistDownloads: ['GST Premises Consent Letter Format', 'Rule 10A Post-GSTIN Bank Update SOP', 'Monthly GST Return Tracker Sheet']
  },
  {
    day: 6,
    code: 'BFX-D06',
    title: 'Intellectual Property: Trademark Search, Form TM-A & Section 9 / 11 Objection Replies',
    track: 'Tax & IP',
    theoryHours: 3,
    handsOnHours: 5,
    summary:
      'Execute end-to-end brand protection under Trade Marks Act, 1999: Nice Classification (Classes 1–45), Vienna logo codification search, TM-A filing for instant ™ usage, and drafting legal replies to Registry objections.',
    learningOutcomes: [
      'Classify any business accurately into Nice Goods (Classes 1–34) and Services (Classes 35–45).',
      'Conduct Wordmark + Phonetic + Vienna Code search on IP India to score mark registrability.',
      'Calculate Govt Fee accurately (₹4,500 Individual/Startup/MSME vs ₹9,000 Pvt Ltd without Udyam).',
      'Draft structured legal responses to Section 9 (Distinctiveness) and Section 11 (Similarity) objections.'
    ],
    theoryTopics: [
      {
        duration: '1.0 Hr',
        topic: 'Nice Classification & Choosing Between Wordmark vs Device Mark',
        notes: [
          'Class 9 (Software/App/Electronics), Class 25 (Apparel), Class 30 (Food/Spices), Class 35 (Retail/E-commerce/Trading/Consultancy), Class 37 (Electrical/Construction Contracting), Class 41 (Education/Courses), Class 42 (SaaS/IT Dev), Class 43 (Restaurants/Cloud Kitchen).',
          'Wordmark protects the TEXT across any font/color; Device mark protects a specific LOGO artwork.'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'Fee Rebate Matrix & User Affidavit Rules',
        notes: [
          'Individual / Sole Proprietor / Registered MSME (Udyam) / DPIIT Startup: Govt Fee = ₹4,500 per class.',
          'Private Limited / LLP / Partnership WITHOUT Udyam or DPIIT: Govt Fee = ₹9,000 per class! Always get Udyam BEFORE filing TM-A to save the client ₹4,500!',
          'Claiming Prior Use requires a notarized User Affidavit + dated invoices/domain/ad evidence; otherwise file as "Proposed to be Used".'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'Overcoming Section 9 & Section 11 Examination Reports',
        notes: [
          'Section 9(1)(a)/(b): Objection that mark is descriptive or lacks distinctiveness (e.g., "Fast Logistics" for shipping). Defend via coined/arbitrary meaning or acquired distinctiveness.',
          'Section 11(1): Identical/deceptively similar earlier mark cited. Defend via "Rule of Anti-Dissection" (mark compared as a whole), different goods/services description, and different trade channels.'
        ]
      }
    ],
    workflow: [
      {
        step: 1,
        title: 'Comprehensive Trademark Clearance Search',
        actor: 'Compliance Executive',
        action: 'Run Wordmark, Phonetic, and Vienna Code searches across all relevant classes on tmrsearch.ipindia.gov.in.',
        sla: 'Hour 0–3',
        commonTrap: 'Only checking exact spelling without phonetic prefixes (e.g., "BizForge" vs "BizzForj").'
      },
      {
        step: 2,
        title: 'MSME Rebate Check & TM-48 Power of Attorney',
        actor: 'Compliance Executive',
        action: 'Verify Udyam Certificate for ₹4,500 fee eligibility; obtain signed Form TM-48 Authorization.',
        sla: 'Day 1',
        commonTrap: 'Selecting "Small Enterprise" without uploading a valid Udyam certificate triggers a Formalities Check Fail!'
      },
      {
        step: 3,
        title: 'File TM-A Online & Issue ™ Receipt',
        actor: 'CA / CS Reviewer',
        action: 'Upload artwork, user affidavit (if prior use), pay ₹4,500/₹9,000 on ipindiaonline.gov.in; client uses ™ immediately!',
        sla: 'Same Day (24h)',
        commonTrap: 'Client prints ® instead of ™ before final Registration Certificate issuance (illegal under Section 107!).'
      },
      {
        step: 4,
        title: 'Track Status & Reply to Examination Report',
        actor: 'CA / CS Reviewer',
        action: 'Within 30 days of Examination Report (Objected), file legal reply citing Section 9/11 precedents.',
        sla: 'Within 30 Days of Report',
        commonTrap: 'Missing the 30-day reply window marks the application "Abandoned".'
      }
    ],
    simulatorType: 'trademark-tma',
    simulatorTitle: 'IP India TM-A Class, MSME Rebate & Objection Reply Simulator',
    simulatorGoal: 'Select matching Nice classes, unlock the ₹4,500 govt rebate properly, and build a winning Section 11 reply.',
    youtubeReferences: [
      {
        title: 'Trademark Public Search & TM-A Online Filing Walkthrough (IP India)',
        channelHint: 'Search: "Trademark registration India TM-A filing public search class"',
        duration: '26 mins',
        searchQuery: 'https://www.youtube.com/results?search_query=Trademark+registration+India+TM-A+filing+public+search',
        keyTakeaways: ['Phonetic vs Wordmark search', 'Vienna classification for logos', 'Uploading Udyam for 50% fee cut']
      }
    ],
    officialReferences: [
      { label: 'IP India e-Filing Portal', url: 'https://ipindiaonline.gov.in/trademarkefiling/user/frmLoginNew.aspx', purpose: 'TM-A online submission & reply uploads' },
      { label: 'Nice Class Search Tool', url: 'https://ipindiaonline.gov.in/tmrpublicsearch/classficationdetails.aspx', purpose: 'Verify exact goods/services wording per class' }
    ],
    exercise: {
      id: 'EX-D06',
      title: 'Nice Classification & Fee Structuring Case',
      scenario: 'A client owns an electrical contracting firm (with Udyam) launching an electrical switch brand + contracting services. They want Logo protection.',
      deliverable: 'Identify the two exact Nice classes (Class 9 Goods + Class 37 Services) and calculate total Govt fee with Udyam vs without Udyam.',
      passingCriteria: 'Pass Simulator 6 with accurate class mapping and Section 11 defense.'
    },
    checklistDownloads: ['Form TM-48 Authorization Draft', 'Prior Use User Affidavit Template', 'Section 9 & 11 Examination Reply Skeleton']
  },
  {
    day: 7,
    code: 'BFX-D07',
    title: 'Quality Standards Mastery: ISO (9001, 14001, 45001, 27001, 22000), BIS (ISI/CRS) & CE Marking',
    track: 'ISO, BIS & Safety',
    theoryHours: 3,
    handsOnHours: 5,
    summary:
      'Complete operational mastery over all management system certifications and product conformity marks Bizforgex delivers: IAF vs Non-IAF ISO audits, BIS lab testing, and CE Technical Files.',
    learningOutcomes: [
      'Select the exact ISO standard (9001, 14001, 45001, 27001, 22000) based on client industry and tender goals.',
      'Explain IAF-accredited (NABCB/EGAC/UKAS) vs Non-IAF certification cleanly to avoid tender disqualification.',
      'Execute Stage 1 documentation prep (Quality Manual, HIRA, SoA, HACCP) and Stage 2 Audit readiness.',
      'Manage BIS CRS / ISI NABL lab testing and European CE Declaration of Conformity (DoC) workflows.'
    ],
    theoryTopics: [
      {
        duration: '1.2 Hrs',
        topic: 'The 5 Core ISO Standards & IAF Accreditation Rule',
        notes: [
          'ISO 9001:2015 (QMS — Universal quality), ISO 14001:2015 (EMS — Environmental), ISO 45001:2018 (OH&S — Safety for contractors/factories), ISO 27001:2022 (ISMS — IT/Data security), ISO 22000:2018 (FSMS — Food/HACCP).',
          'GOLDEN RULE FOR TENDERS: Government tenders (PWD, OPTCL, NTPC, GeM, Railways) ONLY accept IAF-accredited ISO certificates (signatories like NABCB, UKAS, IAS, EGAC verified on certcheck.iaf.org!). Non-IAF is strictly for private branding only.'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'ISO Audit Lifecycle (Stage 1, Stage 2 & Surveillance)',
        notes: [
          'Step 1: Scope finalization (exact address + exact activity, e.g., "Execution of HT Electrical Contracting Works").',
          'Step 2: Stage 1 Documentation Audit (Quality Policy, Objectives, Org Chart, SOPs, Risk Register / HIRA for 45001 / SoA 93 Controls for 27001).',
          'Step 3: Stage 2 Implementation Audit + Closure of Non-Conformities (NCs) → 3-Year Certificate with Year 1 & Year 2 Surveillance checks.'
        ]
      },
      {
        duration: '0.8 Hr',
        topic: 'BIS Certification (ISI Mark & CRS) vs CE Marking',
        notes: [
          'BIS CRS (Compulsory Registration Scheme): Mandatory for electronics/IT/solar panels/LEDs — NO factory visit, relies on sample testing at BIS-recognized lab.',
          'BIS ISI Mark: Mandatory factory audit + in-house lab equipment verification (steel, cement, cables, toys, appliances).',
          'CE Marking: Required for EEA/European exports (LVD, EMC, Machinery directives) — Technical Construction File + Test Reports + EU Declaration of Conformity (DoC).'
        ]
      }
    ],
    workflow: [
      {
        step: 1,
        title: 'Need Assessment & IAF Tender Check',
        actor: 'Compliance Executive',
        action: 'Ask client whether ISO is for GeM/Govt tender (IAF mandatory) or basic branding; freeze exact Scope wording.',
        sla: 'Day 1',
        commonTrap: 'Issuing a Non-IAF ISO certificate to a government contractor who gets disqualified at technical bid stage!'
      },
      {
        step: 2,
        title: 'Gap Analysis & Stage 1 SOP Documentation',
        actor: 'Compliance Executive',
        action: 'Prepare Quality Manual, HIRA (for 45001), or Statement of Applicability (for 27001) matched to client invoices.',
        sla: 'Day 2–3',
        commonTrap: 'Scope mismatch between GST certificate trade name and ISO certificate.'
      },
      {
        step: 3,
        title: 'Accredited Body Audit (Stage 2) & NC Closure',
        actor: 'CA / CS Reviewer',
        action: 'Coordinate virtual/onsite audit with Registrar auditor; resolve any minor NCs.',
        sla: 'Day 4–6',
        commonTrap: 'Missing sample sales/purchase bills needed as objective audit evidence.'
      },
      {
        step: 4,
        title: 'Certificate Grant & IAF CertSearch Verification',
        actor: 'Compliance Executive',
        action: 'Verify generated certificate QR & serial number on IAF CertSearch (iafcertsearch.org) before delivery.',
        sla: 'Day 7',
        commonTrap: 'Skipping QR verification; failing to track Year 1 Surveillance deadline.'
      }
    ],
    simulatorType: 'iso-bis-ce',
    simulatorTitle: 'ISO Standards, IAF Accreditation, BIS & CE Decision Simulator',
    simulatorGoal: 'Match 5 real client scenarios to exact standards (ISO 9001/14001/45001/27001, BIS CRS/ISI, CE) and verify tender eligibility.',
    youtubeReferences: [
      {
        title: 'ISO 9001, 14001, 45001 & 27001 Audit Process + IAF Verification Explained',
        channelHint: 'Search: "ISO 9001 certification process India IAF vs non IAF"',
        duration: '20 mins',
        searchQuery: 'https://www.youtube.com/results?search_query=ISO+9001+certification+process+India+IAF+vs+non+IAF',
        keyTakeaways: ['IAF CertSearch verification', 'Stage 1 vs Stage 2 audit evidence', 'IMS multi-standard bundling']
      },
      {
        title: 'BIS ISI Mark & CRS Registration Process in India',
        channelHint: 'Search: "BIS registration CRS ISI mark process India"',
        duration: '18 mins',
        searchQuery: 'https://www.youtube.com/results?search_query=BIS+registration+CRS+ISI+mark+process+India',
        keyTakeaways: ['Manakonline portal flow', 'NABL/BIS lab sample testing workflow']
      }
    ],
    officialReferences: [
      { label: 'IAF CertSearch Global Registry', url: 'https://www.iafcertsearch.org/', purpose: 'Verify authentic IAF-accredited ISO certificates' },
      { label: 'BIS Manakonline Portal', url: 'https://www.manakonline.in/', purpose: 'ISI Mark & CRS registration applications' },
      { label: 'Quality Council of India (NABCB)', url: 'https://nabcb.qci.org.in/', purpose: 'Check Indian accredited certification bodies' }
    ],
    exercise: {
      id: 'EX-D07',
      title: 'Tender Specification Compliance Matrix',
      scenario: 'A client bidding for an OPTCL Substation tender needs Quality, Environmental, and Safety certifications. Meanwhile, a Cuttack LED Bulb manufacturer wants to sell on Amazon India & export to France.',
      deliverable: 'Recommend exact Integrated ISO bundle (IMS: 9001+14001+45001 IAF) for Contractor, and BIS CRS + CE Marking for the LED manufacturer.',
      passingCriteria: 'Score 100% across all client matching & audit checks in Simulator 7.'
    },
    checklistDownloads: ['ISO 9001 Quality Manual & SOP Pack', 'ISO 45001 HIRA Safety Checklist (Electrical Contractors)', 'BIS CRS Lab Sample Submission Guide']
  },
  {
    day: 8,
    code: 'BFX-D08',
    title: 'FSSAI Food Licensing (FoSCoS), PSARA Security, Trade & Shop Act Licenses',
    track: 'ISO, BIS & Safety',
    theoryHours: 3,
    handsOnHours: 5,
    summary:
      'Master operational licensing across FoSCoS (Basic, State & Central FSSAI), Private Security Agencies (PSARA State Home Dept + Training MOUs), Municipal Trade Licenses, and State Shop & Establishment Acts.',
    learningOutcomes: [
      'Classify food businesses cleanly into FSSAI Basic (<₹12L), State (₹12L–₹20Cr), or Central (>₹20Cr / Importers / E-commerce).',
      'Audit FoSCoS mandatory docs: Water Potability Lab Test, Kitchen Layout, FSMS Plan & KoB codes.',
      'Execute PSARA multi-stage clearance (Training Institute MOU, Director Police Verification, State Home Dept portal).',
      'File State Shop & Establishment (Gumasta) and Municipal Trade Licenses (KMC / BMC).'
    ],
    theoryTopics: [
      {
        duration: '1.2 Hrs',
        topic: 'FSSAI FoSCoS Portal: Tiers, Kind of Business (KoB) & Special Rules',
        notes: [
          'Basic Registration (Form A): Turnover < ₹12 Lakhs/yr (1–5 years).',
          'State License (Form B): Turnover ₹12 Lakhs to ₹20 Crores/yr OR mid-scale manufacturing/catering/restaurants.',
          'Central License (Form B): Turnover > ₹20 Crores OR Importer/Exporter of food OR Multi-state operation (head office) OR E-commerce Food Business Operator (FBO) / Amazon/Swiggy central warehousing!',
          'Manufacturers need NABL Water Test Report + Blueprint Layout Plan + Machinery HP list + Recall Plan!'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'PSARA License (Private Security Agencies Regulation Act, 2005)',
        notes: [
          'Mandatory before deploying a single security guard. Issued state-wise by Home Department Controlling Authority.',
          'Core Prerequisites: Indian-majority ownership (>50%), MOU with a state-recognized Security Guard Training Institute, clean Police Antecedent Verification of all Directors/Partners, Form I + Form V affidavits.'
        ]
      },
      {
        duration: '0.8 Hr',
        topic: 'Shop & Establishment Act (Gumasta) & Municipal Trade License',
        notes: [
          'Shop & Establishment: Regulated by State Labor Department; mandatory within 30 days of opening any office/shop/warehouse (needed for Current Bank Account & Electrical License!).',
          'Municipal Trade License: Civic health/fire/zoning clearance (e.g., KMC Kolkata, BMC Bhubaneswar, BMC Mumbai) — must specify exact Nature of Trade.'
        ]
      }
    ],
    workflow: [
      {
        step: 1,
        title: 'Determine FSSAI Tier & Kind of Business (KoB)',
        actor: 'Compliance Executive',
        action: 'Verify turnover, import/export activity, and manufacturing capacity to pick Basic vs State vs Central.',
        sla: 'Hour 0–2',
        commonTrap: 'Filing Basic Registration for a food importer or multi-state Swiggy cloud kitchen brand — instant rejection!'
      },
      {
        step: 2,
        title: 'Assemble Premise & Technical Attachments',
        actor: 'Compliance Executive',
        action: 'Prepare Form IX (Nomination of Food Safety Supervisor), FSMS declaration, Rent agreement & Water test report (if manufacturing).',
        sla: 'Day 1',
        commonTrap: 'Submitting Form B without signed Form IX resolution for Private Limited companies.'
      },
      {
        step: 3,
        title: 'FoSCoS Online Submission & Query Monitoring',
        actor: 'Govt Portal',
        action: 'Submit application with 1–5 year govt fee; respond to Designated Officer (DO) queries within 30 days.',
        sla: '7–30 Days',
        commonTrap: 'Missing DO clarification query window auto-rejects application with zero fee refund!'
      },
      {
        step: 4,
        title: 'Display FSSAI Number & Annual Return Filing',
        actor: 'Client',
        action: 'Print 14-digit FSSAI number on invoices/packaging; manufacturers file Annual Return (Form D-1) by May 31.',
        sla: 'Post-Issuance',
        commonTrap: 'Late Form D-1 triggers ₹100/day automatic penalty on FoSCoS!'
      }
    ],
    simulatorType: 'fssai-psara',
    simulatorTitle: 'FSSAI FoSCoS Tier Classifier & PSARA Readiness Simulator',
    simulatorGoal: 'Classify 4 tricky food & security businesses accurately and assemble mandatory FoSCoS / PSARA document packs.',
    youtubeReferences: [
      {
        title: 'FoSCoS FSSAI Registration & State License Live Application Guide',
        channelHint: 'Search: "FoSCoS FSSAI registration state license online apply 2026"',
        duration: '24 mins',
        searchQuery: 'https://www.youtube.com/results?search_query=FoSCoS+FSSAI+state+license+apply+online+documents',
        keyTakeaways: ['Correct Kind of Business selection', 'Form IX Nomination signing', 'Handling DO clarification']
      }
    ],
    officialReferences: [
      { label: 'Official FoSCoS FSSAI Portal', url: 'https://foscos.fssai.gov.in/', purpose: 'FSSAI Basic, State & Central licensing & D-1 returns' },
      { label: 'PSARA Central Portal (MHA)', url: 'https://psara.gov.in/', purpose: 'State Controlling Authority links & PSARA guidelines' }
    ],
    exercise: {
      id: 'EX-D08',
      title: 'FoSCoS Tier & Attachment Audit',
      scenario: 'Client A runs a small home bakery (₹6L turnover). Client B imports Olive Oil from Italy (₹18L turnover). Client C runs a packaged drinking water plant in Bhubaneswar (₹80L turnover).',
      deliverable: 'Assign exact FSSAI license tier (Basic / State / Central) and list special mandatory documents for Client B & C.',
      passingCriteria: 'Clear Simulator 8 with 100% classification accuracy.'
    },
    checklistDownloads: ['FSSAI Form IX Board Nomination Format', 'FSMS Food Safety Plan Declaration', 'PSARA Director Verification Affidavit']
  },
  {
    day: 9,
    code: 'BFX-D09',
    title: 'SPCB Pollution NOC (CTE/CTO), Factory License, Fire NOC & DGFT Import Export Code',
    track: 'ISO, BIS & Safety',
    theoryHours: 3,
    handsOnHours: 5,
    summary:
      'Master industrial & trade clearances: State Pollution Control Board (OSPCB/WBPCB/MPCB) Red/Orange/Green Consent to Establish & Operate, Directorate of Factories plan approvals, Fire NOC, and DGFT IEC.',
    learningOutcomes: [
      'Classify industries into CPCB Red, Orange, Green, or White categories accurately.',
      'Sequence Pre-Construction (CTE) → Machinery Commissioning → Production (CTO) properly.',
      'Execute Factory Plan Approval & Fire Safety NOC coordination with state portals.',
      'Register Import Export Code (IEC) on DGFT + link AD Code on ICEGATE for exporters.'
    ],
    theoryTopics: [
      {
        duration: '1.0 Hr',
        topic: 'CPCB Color Categories & SPCB CTE vs CTO Sequence',
        notes: [
          'White Category (Solar assembly, bio-fertilizer non-chemical): No CTE/CTO needed, only Intimation to SPCB.',
          'Green / Orange / Red (Food manufacturing, Stone crushers, Hospitals, Packaging, Chemicals): Mandatory Consent to Establish (CTE) BEFORE civil/machinery setup, followed by Consent to Operate (CTO) BEFORE commercial production.',
          'State Portals: Odisha OCMMS (`odocmms.nic.in`), West Bengal WBPCB OCMMS (`wbocmms.nic.in`).'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'Factory License & Fire NOC Essentials',
        notes: [
          'Factories Act, 1948: Applies if >= 10 workers (with power) or >= 20 workers (without power). Requires Building Plan approval from Directorate of Factories & Boilers BEFORE machinery installation.',
          'Fire NOC: Required for commercial buildings >15m height, hospitals, hotels, schools, and hazardous warehouses.'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'DGFT Import Export Code (IEC) & Mandatory April–June Renewal',
        notes: [
          'PAN-based 10-digit code on dgft.gov.in (₹500 Govt fee). Requires Firm PAN + Cancelled Cheque (or Bank Certificate) + Premises Proof + DSC/Aadhaar e-Sign.',
          'MANDATORY RULE: Even though IEC has lifetime validity, every holder MUST update/confirm IEC details online between April 1 and June 30 EVERY YEAR or the IEC is deactivated!'
        ]
      }
    ],
    workflow: [
      {
        step: 1,
        title: 'Industrial Category & Land Zoning Check',
        actor: 'Compliance Executive',
        action: 'Classify manufacturing process into White/Green/Orange/Red; verify industrial land conversion/IDCO/GIDC lease.',
        sla: 'Day 1–2',
        commonTrap: 'Applying CTO directly on residential/agricultural land without Land Conversion or prior CTE!'
      },
      {
        step: 2,
        title: 'File SPCB CTE + Factory Plan Approval',
        actor: 'CA / CS Reviewer',
        action: 'Prepare Project Report, Capital Investment CA Certificate, Process Flow Diagram & ETP/Air pollution plan; pay SPCB challan.',
        sla: 'Day 3–15',
        commonTrap: 'Missing CA Certificate of Fixed Assets (Land+Building+Machinery) causes SPCB fee calculation rejection.'
      },
      {
        step: 3,
        title: 'Inspection & Consent to Operate (CTO)',
        actor: 'Govt Portal',
        action: 'After CTE & machinery setup, apply CTO + Fire NOC; pass SPCB Regional Officer inspection.',
        sla: '20–35 Days',
        commonTrap: 'Operating DG Set (>15 kVA) without acoustic enclosure & stack height clearance fails inspection.'
      },
      {
        step: 4,
        title: 'DGFT IEC & ICEGATE AD Code Link',
        actor: 'Compliance Executive',
        action: 'Obtain IEC via dgft.gov.in + guide exporter to register bank AD Code on icegate.gov.in for customs clearance.',
        sla: '1–2 Days (IEC)',
        commonTrap: 'Bank current account cancelled cheque missing printed entity name!'
      }
    ],
    simulatorType: 'spcb-factory-iec',
    simulatorTitle: 'SPCB Pollution Categorizer, Industrial Sequence & DGFT IEC Simulator',
    simulatorGoal: 'Categorize industrial units into White/Green/Orange/Red, fix illegal sequence errors, and pass the DGFT IEC audit.',
    youtubeReferences: [
      {
        title: 'Pollution Control Board CTE & CTO Consent Application Process (OCMMS)',
        channelHint: 'Search: "SPCB consent to establish CTE CTO online OCMMS apply"',
        duration: '22 mins',
        searchQuery: 'https://www.youtube.com/results?search_query=SPCB+consent+to+establish+CTE+CTO+online+OCMMS',
        keyTakeaways: ['CA Investment Certificate format', 'White vs Green vs Orange documentation']
      },
      {
        title: 'DGFT Import Export Code (IEC) Registration & Annual Update',
        channelHint: 'Search: "DGFT IEC registration online process 2026"',
        duration: '15 mins',
        searchQuery: 'https://www.youtube.com/results?search_query=DGFT+IEC+registration+online+process',
        keyTakeaways: ['ANF-2A form filling', 'Aadhaar e-Sign / DSC validation', 'April-June mandatory confirmation']
      }
    ],
    officialReferences: [
      { label: 'DGFT Official Portal', url: 'https://www.dgft.gov.in/', purpose: 'IEC Issuance, Modification & Annual Update' },
      { label: 'Odisha SPCB OCMMS', url: 'https://odocmms.nic.in/', purpose: 'Odisha CTE / CTO pollution clearances' },
      { label: 'West Bengal WBPCB OCMMS', url: 'https://wbocmms.nic.in/', purpose: 'West Bengal CTE / CTO clearances' }
    ],
    exercise: {
      id: 'EX-D09',
      title: 'Industrial Licensing Sequence Challenge',
      scenario: 'A client in Howrah/Angul wants to start a 25-worker Food & Spices Grinding Factory with a 62.5 kVA Diesel Generator and export to Dubai.',
      deliverable: 'Map the chronological sequence: Company/FSSAI → SPCB CTE + Factory Plan → Setup → SPCB CTO + Fire NOC → DGFT IEC + ICEGATE AD Code.',
      passingCriteria: 'Achieve 100% sequence & category accuracy in Simulator 9.'
    },
    checklistDownloads: ['CA Capital Investment Certificate Format (SPCB)', 'DGFT IEC Annual Update SOP', 'Factory Worker & Machinery Declaration Checklist']
  },
  {
    day: 10,
    code: 'BFX-D10',
    title: 'Annual ROC Governance (AOC-4, MGT-7, DIR-3 KYC), Retainers & Final Certification Exam',
    track: 'ROC & Governance',
    theoryHours: 3,
    handsOnHours: 5,
    summary:
      'Master ongoing corporate retainers so clients stay 100% penalty-free: Annual ROC filing calendar (Companies & LLPs), Director KYC, Event-based filings (DIR-12, INC-22), and pass the Bizforgex Final Readiness Certification.',
    learningOutcomes: [
      'Calculate exact statutory due dates for ADT-1, AOC-4, MGT-7/7A, DIR-3 KYC, LLP Form 11 & LLP Form 8.',
      'Spot ₹100/day and ₹5,000 fixed penalty traps before client deadlines lapse.',
      'Execute director changes (DIR-12) and registered office shifting (INC-22) cleanly.',
      'Manage full client SLA communication independently from onboarding to delivery.'
    ],
    theoryTopics: [
      {
        duration: '1.2 Hrs',
        topic: 'Annual ROC Compliance Calendar (Pvt Ltd, OPC & LLP)',
        notes: [
          'DIR-3 KYC (All DIN holders): Due 30th September EVERY year! Missing deadline triggers instant DIN deactivation + ₹5,000 penalty per director!',
          'Private Limited AGM: Within 6 months of FY end (30th September). ADT-1 (Auditor): Within 15 days of AGM (~14th Oct). AOC-4 (Financials): Within 30 days of AGM (~29th Oct; ₹100/day penalty). MGT-7 / MGT-7A (Annual Return): Within 60 days of AGM (~28th Nov; ₹100/day penalty).',
          'OPC: No AGM required; AOC-4 due within 180 days of FY end (27th Sep); MGT-7A within 60 days thereafter.',
          'LLP: Form 11 (Annual Return) due 30th May; Form 8 (Accounts & Solvency) due 30th October — EVEN FOR ZERO TURNOVER LLPs (₹100/day uncapped penalty!).'
        ]
      },
      {
        duration: '1.0 Hr',
        topic: 'Event-Based MCA Changes (DIR-12, INC-22, SH-7, DPT-3)',
        notes: [
          'DIR-12: Appointing/Resigning Director within 30 days of Board/Shareholder Resolution.',
          'INC-22: Shifting Registered Office within 30 days of change.',
          'DPT-3: Annual Return of Deposits/Loans due 30th June every year for companies having any outstanding loans/advances.'
        ]
      },
      {
        duration: '0.8 Hr',
        topic: 'Bizforgex Client SLA, Anti-Fraud KYC & Escalation Protocol',
        notes: [
          '15-minute first contact SLA; transparent split between Govt Statutory Challan vs Professional Fee.',
          'Never file using unverified or tampered utility bills; always capture WhatsApp/Email written client approval of Draft MoA/Logo/Scope before final govt payment.'
        ]
      }
    ],
    workflow: [
      {
        step: 1,
        title: 'Q1–Q2 Deadline Sweep (May 30, June 30, Sep 30)',
        actor: 'Compliance Executive',
        action: 'File LLP Form 11 by May 30, Company DPT-3 by June 30, and DIR-3 KYC Web/e-Form for every director by Sep 30.',
        sla: '15 Days Prior to Due Date',
        commonTrap: 'Assuming a dormant/zero-revenue company or LLP does not need Annual ROC filings!'
      },
      {
        step: 2,
        title: 'Statutory Audit & AGM Pack Preparation',
        actor: 'CA / CS Reviewer',
        action: 'Coordinate Balance Sheet signing with Auditor, Notice of AGM, Directors’ Report & MGT-9/Board Report.',
        sla: 'August–September',
        commonTrap: 'Mismatch between Income Tax ITR balance sheet figures and AOC-4 MCA figures!'
      },
      {
        step: 3,
        title: 'File ADT-1, AOC-4 & MGT-7/7A + LLP Form 8',
        actor: 'CA / CS Reviewer',
        action: 'Submit all forms on MCA V3 before October/November deadlines; store signed SRN challans in client vault.',
        sla: 'Oct–Nov',
        commonTrap: 'Filing MGT-7 (for large companies) instead of MGT-7A (abridged for OPC & Small Companies).'
      },
      {
        step: 4,
        title: 'Deliver Compliance Health Report',
        actor: 'Compliance Executive',
        action: 'Send consolidated PDF pack (COI, GST, Udyam, ISO, AOC-4/MGT-7 SRNs) to client via email & WhatsApp.',
        sla: 'Post-Completion',
        commonTrap: 'Not pitching next year’s monthly GST + ROC retainer.'
      }
    ],
    simulatorType: 'roc-annual-exam',
    simulatorTitle: 'Annual ROC Calendar Audit & Final Operations Certification Exam',
    simulatorGoal: 'Match statutory due dates & penalty rules, fix dormant-entity misconceptions, and earn your Bizforgex Readiness Certificate.',
    youtubeReferences: [
      {
        title: 'AOC-4, MGT-7A, ADT-1 & DIR-3 KYC Complete Filing Guide on MCA V3',
        channelHint: 'Search: "AOC-4 MGT-7A DIR-3 KYC filing process MCA V3"',
        duration: '32 mins',
        searchQuery: 'https://www.youtube.com/results?search_query=AOC-4+MGT-7A+DIR-3+KYC+filing+process+MCA+V3',
        keyTakeaways: ['Small Company MGT-7A eligibility', 'DIN reactivation after ₹5,000 fee', 'LLP Form 8 & Form 11']
      }
    ],
    officialReferences: [
      { label: 'MCA Annual Filing Help Hub', url: 'https://www.mca.gov.in/content/mca/global/en/mca/master-data/MDS.html', purpose: 'Check Company Master Data, Last AGM & Balance Sheet date' }
    ],
    exercise: {
      id: 'EX-D10',
      title: 'Final Capstone Client Audit',
      scenario: 'A dormant Private Limited company incorporated in Feb 2025 had ₹0 turnover in FY 2025-26 and neither did DIR-3 KYC nor AOC-4/MGT-7A.',
      deliverable: 'Compute total minimum statutory penalties as of Nov 28, 2026 and list exact reactivation + filing sequence.',
      passingCriteria: 'Score 100% on Simulator 10 Final Exam to unlock Certified Associate status.'
    },
    checklistDownloads: ['Master Annual ROC Compliance Calendar (Pvt Ltd / OPC / LLP)', 'Client Final Delivery Pack Checklist', 'Bizforgex SLA Escalation Matrix']
  }
];
