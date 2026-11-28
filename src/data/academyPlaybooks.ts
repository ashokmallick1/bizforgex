export interface ClientScriptPlaybook {
  day: number;
  serviceTag: string;
  enquiryTrigger: string;
  discoveryQuestions: string[];
  firstResponseTemplate: string;
  documentRequestTemplate: string;
  docRejectionExample: {
    badUpload: string;
    politeFixReply: string;
  };
  paymentAskTemplate: string;
  paymentObjectionHandling: string;
  portalErrorFixes: {
    errorCode: string;
    cause: string;
    exactFix: string;
  }[];
  feeBreakdownSummary: string;
}

export const DAY_CLIENT_PLAYBOOKS: ClientScriptPlaybook[] = [
  {
    day: 1,
    serviceTag: 'MCA V3 & SPICe+ Part A Name Reservation',
    enquiryTrigger: '"Hi, I want to register a Pvt Ltd company. Can you book my brand name ABC Solar today?"',
    discoveryQuestions: [
      'What exact 3 preferred company names do you have (Prefix + Object + Private Limited)?',
      'What exact primary activity / revenue source will the company do (for 5-digit NIC 2008 mapping)?',
      'Do you or any group company already own a registered Trademark or domain in this name?',
      'Which state will the Registered Office be in (Odisha / West Bengal / Maharashtra / other ROC)?'
    ],
    firstResponseTemplate:
      'Namaste [Client Name]ji! Welcome to Bizforgex. Before we pay the ₹1,000 MCA RUN challan, we will run a complimentary Rule 8A + IP India Trademark conflict check within 30 minutes so your fee is never wasted. Please share: (1) Your top 3 preferred names, (2) Exact business activity, and (3) Whether you already hold an existing Trademark/GST under this brand.',
    documentRequestTemplate:
      'To lock your SPICe+ Part A Name Reservation today, please reply with:\n1. Proposed Name 1 & Name 2 (with meaning/coined origin if any)\n2. Exact main business object (2 lines)\n3. Clear Trademark Registration / Application PDF (only if name resembles your existing TM)\n4. Proposed State of Registered Office & Promoter email/mobile.',
    docRejectionExample: {
      badUpload: 'Client sends vague note "General trading, consulting, IT and construction"',
      politeFixReply:
        'Thank you for sharing! MCA CRC officers reject broad multi-sector descriptions in Part A. Please confirm your #1 primary revenue sector (for example, "Solar EPC Contracting") so we map the exact 5-digit NIC code and protect your ₹1,000 govt fee.'
    },
    paymentAskTemplate:
      'Your Name Clearance Check is GREEN (Zero Rule 8A conflicts found)! Here is the transparent Phase-1 payment split:\n• Govt Statutory Fee (MCA SPICe+ Part A): ₹1,000 (actual challan)\n• Bizforgex Booking Advance (adjusted in Incorporation package): ₹1,499 + GST\nOnce confirmed via the official UPI / Razorpay link below, we file today and send your SRN receipt.',
    paymentObjectionHandling:
      'Client: "What if CRC rejects the name?" -> Reply: "That is why we complete Trademark + Rule 8A screening upfront and utilize both Name slots wisely; if CRC asks for resubmission, we file Resubmission FREE within 15 days under the same SRN."',
    portalErrorFixes: [
      {
        errorCode: 'Rule 8A Phonetic / Visual Conflict',
        cause: 'Plural, space removal, ".com", or sound-alike active Company/Trademark in same Nice class.',
        exactFix: 'Add a distinct prefix word + object word or attach signed Trademark Owner Board NOC.'
      },
      {
        errorCode: 'emSigner Localhost Bridge Not Detected',
        cause: 'MCA V3 web socket blocked or outdated emBridge service stopped.',
        exactFix: 'Restart emSigner as Administrator, open https://127.0.0.1:8080/cert check in Edge/Chrome, clear token cache.'
      },
      {
        errorCode: 'Prohibited Word ("National / Bank / India")',
        cause: 'Rule 8B words require Central Govt / RBI prior NOC.',
        exactFix: 'Replace immediately with state/brand-coined term before paying challan.'
      }
    ],
    feeBreakdownSummary: 'MCA Part A Govt Fee: ₹1,000 (Valid 20 days once approved for new Company; ₹200 for LLP).'
  },
  {
    day: 2,
    serviceTag: 'Private Limited / OPC Full Incorporation (SPICe+ Part B)',
    enquiryTrigger: '"Our name is approved! How much total with DSC, stamp duty and PAN, and what docs are needed?"',
    discoveryQuestions: [
      'How many Directors & Shareholders (min 2 for Pvt Ltd, 1+1 nominee for OPC)? Do any already hold a DIN?',
      'Authorized Capital planned (Standard ₹1L vs ₹10L–₹15L)? Note: WB/Kerala/Punjab stamp duty climbs sharply above ₹1L.',
      'Is your Registered Office Rented, Owned by Director, or Consent/Family-owned?',
      'Do all directors have active PAN linked to Aadhaar Mobile for Video KYC DSC?'
    ],
    firstResponseTemplate:
      'Congratulations on name approval [Client Name]ji! Your approved name stays valid for strictly 20 days, so let us start Class 3 DSC & SPICe+ Part B immediately. We split Govt Stamp Duty (at actuals by State) and Professional Fees upfront with zero hidden charges.',
    documentRequestTemplate:
      'Please send clear color PDFs (never cropped phone photos) for each Director:\n1. PAN Card + Aadhaar Card (both sides)\n2. Passport / Driving License / Voter ID + Latest Bank Statement (<2 months old with bank seal or e-statement)\n3. Passport-size photo\n4. Registered Office: Electricity/Gas/Phone bill (<60 days old) + signed Landlord NOC + Rent Agreement (if rented).',
    docRejectionExample: {
      badUpload: 'Client sends 4-month-old Electricity Bill and unsigned NOC from tenant.',
      politeFixReply:
        'Quick KYC audit note before we upload to MCA: (1) The electricity bill is dated 4 months ago — CRC requires utility bills issued within 60 days; (2) The NOC must be signed by the exact property owner named on the bill along with the Rent Agreement. Please share these 2 files so we avoid a 15-day Resubmission.'
    },
    paymentAskTemplate:
      'All KYC documents passed our Pre-CRC Quality Audit! Here is the Phase-2 breakdown:\n• Class 3 DSC + MCA Fee + State Stamp Duty: At actual challan (approx ₹[State Challan])\n• Professional Incorporation Fee: Balance ₹[Fee]\nPlease settle the Tax Invoice link below so we generate DSCs, draft e-MOA (INC-33) / e-AOA (INC-34), and lock your incorporation within 48 hours.',
    paymentObjectionHandling:
      'Client: "Can I pay after I get Certificate of Incorporation?" -> Reply: "Govt Stamp Duty, Class 3 DSC token charges, and MCA filing fees are non-credit statutory payments deducted live at submission. We share your live MCA SRN receipt immediately upon payment."',
    portalErrorFixes: [
      {
        errorCode: 'INC-33 / INC-34 Linked Form Invalidated',
        cause: 'Edited SPICe+ Part B AFTER saving/generating INC-33/34.',
        exactFix: 'Unlink/discard INC-33 & INC-34, finalize Part B first, then regenerate and DSC-sign linked forms in sequence.'
      },
      {
        errorCode: 'PAN-Aadhaar Name / DOB Mismatch',
        cause: 'Initials expanded on Aadhaar vs abbreviated on PAN.',
        exactFix: 'Verify exact NSDL PAN database spelling via eportal.incometax.gov.in before entering SPICe+ Director tab.'
      },
      {
        errorCode: 'INC-20A 180-Day Lapse Penalty',
        cause: 'Forgot Commencement of Business filing after bank capital deposit.',
        exactFix: 'Collect paid-up share capital into Company Current Account from personal accounts -> attach bank statement & file INC-20A before Day 180 (saves ₹50,000 fine!).'
      }
    ],
    feeBreakdownSummary: 'MCA Zero govt fee up to ₹15L auth capital EXCEPT State Stamp Duty + DSC + PAN/TAN fee (~₹2,500–₹7,500 depending on state).'
  },
  {
    day: 3,
    serviceTag: 'LLP FiLLiP, Form 3 Agreement & Udyam MSME',
    enquiryTrigger: '"Should I do Pvt Ltd or LLP for 2 partners? What happens after LLP certificate comes?"',
    discoveryQuestions: [
      'Are you planning to raise equity VC funding or grant ESOPs? (Yes = Pvt Ltd; Bootstrapped / Consulting / Contracting = LLP).',
      'Are both Designated Partners Indian residents (at least 1 must stay in India >= 120 days)?',
      'What total Capital Contribution will partners introduce (drives LLP Agreement Stamp Duty)?',
      'Do you also need MSME Udyam right after incorporation for tender preference & 50% Trademark fee discount?'
    ],
    firstResponseTemplate:
      'Great question [Client Name]ji! For a 2-partner bootstrapped business without external equity investors, an LLP cuts annual audit & ROC compliance cost significantly. We handle RUN-LLP, DPIN, FiLLiP, stamped LLP Agreement, mandatory Form 3 (within 30 days!), PAN/TAN (NSDL Form 49A), and same-day MSME Udyam.',
    documentRequestTemplate:
      'For LLP & Udyam execution please send:\n1. Both Partners: PAN, Aadhaar, Photo, Email & Aadhaar-linked Mobile\n2. Residence Proof: Latest Bank Statement (<2 months)\n3. Capital split ratio (e.g. 50:50 on ₹1,00,000)\n4. Registered Office Electricity Bill (<60 days) + Owner NOC.',
    docRejectionExample: {
      badUpload: 'Partner dated LLP Agreement 2 days BEFORE Certificate of Incorporation.',
      politeFixReply:
        'Important legal compliance alert: An LLP Agreement cannot be executed before the LLP legally exists (Date of Incorporation). Let us re-print the Agreement on fresh stamp paper dated ON or AFTER your COI date so Form 3 clears MCA without penalty.'
    },
    paymentAskTemplate:
      'Payment Milestones for LLP End-to-End Pack:\n• Stage 1 (RUN-LLP + 2 DSC + FiLLiP): ₹[Advance] + Govt Challans\n• Stage 2 (Stamped LLP Agreement + Form 3 + NSDL PAN/TAN + Free Udyam): Balance upon COI issuance.\nWait — reminder: Form 3 MUST be filed within 30 days of COI to avoid ₹100/day uncapped penalty!',
    paymentObjectionHandling:
      'Client: "Why are you asking separately for NSDL PAN when Pvt Ltd includes it?" -> Reply: "Under MCA V3, SPICe+ includes PAN/TAN for Pvt Ltd, whereas LLP FiLLiP only issues LLPIN — Form 49A on Protean/NSDL must be applied right after COI so your Bank Account can open without delay."',
    portalErrorFixes: [
      {
        errorCode: 'Form 3 Late Penalty (₹100/day No Cap)',
        cause: 'Agreement not stamped/filed within 30 days of LLPIN date.',
        exactFix: 'Prioritize Stamp Paper procurement & Notary on Day 1 after COI; calculate duty per State Stamp Act.'
      },
      {
        errorCode: 'Udyam Existing PAN Conflict',
        cause: 'Proprietor already registered old Udyog Aadhaar or another Udyam on same PAN.',
        exactFix: 'Update/migrate existing Udyam record via "Update Udyam Details" using Aadhaar OTP.'
      }
    ],
    feeBreakdownSummary: 'RUN-LLP: ₹200 | FiLLiP: ₹500 (up to ₹1L contribution) | Form 3: ₹50 | Udyam MSME: ₹0 Govt Fee.'
  },
  {
    day: 4,
    serviceTag: 'Electrical Contractor License (Odisha ELBO & West Bengal Directorate)',
    enquiryTrigger: '"Need Electrical Contractor License in Odisha / West Bengal for DISCOM / PWD tender. Rate & days?"',
    discoveryQuestions: [
      'Which State Board & Voltage Grade? (Odisha ELBO MV/HT 33kV/EHT OR West Bengal Class II/Class I).',
      'Do you already employ an active SCC Supervisor (holding matching voltage grade) & licensed Wiremen?',
      'Are your Supervisor/Wireman permits currently linked to ANY other contractor license anywhere in the state?',
      'Do you own calibrated testing instruments (500V/5kV Megger, Earth Tester) with GST bills + valid STL/NABL certificates, plus Bank Solvency?'
    ],
    firstResponseTemplate:
      'Namaste [Client Name]ji! We specialize in Odisha ELBO (`eicelectricityodisha.nic.in`) and West Bengal Directorate (`edistrict.wb.gov.in`) Contractor Licenses. Standard timeline is 20–30 working days once Staffing, Calibration, and Solvency match 100%. Tell us: (1) MV or HT (33kV)? (2) Do you already have an unmapped SCC Supervisor & Wiremen?',
    documentRequestTemplate:
      'Electrical Contractor Dossier Checklist:\n1. Firm PAN, GST Certificate & Municipal Trade License (Nature of Trade MUST mention "Electrical Contractor")\n2. SCC Supervisor Permit + 50% Wireman Permits (renewed & currently unlinked)\n3. Notarized Exclusive Employment Undertakings + 10th Certificate\n4. GST Purchase Bills + STL/NABL Calibration Certificates (<1 yr old) for Megger (500V/5kV) & Earth Tester\n5. Scheduled Bank Solvency Certificate (current account in firm name).',
    docRejectionExample: {
      badUpload: 'Client submits HT 33kV application with 500V Megger & Trade License reading "Hardware Shop".',
      politeFixReply:
        'Glad we audited this before paying the govt challan! For HT (33kV) Electrical Contractor approval, the Inspectorate rejects: (a) 500V Meggers (HT strictly needs 2500V/5000V Insulation Tester + NABL/STL test report), and (b) non-electrical Trade Licenses. Please update your Trade License wording to include "Electrical Contractor" and arrange the 5kV Megger calibration.'
    },
    paymentAskTemplate:
      'Milestone Quote for [Odisha ELBO / WB Class I/II] Contractor License:\n• Statutory Govt Challan / WB GRIPS Head: Exact challan copy attached\n• Calibration / Notary Assistance (if needed): At actuals\n• Bizforgex Technical Preparation & Portal Filing Fee: 50% booking advance + 50% on Application Submission Receipt.\nConfirm via the invoice link so we assign your Senior Licensing Executive.',
    paymentObjectionHandling:
      'Client: "Can you rent/lend us a fake Supervisor just for portal upload?" -> Reply: "Strictly NEVER! Dual-mapped or unverified Supervisors trigger permanent blacklisting and rejection under CEA Safety Regulations. We only guide you on genuine full-time SCC staffing verification and defect-free documentation."',
    portalErrorFixes: [
      {
        errorCode: 'Supervisor / Wireman Dual Mapping Error',
        cause: 'SCC holder already tagged under another active contractor in board records.',
        exactFix: 'Verify Supervisor release/NOC certificate on board portal BEFORE locking new contractor application.'
      },
      {
        errorCode: 'WB GRIPS Head of Account Mismatch',
        cause: 'Wrong treasuries head selected while generating WB electrical fee challan.',
        exactFix: 'Select Directorate of Electricity -> Head 0043 Electrical Inspectorate Fees cleanly via e-District prompt.'
      }
    ],
    feeBreakdownSummary: 'Govt Fees vary by State & Class (MV/HT) + STL/NABL Lab calibration (~20-30 working days end-to-end).'
  },
  {
    day: 5,
    serviceTag: 'GST Registration (REG-01) & Notice Resolution (REG-03/04)',
    enquiryTrigger: '"Need urgent GSTIN for B2B billing / contractor tender / Amazon. Also received REG-03 query!"',
    discoveryQuestions: [
      'Entity type (Proprietorship / Partnership / LLP / Pvt Ltd) & Nature (Goods vs Services vs Works Contract)?',
      'Premises ownership type: Owned, Rented, or Consent (family/co-working)? Can owner Electricity Bill be provided?',
      'Are all promoters PAN-Aadhaar mobile linked for 3-minute Aadhaar Authentication?',
      'If responding to a REG-03 Notice: share Notice date immediately (7-working-day strict deadline!).'
    ],
    firstResponseTemplate:
      'Namaste [Client Name]ji! GST approval takes 3–7 working days when Premises Ownership & HSN/SAC match cleanly — 90% delays happen because of incomplete address proof. Share your entity type & premises status (Owned/Rented/Consent) so we initiate TRN today!',
    documentRequestTemplate:
      'GST REG-01 Clean Proof Bundle:\n1. PAN, Aadhaar & Photo of Proprietor / all Partners / Directors\n2. Entity proof (COI / LLPIN / Deed + Board Resolution)\n3. Principal Place of Business: Latest Electricity Bill / Municipal Tax Receipt + Rent Agreement / Signed Landlord Consent Letter (BOTH Consent Letter AND Owner Bill are mandatory!)\n4. Cancelled Cheque / Bank Passbook front page (ready for Rule 10A within 45 days).',
    docRejectionExample: {
      badUpload: 'Client uploads ONLY a Consent Letter signed by brother without brother\'s Electricity Bill.',
      politeFixReply:
        'GST officers issue REG-03 rejection on Consent Letters submitted alone! Please attach your brother\'s latest Electricity Bill or Property Tax Receipt matching the exact address in the Consent Letter so your ARN passes cleanly on first review.'
    },
    paymentAskTemplate:
      'GST Registration Fee: ₹0 Govt Fee! Our full professional service fee (TRN -> Aadhaar Link -> ARN -> GSTIN REG-06 -> Rule 10A Bank Update) is 100% transparent upfront. Pay via the link below to generate your TRN immediately.',
    paymentObjectionHandling:
      'Client: "Officer called for biometric / REG-03 even after uploading docs!" -> Reply: "Under GSTN risk scoring, random physical/biometric checks happen in high-risk zones. We draft your formal REG-04 legal reply within 24 hours (well inside the 7-day window) with geo-tagged office signage & utility proof so approval comes cleanly."',
    portalErrorFixes: [
      {
        errorCode: 'REG-03 Show Cause Notice (7 Working Days)',
        cause: 'Missing underlying landlord proof, address mismatch, or unreadable bill.',
        exactFix: 'Compile Complete Chain PDF (Tax Receipt + EB Bill + Agreement + Signage Photo) & file REG-04 within 48h.'
      },
      {
        errorCode: 'Rule 10A Suspension Risk (45 Days)',
        cause: 'Bank Account not added after GSTIN allotment.',
        exactFix: 'Open Current Account -> file Non-Core Amendment adding Account No & Cancelled Cheque within 45 days.'
      }
    ],
    feeBreakdownSummary: 'Govt Fee: ₹0 | Approval: 3–7 Working Days | Monthly Nil Returns still mandatory (GSTR-1 11th, GSTR-3B 20th).'
  },
  {
    day: 6,
    serviceTag: 'Trademark TM-A, MSME Rebate & Section 9/11 Replies',
    enquiryTrigger: '"Want to protect my brand name & logo. Can I put ™ right away and save govt fees?"',
    discoveryQuestions: [
      'Exact Brand Name (Wordmark) and/or Logo Artwork (high-res JPEG/PNG)?',
      'What exact Goods/Services do you sell (to map Nice Classes 1–45 accurately)?',
      'Is your applicant an Individual / MSME Udyam / DPIIT Startup (₹4,500 govt fee) OR Pvt Ltd/LLP without Udyam (₹9,000)?',
      'Are you already using this brand with old invoices ("Prior Use") or launching fresh ("Proposed to be Used")?'
    ],
    firstResponseTemplate:
      'Namaste [Client Name]ji! Right after we file Form TM-A online, you can legally start using the ™ symbol on packaging and websites within 24 hours. Before filing, let us run a Phonetic + Vienna Logo clearance search on IP India and check your Udyam eligibility to cut the Govt fee by 50% (₹4,500 instead of ₹9,000)!',
    documentRequestTemplate:
      'For same-day TM-A filing please provide:\n1. Exact Brand Text + High-resolution Logo PNG/JPG\n2. Applicant PAN, Aadhaar & Entity COI / Udyam Certificate (for ₹4,500 rebate!)\n3. Signed Form TM-48 Power of Attorney (we send PDF to print & sign)\n4. If Prior Use: oldest dated GST invoice / domain / ad screenshot + notarized User Affidavit.',
    docRejectionExample: {
      badUpload: 'Pvt Ltd client asks us to select Small Enterprise ₹4,500 fee WITHOUT having Udyam.',
      politeFixReply:
        'If we tick Small Enterprise without uploading an active Udyam certificate, the Registry immediately puts a Formalities Check Fail objection! Good news: we can generate your Udyam MSME Certificate today first, then file TM-A legally saving you ₹4,500 per class.'
    },
    paymentAskTemplate:
      'Trademark Phase-1 Payment Split (Per Class):\n• Statutory Govt Fee on IP India: ₹4,500 (MSME/Individual) OR ₹9,000 (Non-MSME Company)\n• Bizforgex Clearance Search + TM-A Filing Fee: ₹[Fee]\nPayment completes instant TM-48 generation and same-day TM-A Receipt!',
    paymentObjectionHandling:
      'Client: "Can I use ® immediately instead of ™?" -> Reply: "Using ® before final Trademark Registration Certificate issuance is an offence under Section 107! Use ™ legally from Day 1 of TM-A receipt until registration completes."',
    portalErrorFixes: [
      {
        errorCode: 'Section 9(1) Descriptive Objection',
        cause: 'Generic/laudatory terms describing product quality directly.',
        exactFix: 'File legal reply within 30 days arguing coined combination & secondary consumer recognition.'
      },
      {
        errorCode: 'Section 11(1) Earlier Similar Mark Cited',
        cause: 'Phonetic match cited from Trademark Journal.',
        exactFix: 'Invoke Anti-Dissection Rule (mark compared as whole), specify narrower goods/channels, submit reply inside 30 days.'
      }
    ],
    feeBreakdownSummary: 'Govt Fee: ₹4,500/class (Individual/Udyam/Startup) or ₹9,000/class (Regular Company/LLP).'
  },
  {
    day: 7,
    serviceTag: 'ISO (9001/14001/45001/27001), BIS (CRS/ISI) & CE Marking',
    enquiryTrigger: '"Need ISO for Govt/GeM/OPTCL tender OR need BIS / CE for my factory products."',
    discoveryQuestions: [
      'Is ISO required for Govt/PSU Tenders (IAF-accredited MANDATORY) or general company branding (Non-IAF)?',
      'Which exact Scope Activity & Premises Address should print on the certificate (must match GST/Work Orders)?',
      'Do you need single Quality (9001) or Integrated IMS Tender Bundle (9001 + 14001 + 45001) or IT Security (27001)?',
      'For BIS / CE: Share exact product category & HS code to verify BIS QCO mandatory list vs EU directives.'
    ],
    firstResponseTemplate:
      'Namaste [Client Name]ji! Very important check before pricing ISO: Government portals like GeM, OPTCL, PWD, and Railways strictly disqualify Non-IAF certificates during technical bid opening. We deliver genuine IAF-accredited certificates (NABCB/EGAC/UKAS verifiable live on iafcertsearch.org) within 5–7 days!',
    documentRequestTemplate:
      'ISO Certification Quick Pack:\n1. GST Certificate / COI + Udyam Certificate (for exact Legal Name & Address)\n2. 2–3 Sample Sales Invoices OR Purchase/Work Orders matching requested Scope\n3. Company Letterhead PDF\n4. For BIS/CE: Product Brochure, Technical Specs, Circuit Diagram & Factory Unit Details.',
    docRejectionExample: {
      badUpload: 'Contractor sends work order showing "Civil Supply" while requesting ISO Scope "EHT 132kV Substation Installation".',
      politeFixReply:
        'During Stage 2 audit verification, the registrar matches requested Scope against real objective evidence (GST activity or work order). Please send at least 1 electrical installation/contract bill or amendment so your ISO Scope clears verification cleanly.'
    },
    paymentAskTemplate:
      'ISO Certification Commercials ([IAF / IMS Bundle]):\n• Includes Stage 1 Quality Manual / HIRA Prep + Stage 2 Audit + QR Verifiable Certificate on iafcertsearch.org.\n50% booking advance starts Stage 1 SOP drafting today; balance upon Draft Certificate verification prior to final upload.',
    paymentObjectionHandling:
      'Client: "Why is another agent quoting ₹1,500 for ISO?" -> Reply: "Cheap ₹1,500 certificates are unaccredited Non-IAF PDFs that fail iafcertsearch.org verification and trigger tender rejection or blacklisting. We issue authentic IAF-accredited certificates with full Stage 1/2 compliance records."',
    portalErrorFixes: [
      {
        errorCode: 'Certificate Missing from iafcertsearch.org',
        cause: 'Unaccredited registrar or wrong QR registry database.',
        exactFix: 'Always audit accreditation body signatory status (NABCB / IAS / EGAC / UKAS) BEFORE booking.'
      },
      {
        errorCode: 'BIS CRS vs ISI Confusion',
        cause: 'Applying ISI factory route for electronics OR skipping BIS lab test for QCO items.',
        exactFix: 'Check Manakonline QCO list: Electronics -> CRS Lab Test; Steel/Cement/Cables -> ISI Factory Audit.'
      }
    ],
    feeBreakdownSummary: 'IAF ISO (5-7d) vs IMS Trio (5-10d) vs BIS CRS/ISI (15-45d including NABL lab testing).'
  },
  {
    day: 8,
    serviceTag: 'FSSAI FoSCoS (Basic/State/Central), PSARA & Shop Act',
    enquiryTrigger: '"Opening cloud kitchen / water plant / food import / security agency — what license do I need?"',
    discoveryQuestions: [
      'Annual Food Turnover estimate (<₹12L Basic | ₹12L–₹20Cr State | >₹20Cr Central) & Exact Kind of Business (Manufacturing / Restaurant / Trader / Importer / E-commerce)?',
      'Do you import/export food or sell pan-India online via central warehouse? (Forces CENTRAL License regardless of turnover!)',
      'For PSARA Security Agency: Which state operations & do directors have clean police verification + Training Institute MOU?',
      'Do you have Shop & Establishment / Municipal Trade License ready?'
    ],
    firstResponseTemplate:
      'Namaste [Client Name]ji! FSSAI rejects wrong tier applications without refunding govt fees — for example, Food Importers or E-commerce FBOs need a Central License even on Day 1. Tell us your business model & turnover and we will lock the exact compliant license within 24 hours!',
    documentRequestTemplate:
      'FoSCoS FSSAI Checklist:\n1. Proprietor / Directors PAN, Aadhaar & Photo\n2. Rent Agreement + Latest Owner Electricity Bill / NOC\n3. Signed Form IX Nomination + FSMS Plan (State/Central)\n4. If Manufacturing / Water / Dairy: NABL Water Potability Test Report + Premise Blueprint + Machinery List.',
    docRejectionExample: {
      badUpload: 'Client runs an import/export spice startup at ₹8L turnover and asks for ₹100 Basic Registration.',
      politeFixReply:
        'Under FSSAI rules, ANY food Importer, Exporter, or Inter-state E-commerce warehouse MUST obtain an FSSAI Central License (plus DGFT IEC) regardless of turnover below ₹12 Lakhs. Applying Basic Registration gets blocked at Customs ICEGATE.'
    },
    paymentAskTemplate:
      'FSSAI / PSARA Transparency Split:\n• Statutory FoSCoS Govt Fee (₹100/yr Basic | ₹2,000–₹5,000/yr State | ₹7,500/yr Central): Paid directly on portal\n• Professional Drafting (Form IX, FSMS, Layout Audit, Filing): ₹[Fee].\nConfirm advance so we generate your FoSCoS Reference Number today.',
    paymentObjectionHandling:
      'Client: "Why did DO query come back?" -> Reply: "Designated Officers often ask for kitchen hygiene photos or revised machinery list; we respond to DO queries within 24h (well inside the 30-day rejection clock) at zero extra coordination cost."',
    portalErrorFixes: [
      {
        errorCode: 'Auto-Rejection After 30-Day DO Query',
        cause: 'Unanswered Designated Officer clarification on FoSCoS.',
        exactFix: 'Check FoSCoS dashboard every 48 hours and upload signed clarifications + Form IX.'
      },
      {
        errorCode: 'Annual Form D-1 Penalty (₹100/day)',
        cause: 'Food Manufacturers/Importers missing May 31 annual return.',
        exactFix: 'Educate client during handover and enroll into annual Food Compliance retainer.'
      }
    ],
    feeBreakdownSummary: 'Govt Fees: Basic ₹100/yr | State ₹2,000-₹5,000/yr | Central ₹7,500/yr + DGFT IEC (for import).'
  },
  {
    day: 9,
    serviceTag: 'SPCB Pollution CTE/CTO, Factory License, Fire NOC & DGFT IEC',
    enquiryTrigger: '"Setting up a factory / stone crusher / hospital OR starting export-import — what NOCs apply?"',
    discoveryQuestions: [
      'Exact industrial product / machinery list, worker headcount, and DG set kVA capacity?',
      'Is land already converted to Industrial / Non-Agricultural or inside an IDCO / GIDC / WBIDC industrial estate?',
      'Have you started civil construction or machinery installation yet? (CTE MUST come BEFORE setup!)',
      'For Export/Import (IEC): Ready Firm PAN + Cancelled Cheque showing printed Entity Name + Bank AD Code need?'
    ],
    firstResponseTemplate:
      'Namaste [Client Name]ji! For industrial setups, sequence saves lakhs in penalties: NEVER install machinery or begin construction before SPCB Consent to Establish (CTE) and Factory Plan Approval. For Exporters, we issue DGFT IEC in 24–48 hours and handle ICEGATE AD Code mapping too!',
    documentRequestTemplate:
      'SPCB CTE/CTO & IEC Checklist:\n1. Company/Firm PAN, COI, Partner/Director KYC & GST\n2. Industrial Land Lease / Ownership Deed + Site Map + Process Flow Diagram\n3. CA Certificate of Capital Investment (Land + Building + Machinery)\n4. For DGFT IEC: Entity PAN, Cancelled Cheque (with printed firm name) & Aadhaar/DSC e-Sign.',
    docRejectionExample: {
      badUpload: 'Client submits raw Excel budget sheet instead of CA-certified Capital Investment statement for Odisha/WB SPCB.',
      politeFixReply:
        'SPCB OCMMS portals strictly calculate Pollution Fee slabs from a signed CA Capital Investment Certificate on CA letterhead with UDIN. We can coordinate the UDIN CA Certificate cleanly so your CTE submission is not returned.'
    },
    paymentAskTemplate:
      'Industrial & Export Clearances:\n• DGFT IEC Govt Fee: ₹500 + Professional Fee -> Issued 24–48 hrs\n• SPCB CTE/CTO: Govt OCMMS Fee based on Capital Investment Slab + Technical Project Report & Portal Coordination.\nConfirm via link to start CPCB categorization & CA Investment verification.',
    paymentObjectionHandling:
      'Client: "My IEC was issued 2 years ago, why does customs show inactive?" -> Reply: "DGFT mandates annual online confirmation every year between April 1 and June 30 even with zero changes. We reactivate your IEC in 15 minutes via DSC/Aadhaar OTP!"',
    portalErrorFixes: [
      {
        errorCode: 'IEC Deactivated Post June 30',
        cause: 'Missed mandatory April–June annual DGFT confirmation.',
        exactFix: 'Log into dgft.gov.in -> My IEC -> Update/Confirm Details with DSC/Aadhaar e-Sign (₹0 fee!).'
      },
      {
        errorCode: 'Illegal Pre-CTE Construction Rejection',
        cause: 'Applied directly for CTO without prior CTE.',
        exactFix: 'Verify land zoning first; apply CTE + Factory Building Plan before commissioning production.'
      }
    ],
    feeBreakdownSummary: 'DGFT IEC Govt Fee: ₹500 | SPCB OCMMS Consent Fee: Slabs per Capital Investment & Red/Orange/Green.'
  },
  {
    day: 10,
    serviceTag: 'Annual ROC Filings, Penalty Prevention & Retainer Closing',
    enquiryTrigger: '"My company was registered last year with zero revenue — do I need any ROC filings or DIR-3 KYC?"',
    discoveryQuestions: [
      'Entity type (Pvt Ltd / OPC / LLP) and exact Date of Incorporation?',
      'Did all Directors complete DIR-3 KYC before 30th September this year?',
      'Have Statutory Auditor appointment (ADT-1), INC-20A (within 180d), and DPT-3 been verified?',
      'Is your LLP / Company zero-turnover? (Still 100% mandatory to file Nil AOC-4 / MGT-7A / LLP Form 11 & 8!)'
    ],
    firstResponseTemplate:
      'Namaste [Client Name]ji! Critical alert: Zero revenue NEVER exempts a Private Limited Company or LLP from Annual ROC filings. Even dormant LLPs attract an uncapped ₹100/day penalty on Form 11 (May 30) and Form 8 (Oct 30), and missed DIR-3 KYC (Sep 30) triggers a ₹5,000 fine per Director! Let us run a complimentary Master Data audit right now.',
    documentRequestTemplate:
      'Annual Compliance Audit Kit:\n1. Company CIN / LLPIN (we pull Master Data from MCA V3)\n2. Previous Year Signed Financials & ITR Acknowledgment\n3. Bank Statements (Apr 1 – Mar 31) + Loans/Director Advance details (for DPT-3)\n4. Active Class 3 DSC of Managing Director / Designated Partner.',
    docRejectionExample: {
      badUpload: 'Client tries to use unaudited rough Excel sheet for AOC-4 while ITR was filed with slightly different numbers.',
      politeFixReply:
        'Your Balance Sheet & Profit-Loss figures in MCA Form AOC-4 MUST reconcile 100% with Income Tax ITR-6 and Auditor Report! Our CA team will align both statements before uploading so you never receive a scrutiny notice.'
    },
    paymentAskTemplate:
      'Annual Compliance Retainer Proposal:\n• Covers: DIR-3 KYC (all directors), DPT-3, AGM Documentation, Auditor Coordination, AOC-4 & MGT-7A (or LLP Form 11 + Form 8).\n• Lock Annual Retainer before deadlines to save ₹100/day & ₹5,000 statutory penalties!',
    paymentObjectionHandling:
      'Client: "Why are penalties so high on an inactive company?" -> Reply: "Under the Companies Act & LLP Act, MCA automated filing fees do not waive late charges for zero turnover. Either stay compliant via our low-cost Annual Retainer or file STK-2 Strike-Off cleanly if shutting down."',
    portalErrorFixes: [
      {
        errorCode: 'DIN Status: Deactivated due to non-filing of DIR-3 KYC',
        cause: 'Missed Sep 30 DIR-3 KYC deadline.',
        exactFix: 'Pay ₹5,000 MCA penalty per Director + file overdue DIR-3 KYC immediately to unlock DIN for AOC-4 signing.'
      },
      {
        errorCode: 'Wrong Form (MGT-7 vs MGT-7A)',
        cause: 'Filed full MGT-7 for OPC / Small Company instead of abridged MGT-7A.',
        exactFix: 'Verify Small Company eligibility (Paid-up <= ₹4 Cr & Turnover <= ₹40 Cr) and select MGT-7A.'
      }
    ],
    feeBreakdownSummary: 'Late Penalties: DIR-3 KYC ₹5,000 flat | AOC-4 / MGT-7A / LLP Form 11 & 8: ₹100/day uncapped.'
  }
];
