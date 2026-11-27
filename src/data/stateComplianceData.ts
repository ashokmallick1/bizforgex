export interface StateComplianceData {
  code: string;
  name: string;
  capital: string;
  rocBench: string;
  electricalBoard: string;
  keyIndustrialHubs: string[];
  stampDutyNote: string;
  popularServices: string[];
}

export const ALL_INDIAN_STATES: StateComplianceData[] = [
  {
    code: 'OD',
    name: 'Odisha',
    capital: 'Bhubaneswar',
    rocBench: 'ROC Cuttack / NCLT Cuttack Bench',
    electricalBoard: 'Electrical Licensing Board, Odisha (ELBO Bhubaneswar)',
    keyIndustrialHubs: ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Jharsuguda', 'Angul', 'Paradip', 'Balasore'],
    stampDutyNote: 'Low state stamp duty under Odisha Stamp Rules; fast online SPICe+ clearance.',
    popularServices: [
      'Odisha Electrical Contractor License (ELBO)',
      'Private Limited Company Registration (ROC Cuttack)',
      'Odisha Single Window (GO-SWIFT) Approvals',
      'FSSAI State & Central Food License',
      'Pollution Control Board CTE/CTO Clearance',
      'MSME & Startup Odisha Recognition'
    ]
  },
  {
    code: 'MH',
    name: 'Maharashtra',
    capital: 'Mumbai',
    rocBench: 'ROC Mumbai & ROC Pune',
    electricalBoard: 'Electrical Licensing Board (IAB & CEI Maharashtra, Mumbai)',
    keyIndustrialHubs: ['Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Aurangabad'],
    stampDutyNote: 'Dynamic electronic stamp duty through Gras portal; high volume corporate registration.',
    popularServices: [
      'Maharashtra Electrical Contractor License (Class A & B)',
      'Company & LLP Registration (ROC Mumbai/Pune)',
      'Gumasta (Shop & Establishment) License',
      'Maharashtra Professional Tax (PTEC & PTRC)',
      'MIDC Industrial Clearances & MPCB Consent',
      'Trademark & Brand IP Registration'
    ]
  },
  {
    code: 'DL',
    name: 'Delhi NCR',
    capital: 'New Delhi',
    rocBench: 'ROC Delhi & Haryana',
    electricalBoard: 'Office of the Chief Electrical Inspector, GNCTD Delhi',
    keyIndustrialHubs: ['Connaught Place', 'Okhla', 'Nehru Place', 'Noida', 'Gurugram', 'Faridabad'],
    stampDutyNote: 'Minimal ₹10 stamp duty on e-MOA & e-AOA through MCA portal.',
    popularServices: [
      'Delhi Electrical Contractor License',
      'Pvt Ltd & Section 8 NGO Registration',
      'DPIIT Startup India Seed Fund Approval',
      'Delhi Shop & Establishment Certificate',
      'Import Export Code (DGFT New Delhi)',
      'GST Registration & Virtual Office Address'
    ]
  },
  {
    code: 'KA',
    name: 'Karnataka',
    capital: 'Bengaluru',
    rocBench: 'ROC Bengaluru',
    electricalBoard: 'Chief Electrical Inspectorate to Govt of Karnataka, Bengaluru',
    keyIndustrialHubs: ['Bengaluru', 'Mysuru', 'Hubballi-Dharwad', 'Mangaluru', 'Belagavi'],
    stampDutyNote: 'State electronic e-stamp integration with MCA SPICe+ for tech startups.',
    popularServices: [
      'Karnataka Electrical Contractor License (Class 1 & 2)',
      'Tech Startup Incorporation (Private Limited & OPC)',
      'Karnataka Professional Tax Registration',
      'KSPCB Pollution Control Green/Orange Consent',
      'FSSAI License for Cloud Kitchens & Restaurants',
      'Software Trademark & Patent Filing'
    ]
  },
  {
    code: 'TG',
    name: 'Telangana',
    capital: 'Hyderabad',
    rocBench: 'ROC Hyderabad',
    electricalBoard: 'Electrical Licensing Board, TSCEI, Hyderabad',
    keyIndustrialHubs: ['Hyderabad', 'HITEC City', 'Warangal', 'Nizamabad', 'Karimnagar'],
    stampDutyNote: 'Unified TS-iPASS single window system for seamless industry approvals.',
    popularServices: [
      'Telangana Electrical Contractor License (Grade A & B)',
      'Company Incorporation (ROC Hyderabad)',
      'TS-iPASS Industrial Approvals',
      'Shop & Establishment License (Labor Dept TS)',
      'GST Registration & Annual Return Filing',
      'Pharma & Biotech Trademark Protection'
    ]
  },
  {
    code: 'TN',
    name: 'Tamil Nadu',
    capital: 'Chennai',
    rocBench: 'ROC Chennai & ROC Coimbatore',
    electricalBoard: 'Electrical Licensing Board Tamil Nadu, Guindy, Chennai',
    keyIndustrialHubs: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirupur'],
    stampDutyNote: 'Fixed state duty with fast processing across manufacturing corridors.',
    popularServices: [
      'Tamil Nadu Electrical Contractor License (EA & ESA Grade)',
      'Manufacturing Company Registration',
      'TNPCB Pollution NOC (Consent to Establish/Operate)',
      'Export Import Code (IEC) for Textile/Auto exporters',
      'ISO 9001 & CE Certification for Export Units',
      'Trademark & Patent Protection'
    ]
  },
  {
    code: 'WB',
    name: 'West Bengal',
    capital: 'Kolkata',
    rocBench: 'ROC Kolkata / NCLT Kolkata Bench',
    electricalBoard: 'Electrical Licensing Board, Directorate of Electricity, Kolkata',
    keyIndustrialHubs: ['Kolkata', 'Howrah', 'Siliguri', 'Durgapur', 'Asansol', 'Haldia'],
    stampDutyNote: 'West Bengal Stamp Act provisions mapped to GRIPS payment gateway.',
    popularServices: [
      'West Bengal Electrical Contractor License',
      'Company & LLP Incorporation (ROC Kolkata)',
      'Kolkata Municipal Corporation (KMC) Trade License',
      'WBPCB Environmental Clearances',
      'FSSAI State & Central Food Registration',
      'Tea & Agro-Food Export IEC Licensing'
    ]
  },
  {
    code: 'GJ',
    name: 'Gujarat',
    capital: 'Gandhinagar',
    rocBench: 'ROC Ahmedabad',
    electricalBoard: 'Office of Chief Electrical Inspector, Gandhinagar, Gujarat',
    keyIndustrialHubs: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'GIFT City'],
    stampDutyNote: 'GIFT City special economic zone incentives and online e-stamping.',
    popularServices: [
      'Gujarat Electrical Contractor License',
      'Chemical & Manufacturing Company Incorporation',
      'GIDC Industrial Approvals & GPCB NOC',
      'FSSAI & BIS ISI Mark Certification for Factories',
      'Diamond & Textile Trademark Registration',
      'GIFT City Financial Entity Setup'
    ]
  },
  {
    code: 'UP',
    name: 'Uttar Pradesh',
    capital: 'Lucknow',
    rocBench: 'ROC Kanpur',
    electricalBoard: 'Directorate of Electrical Safety, Lucknow, Uttar Pradesh',
    keyIndustrialHubs: ['Noida', 'Greater Noida', 'Kanpur', 'Lucknow', 'Varanasi', 'Agra', 'Ghaziabad'],
    stampDutyNote: 'Integrated Nivesh Mitra portal single window for corporate and municipal licensing.',
    popularServices: [
      'UP Electrical Contractor License (Class A, B, C)',
      'Nivesh Mitra Single Window Clearances',
      'Company & Partnership Firm Registration (ROC Kanpur)',
      'UP Shop and Commercial Establishment License',
      'FSSAI Food License for Agro & Retail Units',
      'Trademark Registration & Brand Trademark Watch'
    ]
  },
  {
    code: 'AP',
    name: 'Andhra Pradesh',
    capital: 'Amaravati / Visakhapatnam',
    rocBench: 'ROC Vijayawada',
    electricalBoard: 'Chief Electrical Inspector to Govt, Andhra Pradesh',
    keyIndustrialHubs: ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati', 'Kakinada', 'Nellore'],
    stampDutyNote: 'AP Single Desk Portal for simplified industrial and business setup.',
    popularServices: [
      'AP Electrical Contractor License',
      'Port & Logistics Company Registration',
      'APPCB Consent for Industrial Establishments',
      'FSSAI & Marine Export IEC Licensing',
      'Udyam / MSME Certificate & Subsidies',
      'Trademark Registration & Copyright Protection'
    ]
  },
  {
    code: 'MP',
    name: 'Madhya Pradesh',
    capital: 'Bhopal',
    rocBench: 'ROC Gwalior',
    electricalBoard: 'Office of Chief Electrical Inspector, Jabalpur/Bhopal, MP',
    keyIndustrialHubs: ['Indore', 'Bhopal', 'Gwalior', 'Jabalpur', 'Ujjain'],
    stampDutyNote: 'Cyber Treasury MP integration for stamp duty and annual licensing.',
    popularServices: [
      'MP Electrical Contractor License (Class A to D)',
      'Company Incorporation (ROC Gwalior)',
      'MP Shop & Establishment Registration (Gumasta)',
      'MPPCB Consent to Establish/Operate',
      'FSSAI Registration & Food Safety Compliance',
      'Agro-processing Trademark & Trademark Filing'
    ]
  },
  {
    code: 'RJ',
    name: 'Rajasthan',
    capital: 'Jaipur',
    rocBench: 'ROC Jaipur',
    electricalBoard: 'Electrical Inspectorate Department, Jaipur, Rajasthan',
    keyIndustrialHubs: ['Jaipur', 'Jodhpur', 'Kota', 'Udaipur', 'Bhiwadi', 'Ajmer'],
    stampDutyNote: 'RajNivesh single window system with nominal e-stamp fees for startups.',
    popularServices: [
      'Rajasthan Electrical Contractor License',
      'Solar & Energy EPC Company Registration',
      'Rajasthan Tourism & Hotel Food Licensing (FSSAI)',
      'RIICO Land Allotment Compliance & RSPCB NOC',
      'Handicraft & Textile Export IEC Registration',
      'Trademark Registration & Brand Protection'
    ]
  },
  {
    code: 'BR',
    name: 'Bihar',
    capital: 'Patna',
    rocBench: 'ROC Patna',
    electricalBoard: 'Electrical Licensing Board, Department of Energy, Patna, Bihar',
    keyIndustrialHubs: ['Patna', 'Muzaffarpur', 'Gaya', 'Bhagalpur', 'Purnia'],
    stampDutyNote: 'Bihar single window clearance system with subsidized fee structure for MSMEs.',
    popularServices: [
      'Bihar Electrical Contractor License',
      'Company & LLP Incorporation (ROC Patna)',
      'Bihar Shop & Establishment License',
      'FSSAI License for Food Processing & Distribution',
      'Trade License & Municipal Corporation Registration',
      'MSME Udyam & Startup Bihar Incentives'
    ]
  },
  {
    code: 'JH',
    name: 'Jharkhand',
    capital: 'Ranchi',
    rocBench: 'ROC Ranchi (covered under ROC Patna/Ranchi Bench)',
    electricalBoard: 'Chief Electrical Inspector, Department of Energy, Ranchi',
    keyIndustrialHubs: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Hazaribagh'],
    stampDutyNote: 'Direct online verification for mineral, mining, and heavy industrial firms.',
    popularServices: [
      'Jharkhand Electrical Contractor License (HT & EHT Mines/Plant)',
      'Mining & Engineering Company Registration',
      'JSPCB Pollution NOC Clearance',
      'Shop & Establishment License (Jharkhand)',
      'FSSAI Registration & GST Compliance',
      'Trademark Filing for Manufacturing Goods'
    ]
  },
  {
    code: 'CH',
    name: 'Chhattisgarh',
    capital: 'Raipur',
    rocBench: 'ROC Bilaspur / Chhattisgarh',
    electricalBoard: 'Chief Electrical Inspectorate, Raipur, Chhattisgarh',
    keyIndustrialHubs: ['Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Raigarh'],
    stampDutyNote: 'Subsidized industrial tariff and fast single window processing.',
    popularServices: [
      'Chhattisgarh Electrical Contractor License',
      'Steel, Power & Mineral Company Registration',
      'CECB Environmental Consent (CTE/CTO)',
      'Trade License & Commercial Registration',
      'FSSAI State Food License',
      'GST & ROC Annual Filing Retainers'
    ]
  },
  {
    code: 'PB',
    name: 'Punjab',
    capital: 'Chandigarh',
    rocBench: 'ROC Chandigarh (covering Punjab & Himachal)',
    electricalBoard: 'Chief Electrical Inspector to Govt of Punjab, Patiala',
    keyIndustrialHubs: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Mohali', 'Bathinda'],
    stampDutyNote: 'Invest Punjab business-first single window clearance with digitized e-stamps.',
    popularServices: [
      'Punjab Electrical Contractor License',
      'IT & Agro-Tech Company Incorporation',
      'PPCB Environmental Consent Clearance',
      'Punjab Shop & Commercial Establishment Registration',
      'Export Import Code (IEC) for Cycle & Textile Exporters',
      'Trademark Registration & Brand Search'
    ]
  },
  {
    code: 'HR',
    name: 'Haryana',
    capital: 'Chandigarh',
    rocBench: 'ROC Delhi & Haryana',
    electricalBoard: 'Chief Electrical Inspector, Haryana, Panchkula',
    keyIndustrialHubs: ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Hisar', 'Sonipat'],
    stampDutyNote: 'Haryana Enterprise Promotion Centre (HEPC) instant e-clearance.',
    popularServices: [
      'Haryana Electrical Contractor License',
      'Tech Startups & Corporate Holding Company Registration',
      'HSPCB Green & Orange Category NOC',
      'Haryana Labour Department Shop License',
      'FSSAI License for Cloud Kitchens & QSRs',
      'Trademark & Patent Registration'
    ]
  },
  {
    code: 'KL',
    name: 'Kerala',
    capital: 'Thiruvananthapuram',
    rocBench: 'ROC Ernakulam (Kochi)',
    electricalBoard: 'Kerala State Electricity Licensing Board, Thiruvananthapuram',
    keyIndustrialHubs: ['Kochi', 'Thiruvananthapuram', 'Kozhikode', 'Thrissur', 'Kollam'],
    stampDutyNote: 'K-SWIFT single window online processing for fast statutory licenses.',
    popularServices: [
      'Kerala Electrical Contractor License (Class A, B, C)',
      'IT, Healthcare & Tourism Company Incorporation',
      'KSPCB Environmental Clearances',
      'FSSAI Registration & Kerala Spices Export IEC',
      'Shop & Commercial Establishment Registration',
      'Ayurveda & FMCG Trademark Registration'
    ]
  },
  {
    code: 'AS',
    name: 'Assam & North East',
    capital: 'Dispur / Guwahati',
    rocBench: 'ROC Shillong (covering all 7 North Eastern States)',
    electricalBoard: 'Chief Electrical Inspector-cum-Adviser, Guwahati, Assam',
    keyIndustrialHubs: ['Guwahati', 'Dibrugarh', 'Silchar', 'Jorhat', 'Tezpur'],
    stampDutyNote: 'Special North East Industrial Development Scheme (NEIDS) incentives.',
    popularServices: [
      'Assam Electrical Contractor License',
      'Company & LLP Incorporation (ROC Shillong)',
      'Tea & Agro-Commodity Export IEC Registration',
      'Assam Pollution Control Board NOC',
      'FSSAI State & Central Food License',
      'Udyam / MSME Certificate & Central Subsidies'
    ]
  }
];

