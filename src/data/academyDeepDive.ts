export interface StatutoryFormRow {
  formOrRule: string;
  purpose: string;
  statutoryTimeline: string;
  latePenalty: string;
}

export interface RapidQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface RoleplayTurn {
  stage: 'Inbound Enquiry' | 'Document QA & Rejection' | 'Payment & Objection';
  clientMessage: string;
  options: {
    label: string;
    isBest: boolean;
    feedback: string;
  }[];
}

export interface DayDeepDiveContent {
  day: number;
  caseStudy: {
    title: string;
    clientProfile: string;
    whatWentWrong: string;
    bizforgexFix: string;
    moneyAndTimeSaved: string;
  };
  statutoryForms: StatutoryFormRow[];
  rapidQuiz: RapidQuizQuestion[];
  roleplay: RoleplayTurn[];
}

export const DAY_DEEP_DIVE_CONTENT: DayDeepDiveContent[] = [
  {
    day: 1,
    caseStudy: {
      title: 'How Rule 8A Screening Saved ₹1,000 & 10 Days for a Bhubaneswar Solar Startup',
      clientProfile: '3-founder Solar EPC firm applying for "Odisha National Solar Solutions Private Limited".',
      whatWentWrong:
        'A previous agent submitted the name without checking Rule 8B ("National" requires Central Govt NOC) or IP India Class 37 ("ODISHASOLAR" active wordmark). CRC rejected the SRN outright and forfeited the ₹1,000 challan.',
      bizforgexFix:
        'Ran phonetic + Class 37/40 IP India search first, coined "Kalinga Heliovolt Renewables Private Limited" + mapped exact 5-digit NIC 35105, and cleared SPICe+ Part A in 28 hours on first attempt.',
      moneyAndTimeSaved: 'Saved ₹1,000 forfeited challan + 10 days CRC delay.'
    },
    statutoryForms: [
      { formOrRule: 'SPICe+ Part A', purpose: 'Company Name Reservation (2 names)', statutoryTimeline: 'Valid 20 days once approved', latePenalty: '₹1,000 forfeited on rejection/expiry' },
      { formOrRule: 'Rule 8 & 8A', purpose: 'Phonetic/Visual & Trademark conflict check', statutoryTimeline: 'Pre-filing mandatory', latePenalty: 'CRC Resubmission (15d) or Rejection' },
      { formOrRule: 'Class 3 DSC', purpose: 'Director/Subscriber e-Signing token', statutoryTimeline: '2-year validity (Video KYC)', latePenalty: 'Filing blocked without MCA V3 Role Association' }
    ],
    rapidQuiz: [
      {
        question: 'How many days does an approved SPICe+ Part A name remain reserved for a new company?',
        options: ['7 days', '20 days', '60 days'],
        correctIndex: 1,
        explanation: 'Approved new company names stay reserved strictly for 20 days; Part B must be filed before expiry.'
      },
      {
        question: 'Does adding ".in" or pluralizing an existing trademark clear Rule 8A?',
        options: ['Yes, domain suffixes make it unique', 'No, Rule 8A ignores plurals, spaces, phonetic equivalents & domains', 'Only in West Bengal'],
        correctIndex: 1,
        explanation: 'Under Rule 8A, plurals, spacing, phonetic equivalents, and .com/.in suffixes are treated as identical.'
      },
      {
        question: 'Before associating a Class 3 DSC on MCA V3, what must be running on the workstation?',
        options: ['emSigner / emBridge service as Administrator', 'Only Adobe Reader', 'No software needed'],
        correctIndex: 0,
        explanation: 'MCA V3 communicates with USB DSC tokens over localhost via emSigner/emBridge.'
      }
    ],
    roleplay: [
      {
        stage: 'Inbound Enquiry',
        clientMessage: '"Hi, register my company today as India National Tech Pvt Ltd. Tell me fixed price now."',
        options: [
          { label: '"Sir send ₹5,999 right now, we will book India National Tech today itself!"', isBest: false, feedback: 'Wrong! "India" and "National" violate Rule 8B and will forfeit the ₹1,000 MCA challan.' },
          { label: '"Namaste Ji! Quick alert before paying fees: words like India & National require Central Govt approval under Rule 8B. Share 3 backup brand names & your main activity so we run a free IP India + MCA check in 30 minutes."', isBest: true, feedback: 'Spot on! You demonstrated authority, prevented a challan loss, and qualified scope cleanly.' }
        ]
      },
      {
        stage: 'Document QA & Rejection',
        clientMessage: '"I wrote my business activity as: All kinds of trading, IT, real estate, agriculture and import-export."',
        options: [
          { label: '"Okay, I will paste all 5 sectors into SPICe+ Part A."', isBest: false, feedback: 'CRC officers reject vague multi-sector Part A descriptions without matching a primary NIC code.' },
          { label: '"CRC requires a focused primary activity matching one 5-digit NIC 2008 code. Please confirm your #1 core revenue activity for Part A; ancillary clauses can be structured cleanly in e-MOA."', isBest: true, feedback: 'Correct! Focusing Part A on the primary NIC code prevents CRC resubmission.' }
        ]
      },
      {
        stage: 'Payment & Objection',
        clientMessage: '"Why do I have to pay ₹1,000 + booking advance upfront before my name is approved?"',
        options: [
          { label: '"MCA does not allow filing SPICe+ Part A without paying the ₹1,000 statutory challan live. We screen Trademark conflicts free beforehand and share your official SRN receipt on Day 1."', isBest: true, feedback: 'Clear, transparent, and builds trust while following Bizforgex payment policy.' },
          { label: '"Pay ₹1,000 to my personal PhonePe and I will adjust later."', isBest: false, feedback: 'Strictly prohibited! All payments must go only to official corporate current account / Razorpay invoice.' }
        ]
      }
    ]
  },
  {
    day: 2,
    caseStudy: {
      title: 'Preventing a ₹50,000 INC-20A Penalty & Re-Sign Disaster on SPICe+ Part B',
      clientProfile: 'Kolkata Tech Pvt Ltd (₹10L Authorized Capital, rented office, 2 directors).',
      whatWentWrong:
        'A trainee edited Authorized Capital in Part B AFTER generating INC-33/34 e-MOA/AOA (breaking digital hashes), uploaded a 95-day-old electricity bill, and never reminded the founder about INC-20A.',
      bizforgexFix:
        'Collected fresh 12-day CESC bill + landlord-signed NOC, finalized Part B BEFORE generating linked forms, and set an automated Day-30 & Day-120 INC-20A tracker after current account deposit.',
      moneyAndTimeSaved: 'Avoided ₹50,000 company + ₹1,000/day director INC-20A penalty & 2 weeks of resubmission.'
    },
    statutoryForms: [
      { formOrRule: 'SPICe+ Part B / INC-33 / 34', purpose: 'Incorporation + e-MOA + e-AOA', statutoryTimeline: 'Within 20 days of Part A approval', latePenalty: 'Name reservation expires' },
      { formOrRule: 'AGILE-PRO-S', purpose: 'Linked GST, EPFO, ESIC, Bank & Prof Tax', statutoryTimeline: 'Mandatory with Part B', latePenalty: 'Cannot submit Part B without linked AGILE' },
      { formOrRule: 'Form INC-20A', purpose: 'Declaration of Commencement of Business', statutoryTimeline: 'Within 180 days of COI', latePenalty: '₹50,000 company + ₹1,000/day per director' }
    ],
    rapidQuiz: [
      {
        question: 'What happens if you edit a field in SPICe+ Part B after generating INC-33 (e-MOA)?',
        options: ['It auto-updates INC-33', 'It invalidates all linked forms requiring regeneration & re-signing', 'Nothing changes'],
        correctIndex: 1,
        explanation: 'MCA V3 locks linked form hashes; editing Part B forces discarding and regenerating INC-33, INC-34 & AGILE-PRO-S.'
      },
      {
        question: 'Maximum acceptable age of a Registered Office Electricity/Utility Bill for MCA CRC?',
        options: ['6 months', '2 months (60 days)', '1 year'],
        correctIndex: 1,
        explanation: 'CRC strictly enforces utility bills not older than 2 months from the date of filing.'
      },
      {
        question: 'Before filing Form INC-20A, where must subscribers deposit paid-up share capital?',
        options: ['Director personal savings account', 'Cash in office safe', 'Newly opened Company Current Bank Account from personal accounts'],
        correctIndex: 2,
        explanation: 'INC-20A requires bank statement proof of subscription money credited into the company current account.'
      }
    ],
    roleplay: [
      {
        stage: 'Inbound Enquiry',
        clientMessage: '"Our name is approved! Let us set ₹25 Lakhs Authorized Capital in West Bengal so it looks big."',
        options: [
          { label: '"Sure Sir, ₹25 Lakhs looks impressive, let us file right away."', isBest: false, feedback: 'In West Bengal, higher Authorized Capital adds heavy state stamp duty upfront unnecessarily.' },
          { label: '"Great news! Before setting ₹25 Lakhs in West Bengal, note that WB stamp duty rises sharply above ₹1–₹10 Lakhs. Starting at ₹1L–₹5L (upgradeable anytime later via SH-7) keeps your Day-1 govt fee minimal. Should we check both slabs?"', isBest: true, feedback: 'Excellent advisory! Clients love proactive stamp-duty savings.' }
        ]
      },
      {
        stage: 'Document QA & Rejection',
        clientMessage: '"My office is rented from Mr. Das, so I signed the Landlord NOC myself as the tenant and attached a 4-month-old bill."',
        options: [
          { label: '"Thank you Ji! CRC rejects both: (1) utility bills older than 60 days and (2) tenant-signed NOCs. Please get the NOC signed by Mr. Das (exact name on this month’s bill) + attach the Rent Agreement."', isBest: true, feedback: 'Polite, exact, and avoids guaranteed CRC Resubmission.' },
          { label: '"Okay, I will upload it and see if officer accepts."', isBest: false, feedback: 'Never upload known CRC defects — it wastes 10–15 days.' }
        ]
      },
      {
        stage: 'Payment & Objection',
        clientMessage: '"COI came! Why are you asking for an INC-20A compliance step now? Company is already registered!"',
        options: [
          { label: '"COI creates the company, but Section 10A forbids starting business or borrowing until subscribers deposit paid-up capital into the Corporate Bank Account and file Form INC-20A within 180 days — otherwise MCA levies ₹50,000 fine!"', isBest: true, feedback: 'Clear legal authority that protects the client and closes compliance seamlessly.' },
          { label: '"It is optional, you can ignore it."', isBest: false, feedback: 'Dangerous advice — leads to ₹50,000 fine and ROC strike-off.' }
        ]
      }
    ]
  },
  {
    day: 3,
    caseStudy: {
      title: 'Rescuing an LLP from Uncapped ₹100/Day Form 3 Penalties & Missing PAN Delay',
      clientProfile: '2-partner Consulting LLP incorporated in Odisha with ₹1,00,000 contribution.',
      whatWentWrong:
        'Partners waited 45 days thinking LLP Agreement could be signed casually later, and assumed PAN was included in FiLLiP (it is NOT — bank account stayed stuck for 3 weeks).',
      bizforgexFix:
        'Immediately filed NSDL Form 49A on Day 1 post-LLPIN, procured Odisha non-judicial stamp paper dated AFTER COI, notarized with 2 witnesses, filed Form 3 cleanly, and generated zero-fee Udyam MSME.',
      moneyAndTimeSaved: 'Prevented ₹3,000+/month uncapped Form 3 fees and unlocked 50% Trademark rebate.'
    },
    statutoryForms: [
      { formOrRule: 'RUN-LLP & FiLLiP', purpose: 'LLP Name + Incorporation + 2 DPINs', statutoryTimeline: '3–6 working days', latePenalty: '₹200 RUN / ₹500 FiLLiP (up to ₹1L)' },
      { formOrRule: 'LLP Form 3', purpose: 'Filing stamped & notarized LLP Agreement', statutoryTimeline: 'Strictly within 30 days of COI', latePenalty: '₹100/day UNCAPPED additional fee!' },
      { formOrRule: 'NSDL Form 49A + Udyam', purpose: 'LLP PAN/TAN + Govt MSME Certificate', statutoryTimeline: 'Immediately post-LLPIN', latePenalty: 'Bank account & ₹4,500 TM rebate blocked' }
    ],
    rapidQuiz: [
      {
        question: 'Does MCA Form FiLLiP automatically issue PAN and TAN for an LLP like SPICe+ does for Pvt Ltd?',
        options: ['Yes, always bundled', 'No — executive must apply separately via NSDL/Protean Form 49A post-LLPIN', 'LLPs do not need PAN'],
        correctIndex: 1,
        explanation: 'Unlike SPICe+, FiLLiP does not auto-allot PAN/TAN; filing Form 49A right after LLPIN is critical.'
      },
      {
        question: 'What is the statutory late fee for filing LLP Form 3 past 30 days of Incorporation?',
        options: ['₹500 flat', '₹100 per day with NO upper cap', 'No late fee'],
        correctIndex: 1,
        explanation: 'Form 3 attracts ₹100 per day uncapped additional fee under LLP Rules.'
      },
      {
        question: 'Can the LLP Agreement execution date be BEFORE the Certificate of Incorporation date?',
        options: ['Yes, up to 15 days prior', 'No — agreement must be executed ON or AFTER Date of Incorporation', 'Only if notarized'],
        correctIndex: 1,
        explanation: 'An entity cannot enter an agreement before legally coming into existence on the COI date.'
      }
    ],
    roleplay: [
      {
        stage: 'Inbound Enquiry',
        clientMessage: '"Me and my friend are starting a small consulting firm with ₹2L budget, no VC funding. Should we do Pvt Ltd or LLP?"',
        options: [
          { label: '"Always do Pvt Ltd, LLP is useless."', isBest: false, feedback: 'Poor advisory — Pvt Ltd mandates annual statutory audit regardless of turnover.' },
          { label: '"For a 2-partner bootstrapped consultancy without VC equity/ESOP plans, an LLP gives limited liability with far lower annual audit & ROC overhead. We also bundle Form 3, NSDL PAN & free Udyam MSME!"', isBest: true, feedback: 'Consultative, accurate, and builds high client confidence.' }
        ]
      },
      {
        stage: 'Document QA & Rejection',
        clientMessage: '"I got the stamp paper dated September 29 and signed the LLP Agreement early; our LLP certificate came October 1."',
        options: [
          { label: '"Good, that saves time, I will upload to Form 3."', isBest: false, feedback: 'Fatal legal defect — MCA rejects pre-incorporation LLP Agreements.' },
          { label: '"Important compliance catch: an LLP Agreement cannot be dated before the Date of Incorporation (Oct 1). Let us re-execute it on stamp paper dated on or after Oct 1 with 2 witnesses so Form 3 clears cleanly."', isBest: true, feedback: 'Exact statutory catch before submission.' }
        ]
      },
      {
        stage: 'Payment & Objection',
        clientMessage: '"Why do I need Udyam MSME right now? I only want Trademark next week."',
        options: [
          { label: '"Registering Udyam first (₹0 Govt fee) legally cuts your IP India Trademark Govt Fee in half — from ₹9,000 down to ₹4,500 per class!"', isBest: true, feedback: 'Concrete ₹4,500 savings makes the client say yes immediately.' },
          { label: '"Udyam is just for factory loans."', isBest: false, feedback: 'Wrong — service LLPs & startups get 50% Trademark rebate & tender preference via Udyam.' }
        ]
      }
    ]
  },
  {
    day: 4,
    caseStudy: {
      title: 'Odisha ELBO HT (33kV) & West Bengal Class I Approval Without Inspectorate Rejection',
      clientProfile: 'Electrical EPC contractor bidding for TPCODL (Odisha) & WBSEDCL (West Bengal) substation works.',
      whatWentWrong:
        'Client originally had a Medium Voltage (650V) SCC supervisor, a Wireman still mapped to an older contractor, a 500V Megger instead of 5kV, and a KMC Trade License reading "Electrical Goods Shop".',
      bizforgexFix:
        'Verified unlinked HT 33kV SCC permit & 50% certified Wiremen, arranged STL Bhubaneswar / NABL calibration for 5kV Megger & Earth Tester, amended Trade License wording to "Electrical Contractor", and paid WB GRIPS Head 0043 accurately.',
      moneyAndTimeSaved: 'Avoided 45-day board rejection & qualified client before DISCOM tender closing.'
    },
    statutoryForms: [
      { formOrRule: 'Odisha ELBO Portal', purpose: 'MV (650V) / HT (33kV) / EHT Contractor License', statutoryTimeline: '20–30 working days (3-yr validity)', latePenalty: 'Rejection if SCC/Wireman dual-mapped' },
      { formOrRule: 'WB e-District + GRIPS', purpose: 'WB Class II (LT) & Class I (HT) + Head 0043 Challan', statutoryTimeline: '20–30 working days', latePenalty: 'Wrong GRIPS head forfeits treasury receipt' },
      { formOrRule: 'STL / NABL Calibration', purpose: 'Earth Tester + 500V/5kV Megger Test Certificate', statutoryTimeline: 'Valid 1 year (serial match with GST invoice)', latePenalty: 'Inspectorate holds license grant' }
    ],
    rapidQuiz: [
      {
        question: 'Can a licensed SCC Supervisor mapped to Contractor A simultaneously be mapped to Contractor B?',
        options: ['Yes, up to 3 contractors', 'No — exclusive employment undertaking is mandatory; dual-mapping triggers rejection', 'Only in MV class'],
        correctIndex: 1,
        explanation: 'CEA regulations & State Electrical Boards strictly prohibit simultaneous dual mapping of SCC Supervisors or Wiremen.'
      },
      {
        question: 'What exact Nature of Trade wording is required on a West Bengal Trade License for an Electrical Contractor?',
        options: ['"Hardware & General Supply"', '"Electrical Contractor"', 'Any retail shop wording works'],
        correctIndex: 1,
        explanation: 'West Bengal Directorate of Electricity rejects applications where Trade License does not state "Electrical Contractor".'
      },
      {
        question: 'Which Insulation Tester (Megger) rating is needed for HT (33kV) Contractor License?',
        options: ['500V only', '2500V / 5000V (5kV) Megger with valid STL/NABL calibration', 'No Megger needed'],
        correctIndex: 1,
        explanation: 'MV permits use 500V/1000V Meggers; HT (33kV) requires a 2500V/5000V Megger calibrated at STL or NABL lab.'
      }
    ],
    roleplay: [
      {
        stage: 'Inbound Enquiry',
        clientMessage: '"I need Odisha Electrical License urgently in 7 days for TPCODL tender. Tell total rate!"',
        options: [
          { label: '"Sir ₹18,000 total, 7 days guaranteed, send Aadhaar."', isBest: false, feedback: 'False SLA promise! ELBO scrutiny + calibration + inspection takes 20–30 working days.' },
          { label: '"Namaste Ji! ELBO licensing takes 20–30 working days once dossier is defect-free. Let us run a 2-minute eligibility check: (1) MV or HT 33kV? (2) Unlinked SCC Supervisor & Wiremen ready? (3) Calibrated Megger & Bank Solvency?"', isBest: true, feedback: 'Protects Bizforgex reputation and qualifies exact voltage tier before pricing.' }
        ]
      },
      {
        stage: 'Document QA & Rejection',
        clientMessage: '"My friend is an SCC Supervisor already working at another firm, let us just put his permit on my file too."',
        options: [
          { label: '"Strictly never Ji — ELBO & WB boards cross-check active permit numbers electronically. Dual-mapping leads to immediate rejection and disciplinary action. We only file with a genuinely released/exclusive SCC holder."', isBest: true, feedback: '100% compliant and prevents blacklisting.' },
          { label: '"No issue, nobody checks on portal."', isBest: false, feedback: 'Major compliance violation — instant rejection.' }
        ]
      },
      {
        stage: 'Payment & Objection',
        clientMessage: '"Why is GRIPS / ELBO challan separate from your service fee? I will pay total after license PDF comes."',
        options: [
          { label: '"Treasury challans (GRIPS / ELBO) are paid live on the govt portal to generate your Application Reference Number. We separate Govt Challan at actuals (official receipt shared Day 1) and split our professional fee 50% advance / 50% on submission receipt."', isBest: true, feedback: 'Transparent split that solves trust concerns cleanly.' },
          { label: '"Okay pay everything after 30 days."', isBest: false, feedback: 'Violates Bizforgex payment policy — never fund client govt challans on credit.' }
        ]
      }
    ]
  },
  {
    day: 5,
    caseStudy: {
      title: 'Overturning a GST REG-03 Show-Cause Notice in 48 Hours & Preventing Rule 10A Suspension',
      clientProfile: 'D2C Trader operating from a father-owned commercial floor applying for GSTIN.',
      whatWentWrong:
        'Uploaded only a handwritten Consent Letter without the father’s Electricity Bill -> Officer issued REG-03 giving 7 working days to respond or face REG-05 rejection.',
      bizforgexFix:
        'Assembled single high-DPI PDF containing Signed Consent Letter + Father’s current-month Electricity Bill + Geo-tagged shop board photo -> filed REG-04 within 24 hours -> GSTIN issued in 3 days + Rule 10A bank update closed on Day 12.',
      moneyAndTimeSaved: 'Avoided REG-05 rejection & prevented automatic Day-45 GSTIN suspension.'
    },
    statutoryForms: [
      { formOrRule: 'GST REG-01 (TRN -> ARN)', purpose: 'New GSTIN Application + Aadhaar Auth', statutoryTimeline: 'TRN 15d; Approval 3–7 working days', latePenalty: 'ARN stalls if client skips Aadhaar OTP link' },
      { formOrRule: 'GST REG-03 -> REG-04', purpose: 'Officer Clarification Notice & Reply', statutoryTimeline: 'Strictly 7 working days from notice', latePenalty: 'Auto-rejection in Form REG-05' },
      { formOrRule: 'Rule 10A + GSTR-1 / 3B', purpose: 'Bank Update + Monthly Sales/Tax Returns', statutoryTimeline: 'Bank: 45d; GSTR-1: 11th; 3B: 20th', latePenalty: 'GSTIN suspended post-45d; ₹20–₹50/day Nil late fee' }
    ],
    rapidQuiz: [
      {
        question: 'When using a Consent Letter for GST Principal Place of Business, what MUST accompany it?',
        options: ['Only tenant Aadhaar', 'Owner’s underlying Electricity Bill or Municipal Property Tax Receipt', 'Nothing else'],
        correctIndex: 1,
        explanation: 'Consent Letter without owner’s ownership proof (Electricity Bill/Tax Receipt) causes 90% of REG-03 rejections.'
      },
      {
        question: 'Within how many working days must Form GST REG-04 be filed after receiving REG-03?',
        options: ['30 days', '7 working days', '45 days'],
        correctIndex: 1,
        explanation: 'Failure to file REG-04 within 7 working days results in automatic REG-05 rejection.'
      },
      {
        question: 'Under Rule 10A, within how many days of GSTIN grant must the business bank account be added?',
        options: ['45 days (or before GSTR-1)', '180 days', 'Not required for proprietors'],
        correctIndex: 0,
        explanation: 'Missing Rule 10A bank update within 45 days triggers automatic GSTIN suspension on GSTN.'
      }
    ],
    roleplay: [
      {
        stage: 'Inbound Enquiry',
        clientMessage: '"I have zero sales yet, just want GST for B2B vendor onboarding. Once I get GSTIN I don’t need to file anything until sales start, right?"',
        options: [
          { label: '"Yes Sir, zero sales means zero returns needed."', isBest: false, feedback: 'Wrong! Nil GSTR-1 & GSTR-3B are mandatory every period or ₹20–₹50/day late fee accrues.' },
          { label: '"Important heads-up Ji: once GSTIN is active, monthly/quarterly Nil GSTR-1 & GSTR-3B filings are still mandatory even with ₹0 sales (otherwise late fees accrue daily), plus Bank update within 45 days under Rule 10A. We handle both cleanly!"', isBest: true, feedback: 'Honest guidance that also opens a recurring GST return retainer.' }
        ]
      },
      {
        stage: 'Document QA & Rejection',
        clientMessage: '"Officer sent REG-03 saying Consent Letter invalid! Let us re-upload the exact same Consent Letter PDF."',
        options: [
          { label: '"Re-uploading the same PDF triggers REG-05 rejection! Let us attach the landlord’s latest Electricity Bill / Property Tax Receipt + geo-tagged office photo + crisp REG-04 explanation within 48 hours."', isBest: true, feedback: 'Exact procedural fix inside the 7-day window.' },
          { label: '"Sure, let us re-upload it twice."', isBest: false, feedback: 'Guaranteed rejection.' }
        ]
      },
      {
        stage: 'Payment & Objection',
        clientMessage: '"GST portal fee is ₹0, why are you charging professional fee?"',
        options: [
          { label: '"Exactly right — we show ₹0 Govt Fee transparently! Our fee covers HSN/SAC mapping, ownership chain audit to prevent REG-03 rejection, Aadhaar auth tracking, REG-06 delivery, and Rule 10A Bank setup."', isBest: true, feedback: 'Frames value cleanly without hiding ₹0 govt fee.' },
          { label: '"No, govt charges ₹2,000 hidden tax."', isBest: false, feedback: 'Never lie about statutory govt fees!' }
        ]
      }
    ]
  },
  {
    day: 6,
    caseStudy: {
      title: 'Saving ₹9,000 Across 2 Classes via Pre-Filing Udyam & Defeating a Section 11 Citation',
      clientProfile: 'Pvt Ltd Electrical Brand selling Switches (Class 9) & Contracting Services (Class 37).',
      whatWentWrong:
        'Client wanted to file as Pvt Ltd without Udyam (₹18,000 govt fee for 2 classes) and almost printed ® on cartons on Day 1.',
      bizforgexFix:
        'Generated Udyam Certificate first -> cut IP India fee to ₹9,000 total (₹4,500 × 2), issued instant ™ receipt, warned against premature ® under Sec 107, and defeated a Section 11 objection within 30 days via Anti-Dissection Rule.',
      moneyAndTimeSaved: 'Saved ₹9,000 statutory fee immediately + prevented application abandonment.'
    },
    statutoryForms: [
      { formOrRule: 'Form TM-A + TM-48', purpose: 'New Trademark Application + POA', statutoryTimeline: 'Instant ™ usage on filing receipt', latePenalty: '₹4,500 (MSME/Ind) vs ₹9,000 (Company without Udyam)' },
      { formOrRule: 'Sec 9 / Sec 11 Exam Reply', purpose: 'Legal response to Registry Objection', statutoryTimeline: 'Strictly 30 days from Exam Report', latePenalty: 'Application marked "Abandoned"' },
      { formOrRule: 'Section 107 Warning', purpose: '™ (applied) vs ® (registered only)', statutoryTimeline: 'Until Registration Certificate', latePenalty: 'Criminal/statutory penalty for fake ® use' }
    ],
    rapidQuiz: [
      {
        question: 'How does a Private Limited Company legally qualify for the ₹4,500 Trademark Govt Fee instead of ₹9,000?',
        options: ['By writing a letter', 'By uploading a valid MSME Udyam Certificate or DPIIT Startup Recognition Certificate', 'Companies can never get ₹4,500'],
        correctIndex: 1,
        explanation: 'Udyam MSME or DPIIT Startup Recognition cuts IP India TM-A Govt Fee by 50% (₹4,500/class).'
      },
      {
        question: 'What is the statutory deadline to file a legal reply to a Trademark Examination Report (Section 9/11)?',
        options: ['30 days', '90 days', '180 days'],
        correctIndex: 0,
        explanation: 'Missing the 30-day reply window causes the Registry to mark the application Abandoned.'
      },
      {
        question: 'Which symbol can a brand legally display immediately after receiving the TM-A Filing Receipt?',
        options: ['® symbol', '™ symbol only (® only after final registration certificate)', '© symbol'],
        correctIndex: 1,
        explanation: 'Using ® before registration is punishable under Section 107 of the Trade Marks Act.'
      }
    ],
    roleplay: [
      {
        stage: 'Inbound Enquiry',
        clientMessage: '"Register my Pvt Ltd brand logo today in Class 35 & Class 42. Also can I print ® on my website tonight?"',
        options: [
          { label: '"Yes print ® tonight, send ₹18,000 govt fee."', isBest: false, feedback: 'Wrong on both counts! Premature ® violates Sec 107, and Udyam saves ₹9,000.' },
          { label: '"You can use ™ legally tonight right after TM-A filing (reserve ® until final certificate under Sec 107). Also, if we generate your free Udyam Certificate first, your Govt Fee for 2 classes drops from ₹18,000 to ₹9,000!"', isBest: true, feedback: 'High-trust expert advice saving ₹9,000 on Day 1.' }
        ]
      },
      {
        stage: 'Document QA & Rejection',
        clientMessage: '"Claim I have been using this brand since 2018 even though I have zero invoices or website proof."',
        options: [
          { label: '"IP India strictly mandates a notarized User Affidavit + dated invoices/ads for Prior Use; filing unsupported dates fails Formalities Check. Let us file cleanly as Proposed to be Used (or attach verifiable dated invoices)."', isBest: true, feedback: 'Prevents formalities rejection & affidavit fraud.' },
          { label: '"No problem, I will type 2018 without attachments."', isBest: false, feedback: 'Triggers instant Formalities Check Fail.' }
        ]
      },
      {
        stage: 'Payment & Objection',
        clientMessage: '"Why does IP India charge per class? Can you cover electronics + restaurant + software in one ₹4,500 fee?"',
        options: [
          { label: '"Under the Nice Classification, IP India charges statutory fees per Class (e.g., Class 9 Electronics, Class 42 Software, Class 43 Food). We prioritize your primary core class first so budget stays optimized."', isBest: true, feedback: 'Clear, accurate, and prevents surprise bills.' },
          { label: '"Yes, single ₹4,500 covers all 45 classes."', isBest: false, feedback: 'Completely false.' }
        ]
      }
    ]
  },
  {
    day: 7,
    caseStudy: {
      title: 'Why Choosing IAF ISO (IMS Trio) Won an OPTCL Substation Technical Bid',
      clientProfile: 'HT Electrical Contractor bidding on OPTCL & GeM tenders + LED Manufacturer exporting to EU.',
      whatWentWrong:
        'A competitor contractor submitted a cheap ₹1,500 Non-IAF ISO PDF — disqualified at technical evaluation because it failed `iafcertsearch.org` lookup.',
      bizforgexFix:
        'Delivered IAF-accredited IMS Bundle (ISO 9001 + 14001 + 45001) with Stage 1 HIRA & Quality Manual verified live on IAF CertSearch; mapped LED exporter cleanly to BIS CRS (India lab) + CE Technical File (EU).',
      moneyAndTimeSaved: 'Protected ₹2+ Crore tender qualification & prevented customs hold in EU.'
    },
    statutoryForms: [
      { formOrRule: 'IAF ISO (9001/14001/45001)', purpose: 'Govt Tender-valid QMS / EMS / OH&S', statutoryTimeline: '5–10 days (3-yr validity + annual surv.)', latePenalty: 'Non-IAF gets disqualified on GeM / PWD / OPTCL' },
      { formOrRule: 'ISO/IEC 27001:2022', purpose: 'Information Security (SoA 93 Controls)', statutoryTimeline: '10–15 days', latePenalty: 'Enterprise SaaS / EU contracts blocked' },
      { formOrRule: 'BIS CRS vs BIS ISI', purpose: 'Electronics Lab Test vs Factory Audit (QCO)', statutoryTimeline: '15–45 days on manakonline.in', latePenalty: 'Seizure/penalty selling QCO goods without BIS' }
    ],
    rapidQuiz: [
      {
        question: 'Which registry verifies authentic IAF-accredited ISO certificates for Government tenders?',
        options: ['iafcertsearch.org', 'mca.gov.in', 'udyamregistration.gov.in'],
        correctIndex: 0,
        explanation: 'IAF CertSearch (iafcertsearch.org) is the global official database verifying IAF signatory certificates.'
      },
      {
        question: 'How does BIS CRS (electronics/LEDs/IT) differ from BIS ISI Mark (steel/cables/cement)?',
        options: ['No difference', 'CRS relies on BIS-recognized Lab Sample Testing (no factory audit), while ISI requires mandatory Factory Audit', 'CRS is only for food'],
        correctIndex: 1,
        explanation: 'BIS CRS is sample-testing based for electronics/IT; ISI Mark requires factory inspection and in-house lab verification.'
      },
      {
        question: 'Which ISO standard requires a Hazard Identification & Risk Assessment (HIRA) for electrical contractors?',
        options: ['ISO 22000', 'ISO 45001:2018 (Occupational Health & Safety)', 'ISO 27001'],
        correctIndex: 1,
        explanation: 'ISO 45001:2018 governs OH&S safety systems and HIRA risk controls.'
      }
    ],
    roleplay: [
      {
        stage: 'Inbound Enquiry',
        clientMessage: '"Another agent quoted ₹1,500 for ISO 9001 for my OPTCL Govt tender. Can you match ₹1,500?"',
        options: [
          { label: '"Yes sir, take ₹1,200 PDF right now."', isBest: false, feedback: 'Non-IAF budget certificates fail iafcertsearch.org and disqualify the contractor from govt bids!' },
          { label: '"Careful Ji! ₹1,500 certificates are unaccredited Non-IAF PDFs that fail iafcertsearch.org verification and trigger technical bid rejection on OPTCL & GeM. We issue genuine IAF-accredited ISO (NABCB/EGAC/UKAS) with Stage 1/2 documentation in 5–7 days."', isBest: true, feedback: 'Educates the buyer and converts on trust instead of racing to the bottom.' }
        ]
      },
      {
        stage: 'Document QA & Rejection',
        clientMessage: '"My GST certificate shows Hardware Trading, but print EHT 132kV Substation Installation on my ISO certificate."',
        options: [
          { label: '"Registrars verify ISO Scope against objective evidence (GST activity / work orders / sales bills) during Stage 2 audit. Please share an electrical work order or add the activity to GST so the certificate passes audit cleanly."', isBest: true, feedback: 'Maintains audit integrity and prevents revocation.' },
          { label: '"No problem, I will type anything you want."', isBest: false, feedback: 'Fails Stage 2 verification.' }
        ]
      },
      {
        stage: 'Payment & Objection',
        clientMessage: '"Is ISO valid lifetime once I pay?"',
        options: [
          { label: '"ISO certificates carry 3-year validity subject to Annual Surveillance Audits in Year 1 and Year 2 to keep your IAF CertSearch QR status ACTIVE during tenders."', isBest: true, feedback: 'Transparent lifecycle expectation & builds Year-1 surveillance retention.' },
          { label: '"Yes lifetime validity, never renew."', isBest: false, feedback: 'False — status turns Suspended if surveillance is missed.' }
        ]
      }
    ]
  },
  {
    day: 8,
    caseStudy: {
      title: 'Catching an FSSAI Central License Requirement for a ₹14 Lakh Food Importer',
      clientProfile: 'Startup importing specialty olive oil (₹14L annual turnover) + Bhubaneswar water plant.',
      whatWentWrong:
        'Founder almost applied for ₹100 FSSAI Basic Registration thinking turnover was near ₹12L — Customs ICEGATE immediately blocks food imports without an FSSAI Central License.',
      bizforgexFix:
        'Assigned Central License (Form B) + DGFT IEC for importer; assembled NABL Water Potability Test + Premise Blueprint + Signed Form IX Nomination for the packaged water plant.',
      moneyAndTimeSaved: 'Avoided customs demurrage & zero-refund FoSCoS rejection.'
    },
    statutoryForms: [
      { formOrRule: 'FoSCoS Form A (Basic)', purpose: 'Turnover < ₹12 Lakhs (Non-importer)', statutoryTimeline: '7–10 days (1–5 yr validity)', latePenalty: '₹100/yr Govt fee (non-refundable if wrong tier)' },
      { formOrRule: 'FoSCoS Form B (State / Central)', purpose: 'State ₹12L–₹20Cr | Central >₹20Cr or Importer/E-comm', statutoryTimeline: '15–30 days (+ Form IX & NABL Water Test)', latePenalty: 'DO query auto-rejects after 30 days' },
      { formOrRule: 'FSSAI Form D-1 & PSARA', purpose: 'Manufacturer Annual Return + State Security License', statutoryTimeline: 'D-1: May 31 annually | PSARA: 45–60 days', latePenalty: 'Form D-1 late fee ₹100/day automatic!' }
    ],
    rapidQuiz: [
      {
        question: 'A startup with ₹9 Lakh turnover imports chocolates from Belgium. Which FSSAI tier is mandatory?',
        options: ['Basic Registration (since < ₹12L)', 'Central License (mandatory for ALL food importers regardless of turnover)', 'No FSSAI needed'],
        correctIndex: 1,
        explanation: 'All food importers, exporters, and central e-commerce FBOs require an FSSAI Central License regardless of turnover.'
      },
      {
        question: 'Which document is mandatory for a Private Limited company applying for State/Central FSSAI Form B?',
        options: ['Form IX (Board Nomination of Food Safety Supervisor)', 'Only director Aadhaar', 'Trademark certificate'],
        correctIndex: 0,
        explanation: 'Signed Form IX Board Resolution nominating the responsible Food Safety person is mandatory on FoSCoS.'
      },
      {
        question: 'What is the annual due date for Food Manufacturers/Importers to file FSSAI Return Form D-1?',
        options: ['31st December', '31st May every year (₹100/day penalty if missed)', 'Not required'],
        correctIndex: 1,
        explanation: 'Form D-1 must be filed online on FoSCoS by May 31 each year; delay triggers ₹100/day fine.'
      }
    ],
    roleplay: [
      {
        stage: 'Inbound Enquiry',
        clientMessage: '"I want to import protein bars worth ₹10 Lakhs this year. Give me the ₹100 FSSAI Basic registration."',
        options: [
          { label: '"Sure, ₹100 govt fee + our charge, done in 2 days."', isBest: false, feedback: 'Wrong! Customs will block shipment clearance without Central FSSAI.' },
          { label: '"Important compliance save Ji: under FSSAI rules, ANY food importer needs an FSSAI Central License (plus DGFT IEC) regardless of turnover under ₹12 Lakhs. Filing Basic gets rejected at Customs. Shall I share the Central License checklist?"', isBest: true, feedback: 'Saves the client from customs detention and positions you as a true expert.' }
        ]
      },
      {
        stage: 'Document QA & Rejection',
        clientMessage: '"For my packaged water unit, I sent kitchen photos — skip the NABL water test report to save time."',
        options: [
          { label: '"FoSCoS Designated Officers reject manufacturing/water unit applications missing an NABL Water Potability Test Report + Blueprint Layout + Form IX. Let us complete the lab test first so your statutory fee is never lost."', isBest: true, feedback: 'Protects fee and speeds approval.' },
          { label: '"Okay uploading without lab report."', isBest: false, feedback: 'Guaranteed DO query & rejection.' }
        ]
      },
      {
        stage: 'Payment & Objection',
        clientMessage: '"Do I need PSARA before hiring my first 5 security guards?"',
        options: [
          { label: '"Yes! Operating a Private Security Agency without state Home Dept PSARA approval, Training Institute MOU, and Director Police Verification is illegal under PSARA Act 2005."', isBest: true, feedback: 'Accurate legal guidance.' },
          { label: '"No, hire guards first and get PSARA after 1 year."', isBest: false, feedback: 'Illegal operation risk.' }
        ]
      }
    ]
  },
  {
    day: 9,
    caseStudy: {
      title: 'Sequencing SPCB CTE -> Setup -> CTO & Reactivating a Deactivated DGFT IEC in 15 Minutes',
      clientProfile: 'Howrah / Angul 25-worker Spice Grinding & Export Factory with 62.5 kVA DG Set.',
      whatWentWrong:
        'Owner nearly installed machinery before obtaining SPCB Consent to Establish (CTE) & Factory Plan approval, and exporter’s 2-year-old IEC showed Deactivated at Customs after missing the April–June annual update.',
      bizforgexFix:
        'Mapped exact chronological roadmap (IDCO/Industrial zoning -> UDIN CA Investment Cert -> SPCB CTE + Factory Plan -> Setup -> CTO + Fire NOC) and reactivated DGFT IEC via Aadhaar e-Sign in 15 minutes + linked AD Code on ICEGATE.',
      moneyAndTimeSaved: 'Avoided environmental closure notice & cleared stranded export container same day.'
    },
    statutoryForms: [
      { formOrRule: 'SPCB OCMMS (CTE -> CTO)', purpose: 'Consent to Establish (Pre-setup) -> Operate', statutoryTimeline: 'CTE 15–30d; CTO 20–35d', latePenalty: 'Operating without CTE/CTO triggers closure & fine' },
      { formOrRule: 'Factories Act & Fire NOC', purpose: '>=10 workers w/ power (>=20 w/o power)', statutoryTimeline: 'Plan Approval BEFORE civil/machinery', latePenalty: 'Prosecution & insurance invalidation' },
      { formOrRule: 'DGFT IEC + Annual Confirm', purpose: '10-digit Export-Import Code (dgft.gov.in)', statutoryTimeline: '1–2 days; Update Apr 1–Jun 30 EVERY year', latePenalty: 'IEC auto-deactivated post June 30!' }
    ],
    rapidQuiz: [
      {
        question: 'Which SPCB consent MUST be obtained BEFORE civil construction or machinery installation?',
        options: ['CTO (Consent to Operate)', 'CTE (Consent to Establish)', 'Neither — apply after production starts'],
        correctIndex: 1,
        explanation: 'Consent to Establish (CTE) is strictly pre-construction/pre-installation; CTO follows before commercial production.'
      },
      {
        question: 'When must EVERY Import Export Code (IEC) holder confirm/update details online on DGFT?',
        options: ['Never, lifetime automatic', 'Between April 1 and June 30 every year', 'December 31'],
        correctIndex: 1,
        explanation: 'DGFT deactivates IECs not confirmed online during the April 1–June 30 annual window.'
      },
      {
        question: 'Under the Factories Act, 1948, at what worker count (with power) is a Factory License mandatory?',
        options: ['10 or more workers', '50 or more workers', '100 or more workers'],
        correctIndex: 0,
        explanation: 'Factories Act applies at >= 10 workers with power or >= 20 workers without power.'
      }
    ],
    roleplay: [
      {
        stage: 'Inbound Enquiry',
        clientMessage: '"My factory machines are already running in a residential plot with 20 workers — get me SPCB CTO tomorrow."',
        options: [
          { label: '"No issue, sending CTO link now."', isBest: false, feedback: 'SPCB rejects CTO on unconverted residential land without prior CTE.' },
          { label: '"Critical regulatory check Ji: SPCB requires Industrial/Converted land zoning and prior Consent to Establish (CTE) + Factory Plan before CTO. Let us first verify your CPCB category (White/Green/Orange/Red) and land status to map the compliant path."', isBest: true, feedback: 'Prevents wasted SPCB challan & regulatory trouble.' }
        ]
      },
      {
        stage: 'Document QA & Rejection',
        clientMessage: '"Here is my rough Excel budget for SPCB Odisha OCMMS fee slab and a bank cheque without my company name printed."',
        options: [
          { label: '"Two quick fixes before portal upload: (1) OCMMS requires a CA-signed Capital Investment Certificate with UDIN (not raw Excel); (2) DGFT IEC requires a Cancelled Cheque with your Entity Name printed (or Bank Certificate)."', isBest: true, feedback: 'Catches both portal rejection defects upfront.' },
          { label: '"Excel sheet works fine on OCMMS."', isBest: false, feedback: 'OCMMS rejects uncertified budgets.' }
        ]
      },
      {
        stage: 'Payment & Objection',
        clientMessage: '"My IEC was issued 2 years ago, why is my CHA saying it is blocked at port?"',
        options: [
          { label: '"DGFT mandates an annual online confirmation every April 1–June 30 even with zero changes. Good news: we can reactivate it today in 15 minutes via Aadhaar e-Sign / DSC!"', isBest: true, feedback: 'Instant solution that delights stranded exporters.' },
          { label: '"You have to apply for a brand new PAN and IEC."', isBest: false, feedback: 'False — existing IEC simply needs annual confirmation.' }
        ]
      }
    ]
  },
  {
    day: 10,
    caseStudy: {
      title: 'Saving a "Zero-Turnover" Pvt Ltd & LLP from ₹1,20,000+ Compounding ROC Fines',
      clientProfile: 'Dormant startup incorporated in 2025 with ₹0 revenue, 2 directors, no filings done.',
      whatWentWrong:
        'Founders assumed ₹0 sales meant zero MCA filings. Both DINs were deactivated after Sep 30 (₹10,000 fine) and AOC-4 + MGT-7A were ticking ₹200/day combined.',
      bizforgexFix:
        'Pulled MCA Master Data immediately, reactivated both DINs via DIR-3 KYC, coordinated Nil Balance Sheet audit with CA, filed AOC-4 & abridged MGT-7A (Small Company), and converted client to Annual Compliance Retainer.',
      moneyAndTimeSaved: 'Stopped ₹200/day ongoing fines & kept directors eligible to incorporate future ventures.'
    },
    statutoryForms: [
      { formOrRule: 'DIR-3 KYC (All DINs)', purpose: 'Annual Director KYC Verification', statutoryTimeline: '30th September EVERY year', latePenalty: 'DIN Deactivated + ₹5,000 flat per director' },
      { formOrRule: 'AOC-4 & MGT-7 / 7A', purpose: 'Company Financials & Annual Return', statutoryTimeline: 'AOC-4: 30d post-AGM (~Oct 29); MGT-7A: 60d (~Nov 28)', latePenalty: '₹100/day PER FORM uncapped!' },
      { formOrRule: 'LLP Form 11 & Form 8', purpose: 'LLP Annual Return & Solvency Statement', statutoryTimeline: 'Form 11: May 30 | Form 8: Oct 30', latePenalty: '₹100/day PER FORM uncapped (even if ₹0 turnover)' }
    ],
    rapidQuiz: [
      {
        question: 'Does a Private Limited Company or LLP with ₹0 revenue have to file Annual ROC Returns?',
        options: ['No, zero sales is exempt', 'Yes — 100% mandatory every year (Nil financials + annual return) or ₹100/day fine accrues', 'Only after 3 years'],
        correctIndex: 1,
        explanation: 'Zero turnover NEVER exempts active companies or LLPs from annual ROC filings.'
      },
      {
        question: 'What is the penalty if a Director misses the September 30 DIR-3 KYC deadline?',
        options: ['₹500', 'DIN Deactivated + ₹5,000 fixed penalty per director', 'Warning email only'],
        correctIndex: 1,
        explanation: 'Deactivated DIN blocks signing ANY MCA form until ₹5,000 fee + DIR-3 KYC is filed.'
      },
      {
        question: 'Which annual return form applies to OPCs and Small Companies (Paid-up <= ₹4 Cr & Turnover <= ₹40 Cr)?',
        options: ['MGT-7A (abridged)', 'Form 11', 'Form INC-20A'],
        correctIndex: 0,
        explanation: 'Small Companies and OPCs file abridged Form MGT-7A instead of full Form MGT-7.'
      }
    ],
    roleplay: [
      {
        stage: 'Inbound Enquiry',
        clientMessage: '"I registered my LLP last year but didn’t start business yet (₹0 revenue). I don’t need to file anything, right?"',
        options: [
          { label: '"Yes, zero turnover means relax!"', isBest: false, feedback: 'Catastrophic advice — LLP Form 11 & Form 8 carry ₹100/day uncapped penalty.' },
          { label: '"Urgent alert Ji: even ₹0 revenue LLPs MUST file Form 11 by May 30 & Form 8 by Oct 30, and Partners must file DIR-3 KYC by Sep 30 (otherwise ₹100/day uncapped + ₹5,000 fines apply!). Let us check your LLPIN Master Data right now."', isBest: true, feedback: 'High-value warning that prevents massive fines and converts annual retainer.' }
        ]
      },
      {
        stage: 'Document QA & Rejection',
        clientMessage: '"Use my rough Excel profit sheet for AOC-4; my CA put slightly different numbers in ITR-6."',
        options: [
          { label: '"MCA Form AOC-4 Balance Sheet & P&L figures MUST reconcile 100% with your audited Financials and Income Tax ITR-6! Our CA team will align both before upload so you never face scrutiny."', isBest: true, feedback: 'Essential statutory audit hygiene.' },
          { label: '"No issue, MCA and Income Tax don’t talk to each other."', isBest: false, feedback: 'False — MCA & Income Tax data exchange flags mismatches automatically.' }
        ]
      },
      {
        stage: 'Payment & Objection',
        clientMessage: '"We are shutting down this inactive company — why pay annual retainer?"',
        options: [
          { label: '"If you don’t plan to operate, do NOT simply abandon it (penalties keep accruing). Instead, clear pending overdue filings and file Form STK-2 Voluntary Strike-Off cleanly so Directors stay 100% penalty-free!"', isBest: true, feedback: 'Honest legal solution that opens STK-2 closure service.' },
          { label: '"Just ignore MCA emails, it closes automatically."', isBest: false, feedback: 'Leads to director disqualification under Section 164.' }
        ]
      }
    ]
  }
];