export const PAN_INDIA_SERVICES_MATRIX = [
  {
    category: 'Corporate Incorporation & Entity Formation',
    description: '100% online legal incorporation under Ministry of Corporate Affairs (MCA V3) with pan-India ROC jurisdiction coverage.',
    services: [
      { name: 'Private Limited Company Registration', timeline: '7-10 Days', price: '₹1,499*', jurisdiction: 'All 28 States & 8 UTs (ROC Pan-India)' },
      { name: 'Limited Liability Partnership (LLP)', timeline: '7 Days', price: '₹2,499*', jurisdiction: 'All States (Form FiLLiP & Form 3)' },
      { name: 'One Person Company (OPC)', timeline: '5-7 Days', price: '₹1,499*', jurisdiction: 'All States (Solo Entrepreneur Shield)' },
      { name: 'Section 8 Non-Profit (NGO) Company', timeline: '15-20 Days', price: '₹7,999*', jurisdiction: 'MCA Central Government License' },
      { name: 'Public Limited Company Registration', timeline: '12-15 Days', price: '₹4,999*', jurisdiction: 'All States (Capital raising ready)' },
      { name: 'Partnership Firm Registration & ROF Deed', timeline: '3-5 Days', price: '₹1,299*', jurisdiction: 'State Registrar of Firms (ROF)' },
      { name: 'Sole Proprietorship Registration', timeline: '1-2 Days', price: '₹999*', jurisdiction: 'MSME + GST + Shop Act Bundle' },
      { name: 'Foreign Subsidiary & Indian Branch Office', timeline: '20-30 Days', price: '₹24,999*', jurisdiction: 'RBI & MCA FDI Inward Compliance' }
    ]
  },
  {
    category: 'Electrical Contractor Licensing & Energy Regulatory',
    description: 'Turnkey state electrical licensing board facilitation, technical staff mapping, and laboratory instrument calibration.',
    services: [
      { name: 'Odisha Electrical Contractor License (ELBO)', timeline: '20-30 Days', price: '₹8,499*', jurisdiction: 'ELBO Bhubaneswar (Class MV, HT, EHT)' },
      { name: 'Maharashtra Electrical Contractor License', timeline: '25-35 Days', price: '₹9,999*', jurisdiction: 'CEI Mumbai / Pune (Class A & B)' },
      { name: 'Karnataka Electrical Contractor License', timeline: '25-30 Days', price: '₹9,499*', jurisdiction: 'CEI Bengaluru (Class 1 & 2)' },
      { name: 'Delhi NCR Electrical Contractor License', timeline: '20-25 Days', price: '₹8,999*', jurisdiction: 'GNCTD Chief Electrical Inspector' },
      { name: 'Telangana Electrical Contractor License', timeline: '20-30 Days', price: '₹9,499*', jurisdiction: 'TSCEI Hyderabad (Grade A & B)' },
      { name: 'Tamil Nadu Electrical Contractor License', timeline: '25-35 Days', price: '₹9,999*', jurisdiction: 'TNELB Chennai (EA, ESA Grade)' },
      { name: 'West Bengal Electrical Contractor License', timeline: '25-35 Days', price: '₹9,499*', jurisdiction: 'ELB Kolkata (National & State)' },
      { name: 'Uttar Pradesh Electrical Contractor License', timeline: '25-35 Days', price: '₹8,999*', jurisdiction: 'Directorate of Electrical Safety, Lucknow' },
      { name: 'Electrical Supervisor (SCC) & Wireman Permit Filing', timeline: '15-20 Days', price: '₹3,499*', jurisdiction: 'All State Electrical Licensing Boards' },
      { name: 'Instrument Testing & Calibration Support (Megger/Earth Tester)', timeline: '7-10 Days', price: '₹4,999*', jurisdiction: 'STL Bhubaneswar & NABL Accredited Labs' }
    ]
  },
  {
    category: 'Government Licenses, Factory Approvals & Environmental NOC',
    description: 'Mandatory operational permissions and safety clearances required before commercial commencement.',
    services: [
      { name: 'FSSAI Food License (Basic, State & Central)', timeline: '1-10 Days', price: '₹999*', jurisdiction: 'FoSCoS Portal (Food Safety Authority of India)' },
      { name: 'PSARA License (Private Security Agencies)', timeline: '30-45 Days', price: '₹14,999*', jurisdiction: 'State Controlling Authorities (All States)' },
      { name: 'Pollution Control Board Consent (CTE & CTO)', timeline: '20-40 Days', price: '₹12,499*', jurisdiction: 'State Pollution Control Boards (SPCBs Pan-India)' },
      { name: 'Shop and Establishment Act Registration (Gumasta)', timeline: '2-5 Days', price: '₹1,199*', jurisdiction: 'State Labor Welfare Departments' },
      { name: 'Import Export Code (IEC) & ICEGATE Registration', timeline: '1-2 Days', price: '₹1,499*', jurisdiction: 'DGFT, Ministry of Commerce' },
      { name: 'Factory License & Industrial Inspectorate Clearance', timeline: '25-40 Days', price: '₹11,999*', jurisdiction: 'Directorate of Factories and Boilers' },
      { name: 'Fire Department NOC & Safety Clearance', timeline: '20-30 Days', price: '₹9,999*', jurisdiction: 'State Fire and Emergency Services' },
      { name: 'Trade License & Municipal Corporation Clearance', timeline: '3-7 Days', price: '₹1,499*', jurisdiction: 'City Municipal Corporations (Pan-India)' }
    ]
  },
  {
    category: 'Intellectual Property & Quality Certifications',
    description: 'Defend your trade brand, design patents, and establish international standard conformity.',
    services: [
      { name: 'Trademark Registration (™ in 24 Hours)', timeline: '1 Day Filing', price: '₹1,499*', jurisdiction: 'Controller General of Patents, Designs & Trademarks' },
      { name: 'Trademark Objection Reply & Hearing Representation', timeline: '3-7 Days', price: '₹2,499*', jurisdiction: 'IP India Registry (Sections 9 & 11 Objections)' },
      { name: 'Copyright Registration (Software, Art, Literary)', timeline: '15-30 Days', price: '₹3,999*', jurisdiction: 'Copyright Office India' },
      { name: 'Patent Filing & Prior Art Search (Provisional/Complete)', timeline: '10-20 Days', price: '₹14,999*', jurisdiction: 'Indian Patent Office' },
      { name: 'ISO Certification (9001, 14001, 27001, 45001)', timeline: '5-10 Days', price: '₹8,999*', jurisdiction: 'IAF & Non-IAF Accredited Certification Bodies' },
      { name: 'BIS ISI Mark & CRS Compulsory Registration', timeline: '20-45 Days', price: '₹12,999*', jurisdiction: 'Bureau of Indian Standards (BIS)' },
      { name: 'CE Certification for European & Global Exports', timeline: '10-15 Days', price: '₹9,999*', jurisdiction: 'European Conformity Notified Bodies' }
    ]
  },
  {
    category: 'Taxation, GST, ROC Compliance & Retainers',
    description: 'Continuous regulatory peace-of-mind with penalty protection and dedicated Chartered Accountant oversight.',
    services: [
      { name: 'GST Registration & State Code Allotment', timeline: '3-5 Days', price: '₹799*', jurisdiction: 'GSTN (All 28 States & UTs)' },
      { name: 'Monthly / Quarterly GST Return Filing (GSTR-1 & 3B)', timeline: 'Monthly Retainer', price: '₹999/mo', jurisdiction: 'GSTN Input Tax Reconciliation' },
      { name: 'Income Tax Return (ITR) Filing (Corporate & Individual)', timeline: '2-4 Days', price: '₹1,499*', jurisdiction: 'Income Tax Department (E-filing Portal)' },
      { name: 'Annual ROC Compliance Package (AOC-4, MGT-7, ADT-1)', timeline: 'Annual Retainer', price: '₹4,999/yr', jurisdiction: 'MCA Ministry of Corporate Affairs' },
      { name: 'Director KYC Filing (DIR-3 KYC Web & e-Form)', timeline: 'Same Day', price: '₹499*', jurisdiction: 'MCA Portal (Zero Deactivation Guarantee)' },
      { name: 'Commencement of Business Certificate (INC-20A)', timeline: '2-3 Days', price: '₹999*', jurisdiction: 'MCA Mandatory Filing within 180 Days' },
      { name: 'Virtual Office Address for GST & Company Incorporation', timeline: '24-48 Hours', price: '₹999/mo', jurisdiction: 'Prime Commercial Hubs in All Major Metros' }
    ]
  }
];
