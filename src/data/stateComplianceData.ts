export interface ElectricalLicenseClass {
  id: 'MV' | 'HT' | 'EHT';
  title: string;
  voltage: string;
  govtFee: string;
  consultingFee: string;
  staffReq: string;
  instruments: string;
  idealFor: string;
}

export interface StateElectricalProfile {
  authorityShort: string;
  portal: string;
  validity: string;
  utilities: string;
  labNote: string;
  classes: ElectricalLicenseClass[];
}

export interface StateComplianceData {
  code: string;
  slug: string;
  name: string;
  type: 'State' | 'Union Territory';
  capital: string;
  rocBench: string;
  electricalBoard: string;
  keyIndustrialHubs: string[];
  stampDutyNote: string;
  /** Additional state stamp duty in INR for standard ₹1L authorized capital Pvt Ltd incorporation */
  stampDutyPvtBase: number;
  popularServices: string[];
  electricalProfile?: StateElectricalProfile;
}

export const ALL_INDIAN_STATES: StateComplianceData[] = [
  {
    code: 'OD',
    slug: 'odisha',
    name: 'Odisha',
    type: 'State',
    capital: 'Bhubaneswar',
    rocBench: 'ROC Cuttack / NCLT Cuttack Bench',
    electricalBoard: 'Electrical Licensing Board, Odisha (ELBO Bhubaneswar)',
    keyIndustrialHubs: ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Jharsuguda', 'Angul', 'Paradip', 'Balasore'],
    stampDutyNote: 'Competitive state stamp duty under Odisha Stamp Rules; fast online SPICe+ clearance.',
    stampDutyPvtBase: 1600,
    popularServices: [
      'Odisha Electrical Contractor License (ELBO)',
      'Private Limited Company Registration (ROC Cuttack)',
      'Odisha Single Window (GO-SWIFT) Approvals',
      'FSSAI State & Central Food License',
      'OSPCB Pollution Control CTE/CTO Clearance',
      'MSME & Startup Odisha Recognition'
    ],
    electricalProfile: {
      authorityShort: 'ELBO Bhubaneswar (Department of Energy, Govt. of Odisha)',
      portal: 'eicelectricityodisha.nic.in / edistrict.odisha.gov.in',
      validity: '3 Years Validity',
      utilities: 'TPCODL, TPNODL, TPSODL, TPWODL, OPTCL & Govt. PWD Contracts',
      labNote: 'State Testing Laboratory (STL), Bhubaneswar or NABL-accredited lab calibration certificates for Megger & Earth Tester.',
      classes: [
        {
          id: 'MV',
          title: 'Medium Voltage (MV) Contractor License',
          voltage: 'Up to 650 Volts',
          govtFee: '₹2,500 - ₹5,000 / 3 yrs',
          consultingFee: '₹8,499*',
          staffReq: 'At least 1 SCC Holder (Medium Voltage) + 2 Certified Wiremen (with ELBO permits)',
          instruments: 'Earth Tester, 500V/1000V Megger (Insulation Tester), Multimeter, Discharge Rods, Rubber Gloves (ISS 4770)',
          idealFor: 'Residential complexes, commercial buildings, retail electrification, street lighting, small industrial wiring'
        },
        {
          id: 'HT',
          title: 'High Tension (HT) Contractor License',
          voltage: 'Up to 33,000 Volts (33 kV)',
          govtFee: '₹6,000 - ₹10,000 / 3 yrs',
          consultingFee: '₹14,999*',
          staffReq: 'At least 1 High Voltage SCC Holder + 1 MV Supervisor + 3-4 Certified Wiremen/Linemen',
          instruments: '5kV Megger, Earth Tester, Phase Sequence Indicator, Tong Tester, HV testing gear with STL Bhubaneswar Certificate',
          idealFor: 'Distribution substations, industrial plants, solar PV plants, transmission lines, government CPWD/PWD tenders'
        },
        {
          id: 'EHT',
          title: 'Extra High Tension (EHT) License',
          voltage: 'Above 33 kV (132 kV / 220 kV+)',
          govtFee: '₹15,000+ / 3 yrs',
          consultingFee: '₹24,999*',
          staffReq: 'EHT Supervisor with Degree/Diploma in Electrical Engineering + Team of licensed linemen/cable jointers',
          instruments: 'Comprehensive high-voltage diagnostic lab instruments with active calibration from recognized test laboratories',
          idealFor: 'Heavy grid substations (OPTCL / GRIDCO), power plants, large manufacturing units, cross-state transmission'
        }
      ]
    }
  },
  {
    code: 'WB',
    slug: 'west-bengal',
    name: 'West Bengal',
    type: 'State',
    capital: 'Kolkata',
    rocBench: 'ROC Kolkata / NCLT Kolkata Bench',
    electricalBoard: 'West Bengal Licensing Board (Directorate of Electricity, Kolkata)',
    keyIndustrialHubs: ['Kolkata', 'Howrah', 'Siliguri', 'Durgapur', 'Asansol', 'Haldia', 'Kharagpur'],
    stampDutyNote: 'West Bengal Stamp Act e-payment via GRIPS portal with ROC Kolkata electronic incorporation.',
    stampDutyPvtBase: 1900,
    popularServices: [
      'West Bengal Electrical Contractor License (Class I & II)',
      'Company & LLP Incorporation (ROC Kolkata)',
      'Kolkata Municipal Corporation (KMC) Trade License',
      'WBPCB Environmental Clearances (CTE/CTO)',
      'FSSAI State & Central Food Registration',
      'Tea & Agro-Food Export IEC Licensing'
    ],
    electricalProfile: {
      authorityShort: 'West Bengal Licensing Board (Directorate of Electricity, Dept. of Power)',
      portal: 'edistrict.wb.gov.in / doe.wbpower.gov.in (GRIPS e-Challan)',
      validity: 'Up to 5 Years Validity',
      utilities: 'WBSEDCL, CESC Kolkata, WBSETCL, DPL & West Bengal PWD Tenders',
      labNote: 'Directorate of Electricity Laboratory or NABL-accredited calibration reports for Insulation & Earth Testers + Bank Solvency Certificate.',
      classes: [
        {
          id: 'MV',
          title: 'Class II (Low & Medium Voltage) Contractor License',
          voltage: 'Up to 415V / 650 Volts',
          govtFee: 'GRIPS Statutory Challan (Class II)',
          consultingFee: '₹9,499*',
          staffReq: '1 WB-endorsed Electrical Supervisor Competency Certificate + Licensed Wiremen mapped online',
          instruments: '500V/1000V Megger, Earth Tester (0-10 Ohms), Multimeter, NABL/Directorate calibration & purchase tax invoices',
          idealFor: 'Commercial offices, housing societies, retail fit-outs, CESC/WBSEDCL LT contractor empanelment'
        },
        {
          id: 'HT',
          title: 'Class I (High Voltage / HT) Contractor License',
          voltage: 'Up to 33 kV (HT Installations)',
          govtFee: 'GRIPS Statutory Challan (Class I)',
          consultingFee: '₹15,999*',
          staffReq: 'HT-endorsed Supervisor Competency Certificate + Wiremen + Trade License explicitly stating Electrical Contractor',
          instruments: '2500V/5000V Megger, Earth Resistance Tester, Clamp Meter, HV Safety Gear with NABL calibration reports',
          idealFor: 'Industrial substations, factories in Haldia/Durgapur/Howrah, HT transformer erection, WBSEDCL tenders'
        },
        {
          id: 'EHT',
          title: 'Class I (Extra High Voltage / EHT) License',
          voltage: 'Above 33 kV (132 kV / 220 kV+)',
          govtFee: 'GRIPS Statutory Challan (EHT Endorsement)',
          consultingFee: '₹24,999*',
          staffReq: 'EHT Competent Electrical Engineers & Supervisors endorsed by West Bengal Licensing Board',
          instruments: 'Full EHT diagnostic suite, relay & transformer oil testing access, active NABL calibration certificates',
          idealFor: 'WBSETCL transmission grids, DVC industrial feeders, metro & railway electrification projects'
        }
      ]
    }
  },
  {
    code: 'MH',
    slug: 'maharashtra',
    name: 'Maharashtra',
    type: 'State',
    capital: 'Mumbai',
    rocBench: 'ROC Mumbai & ROC Pune',
    electricalBoard: 'Electrical Licensing Board (IAB & CEI Maharashtra, Mumbai)',
    keyIndustrialHubs: ['Mumbai', 'Pune', 'Nagpur', 'Thane', 'Nashik', 'Aurangabad'],
    stampDutyNote: 'Dynamic electronic stamp duty through GRAS portal; streamlined MCA corporate incorporation.',
    stampDutyPvtBase: 2600,
    popularServices: [
      'Maharashtra Electrical Contractor License (Class A & B)',
      'Company & LLP Registration (ROC Mumbai/Pune)',
      'Gumasta (Shop & Establishment) License',
      'Maharashtra Professional Tax (PTEC & PTRC)',
      'MIDC Industrial Clearances & MPCB Consent',
      'Trademark & Brand IP Registration'
    ],
    electricalProfile: {
      authorityShort: 'Licensing Board, Industries, Energy & Labour Dept. (CEI Mumbai)',
      portal: 'ceik.maharashtra.gov.in / maitri.mahaonline.gov.in',
      validity: '3 Years Validity',
      utilities: 'MSEDCL (Mahavitaran), Tata Power, Adani Electricity, BEST & MSETCL',
      labNote: 'NABL/Govt Lab calibration certificates + Bank Solvency & Gumasta License mandatory.',
      classes: [
        {
          id: 'MV',
          title: 'Class B / Medium Voltage Contractor License',
          voltage: 'Up to 650 Volts',
          govtFee: '₹3,000 - ₹5,000 (MAITRI)',
          consultingFee: '₹9,999*',
          staffReq: '1 PWD/CEI Maharashtra MV Supervisor Permit + Certified Wireman',
          instruments: 'Earth Tester, 500V/1000V Megger, Tong Tester, Safety Gloves & Calibration Report',
          idealFor: 'Mumbai/Pune commercial interior wiring, societies, retail & MSME workshops'
        },
        {
          id: 'HT',
          title: 'Class A (High Tension up to 33 kV)',
          voltage: 'Up to 33 kV',
          govtFee: '₹7,500 - ₹12,000 (MAITRI)',
          consultingFee: '₹16,999*',
          staffReq: 'Licensed High Voltage Supervisor + Experienced Wiremen team + Solvency proof',
          instruments: '5kV Megger, Earth Tester, Phase Sequence Meter, NABL calibration certificates',
          idealFor: 'MIDC industrial estates, solar EPC projects, MSEDCL & Mahagenco tenders'
        },
        {
          id: 'EHT',
          title: 'Class A (Extra High Voltage 132kV+)',
          voltage: 'Above 33 kV',
          govtFee: '₹15,000+ (MAITRI)',
          consultingFee: '₹26,999*',
          staffReq: 'EHT Degree/Diploma Certified Electrical Supervisors + Cable Jointers',
          instruments: 'HV/EHT diagnostic testing equipment with active NABL calibration',
          idealFor: 'MSETCL EHV substations, infrastructure corridors, heavy manufacturing parks'
        }
      ]
    }
  },
  {
    code: 'DL',
    slug: 'delhi-ncr',
    name: 'Delhi NCR',
    type: 'Union Territory',
    capital: 'New Delhi',
    rocBench: 'ROC Delhi & Haryana',
    electricalBoard: 'Office of the Chief Electrical Inspector, GNCTD Delhi',
    keyIndustrialHubs: ['Connaught Place', 'Okhla', 'Nehru Place', 'Noida', 'Gurugram', 'Faridabad'],
    stampDutyNote: 'Low ₹10 e-MOA & ₹1,000 e-AOA base stamp duty through MCA V3 portal.',
    stampDutyPvtBase: 1400,
    popularServices: [
      'Delhi Electrical Contractor License (Class I & II)',
      'Pvt Ltd & Section 8 NGO Registration',
      'DPIIT Startup India Seed Fund Approval',
      'Delhi Shop & Establishment Certificate',
      'Import Export Code (DGFT New Delhi)',
      'GST Registration & Virtual Office Address'
    ]
  },
  {
    code: 'KA',
    slug: 'karnataka',
    name: 'Karnataka',
    type: 'State',
    capital: 'Bengaluru',
    rocBench: 'ROC Bengaluru',
    electricalBoard: 'Chief Electrical Inspectorate to Govt of Karnataka, Bengaluru',
    keyIndustrialHubs: ['Bengaluru', 'Mysuru', 'Hubballi-Dharwad', 'Mangaluru', 'Belagavi'],
    stampDutyNote: 'Karnataka Stamp Act electronic e-stamp integrated with SPICe+ for startups.',
    stampDutyPvtBase: 2500,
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
    slug: 'telangana',
    name: 'Telangana',
    type: 'State',
    capital: 'Hyderabad',
    rocBench: 'ROC Hyderabad',
    electricalBoard: 'Electrical Licensing Board, TSCEI, Hyderabad',
    keyIndustrialHubs: ['Hyderabad', 'HITEC City', 'Warangal', 'Nizamabad', 'Karimnagar'],
    stampDutyNote: 'Unified TS-iPASS single window system for seamless industry approvals.',
    stampDutyPvtBase: 2000,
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
    slug: 'tamil-nadu',
    name: 'Tamil Nadu',
    type: 'State',
    capital: 'Chennai',
    rocBench: 'ROC Chennai & ROC Coimbatore',
    electricalBoard: 'Electrical Licensing Board Tamil Nadu, Guindy, Chennai',
    keyIndustrialHubs: ['Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem', 'Tirupur'],
    stampDutyNote: 'Fixed state duty with fast processing across manufacturing corridors.',
    stampDutyPvtBase: 1800,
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
    code: 'GJ',
    slug: 'gujarat',
    name: 'Gujarat',
    type: 'State',
    capital: 'Gandhinagar',
    rocBench: 'ROC Ahmedabad',
    electricalBoard: 'Office of Chief Electrical Inspector, Gandhinagar, Gujarat',
    keyIndustrialHubs: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'GIFT City'],
    stampDutyNote: 'GIFT City special economic zone incentives and streamlined online e-stamping.',
    stampDutyPvtBase: 2100,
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
    slug: 'uttar-pradesh',
    name: 'Uttar Pradesh',
    type: 'State',
    capital: 'Lucknow',
    rocBench: 'ROC Kanpur',
    electricalBoard: 'Directorate of Electrical Safety, Lucknow, Uttar Pradesh',
    keyIndustrialHubs: ['Noida', 'Greater Noida', 'Kanpur', 'Lucknow', 'Varanasi', 'Agra', 'Ghaziabad'],
    stampDutyNote: 'Integrated Nivesh Mitra portal single window for corporate and municipal licensing.',
    stampDutyPvtBase: 2000,
    popularServices: [
      'UP Electrical Contractor License (Class A, B, C)',
      'Nivesh Mitra Single Window Clearances',
      'Company & Partnership Firm Registration (ROC Kanpur)',
      'UP Shop and Commercial Establishment License',
      'FSSAI Food License for Agro & Retail Units',
      'Trademark Registration & Brand Protection'
    ]
  },
  {
    code: 'AP',
    slug: 'andhra-pradesh',
    name: 'Andhra Pradesh',
    type: 'State',
    capital: 'Amaravati / Visakhapatnam',
    rocBench: 'ROC Vijayawada',
    electricalBoard: 'Chief Electrical Inspector to Govt, Andhra Pradesh',
    keyIndustrialHubs: ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati', 'Kakinada', 'Nellore'],
    stampDutyNote: 'AP Single Desk Portal for simplified industrial and business setup.',
    stampDutyPvtBase: 2000,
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
    slug: 'madhya-pradesh',
    name: 'Madhya Pradesh',
    type: 'State',
    capital: 'Bhopal',
    rocBench: 'ROC Gwalior',
    electricalBoard: 'Office of Chief Electrical Inspector, Jabalpur/Bhopal, MP',
    keyIndustrialHubs: ['Indore', 'Bhopal', 'Gwalior', 'Jabalpur', 'Ujjain'],
    stampDutyNote: 'Cyber Treasury MP integration for stamp duty and annual licensing.',
    stampDutyPvtBase: 2400,
    popularServices: [
      'MP Electrical Contractor License (Class A to D)',
      'Company Incorporation (ROC Gwalior)',
      'MP Shop & Establishment Registration (Gumasta)',
      'MPPCB Consent to Establish/Operate',
      'FSSAI Registration & Food Safety Compliance',
      'Agro-processing Trademark Filing'
    ]
  },
  {
    code: 'RJ',
    slug: 'rajasthan',
    name: 'Rajasthan',
    type: 'State',
    capital: 'Jaipur',
    rocBench: 'ROC Jaipur',
    electricalBoard: 'Electrical Inspectorate Department, Jaipur, Rajasthan',
    keyIndustrialHubs: ['Jaipur', 'Jodhpur', 'Kota', 'Udaipur', 'Bhiwadi', 'Ajmer'],
    stampDutyNote: 'RajNivesh single window system with e-stamp processing for startups.',
    stampDutyPvtBase: 2100,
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
    slug: 'bihar',
    name: 'Bihar',
    type: 'State',
    capital: 'Patna',
    rocBench: 'ROC Patna',
    electricalBoard: 'Electrical Licensing Board, Department of Energy, Patna, Bihar',
    keyIndustrialHubs: ['Patna', 'Muzaffarpur', 'Gaya', 'Bhagalpur', 'Purnia'],
    stampDutyNote: 'Bihar single window clearance system with subsidized fee structure for MSMEs.',
    stampDutyPvtBase: 1700,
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
    slug: 'jharkhand',
    name: 'Jharkhand',
    type: 'State',
    capital: 'Ranchi',
    rocBench: 'ROC Ranchi',
    electricalBoard: 'Chief Electrical Inspector, Department of Energy, Ranchi',
    keyIndustrialHubs: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Hazaribagh'],
    stampDutyNote: 'Direct online verification for mineral, mining, and heavy industrial firms.',
    stampDutyPvtBase: 1600,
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
    code: 'CG',
    slug: 'chhattisgarh',
    name: 'Chhattisgarh',
    type: 'State',
    capital: 'Raipur',
    rocBench: 'ROC Bilaspur / Chhattisgarh',
    electricalBoard: 'Chief Electrical Inspectorate, Raipur, Chhattisgarh',
    keyIndustrialHubs: ['Raipur', 'Bhilai', 'Bilaspur', 'Korba', 'Raigarh'],
    stampDutyNote: 'Subsidized industrial tariff and fast single window processing.',
    stampDutyPvtBase: 1900,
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
    slug: 'punjab',
    name: 'Punjab',
    type: 'State',
    capital: 'Chandigarh',
    rocBench: 'ROC Chandigarh (Punjab & Himachal)',
    electricalBoard: 'Chief Electrical Inspector to Govt of Punjab, Patiala',
    keyIndustrialHubs: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Mohali', 'Bathinda'],
    stampDutyNote: 'Invest Punjab business-first single window clearance with digitized e-stamps.',
    stampDutyPvtBase: 2600,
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
    slug: 'haryana',
    name: 'Haryana',
    type: 'State',
    capital: 'Chandigarh',
    rocBench: 'ROC Delhi & Haryana',
    electricalBoard: 'Chief Electrical Inspector, Haryana, Panchkula',
    keyIndustrialHubs: ['Gurugram', 'Faridabad', 'Panipat', 'Ambala', 'Hisar', 'Sonipat'],
    stampDutyNote: 'Haryana Enterprise Promotion Centre (HEPC) instant e-clearance.',
    stampDutyPvtBase: 1700,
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
    slug: 'kerala',
    name: 'Kerala',
    type: 'State',
    capital: 'Thiruvananthapuram',
    rocBench: 'ROC Ernakulam (Kochi)',
    electricalBoard: 'Kerala State Electricity Licensing Board, Thiruvananthapuram',
    keyIndustrialHubs: ['Kochi', 'Thiruvananthapuram', 'Kozhikode', 'Thrissur', 'Kollam'],
    stampDutyNote: 'K-SWIFT single window online processing for fast statutory licenses.',
    stampDutyPvtBase: 3200,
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
    slug: 'assam',
    name: 'Assam',
    type: 'State',
    capital: 'Dispur / Guwahati',
    rocBench: 'ROC Guwahati / Shillong',
    electricalBoard: 'Chief Electrical Inspector-cum-Adviser, Guwahati, Assam',
    keyIndustrialHubs: ['Guwahati', 'Dibrugarh', 'Silchar', 'Jorhat', 'Tezpur'],
    stampDutyNote: 'Special North East Industrial Development Scheme (NEIDS) incentives.',
    stampDutyPvtBase: 1500,
    popularServices: [
      'Assam Electrical Contractor License',
      'Company & LLP Incorporation (ROC Guwahati)',
      'Tea & Agro-Commodity Export IEC Registration',
      'Assam Pollution Control Board NOC',
      'FSSAI State & Central Food License',
      'Udyam / MSME Certificate & Central Subsidies'
    ]
  },
  {
    code: 'UK',
    slug: 'uttarakhand',
    name: 'Uttarakhand',
    type: 'State',
    capital: 'Dehradun',
    rocBench: 'ROC Uttarakhand (Dehradun)',
    electricalBoard: 'Electrical Safety Directorate, Dehradun, Uttarakhand',
    keyIndustrialHubs: ['Dehradun', 'Haridwar', 'Roorkee', 'Rudrapur', 'Haldwani'],
    stampDutyNote: 'Single window Invest Uttarakhand approvals for SIDCUL industrial zones.',
    stampDutyPvtBase: 1600,
    popularServices: [
      'Uttarakhand Electrical Contractor License',
      'SIDCUL Pharma & Manufacturing Incorporation',
      'UEPPCB Environmental Consent Clearance',
      'FSSAI & AYUSH Herbal Licensing',
      'Shop & Establishment Registration',
      'Trademark Registration'
    ]
  },
  {
    code: 'HP',
    slug: 'himachal-pradesh',
    name: 'Himachal Pradesh',
    type: 'State',
    capital: 'Shimla',
    rocBench: 'ROC Chandigarh / Shimla Camp',
    electricalBoard: 'Chief Electrical Inspector, Shimla, Himachal Pradesh',
    keyIndustrialHubs: ['Baddi', 'Shimla', 'Solan', 'Parwanoo', 'Dharamshala'],
    stampDutyNote: 'Industrial subsidies for Baddi-Barotiwala-Nalagarh pharma & electronics hubs.',
    stampDutyPvtBase: 1600,
    popularServices: [
      'Himachal Pradesh Electrical Contractor License',
      'Pharma & Packaging Company Registration',
      'HPSPCB Environmental NOC',
      'FSSAI & Factory License (Baddi Belt)',
      'MSME Udyam & Trademark Protection'
    ]
  },
  {
    code: 'GA',
    slug: 'goa',
    name: 'Goa',
    type: 'State',
    capital: 'Panaji',
    rocBench: 'ROC Goa (Panaji)',
    electricalBoard: 'Office of the Chief Electrical Inspector, Panaji, Goa',
    keyIndustrialHubs: ['Panaji', 'Margao', 'Vasco da Gama', 'Verna IDC', 'Mapusa'],
    stampDutyNote: 'Goa-IPB single window facilitation for hospitality, IT, and pharma units.',
    stampDutyPvtBase: 1800,
    popularServices: [
      'Goa Electrical Contractor License',
      'Hospitality, Resort & Tech Company Registration',
      'GSPCB Pollution Clearance & Excise/FSSAI',
      'Shop & Commercial Establishment License',
      'Import Export Code & Trademark Filing'
    ]
  },
  {
    code: 'AR',
    slug: 'arunachal-pradesh',
    name: 'Arunachal Pradesh',
    type: 'State',
    capital: 'Itanagar',
    rocBench: 'ROC Guwahati / Shillong',
    electricalBoard: 'Department of Power Electrical Licensing Board, Itanagar',
    keyIndustrialHubs: ['Itanagar', 'Naharlagun', 'Pasighat', 'Tawang'],
    stampDutyNote: 'UNNATI 2024 North East industrial incentives and low stamp charges.',
    stampDutyPvtBase: 1300,
    popularServices: [
      'Arunachal Electrical Contractor License',
      'Hydro & Infrastructure Company Registration',
      'FSSAI Food & Tourism Licensing',
      'Udyam MSME & GST Registration'
    ]
  },
  {
    code: 'MN',
    slug: 'manipur',
    name: 'Manipur',
    type: 'State',
    capital: 'Imphal',
    rocBench: 'ROC Guwahati / Shillong',
    electricalBoard: 'Chief Electrical Inspector, Govt of Manipur, Imphal',
    keyIndustrialHubs: ['Imphal', 'Thoubal', 'Bishnupur', 'Churachandpur'],
    stampDutyNote: 'North East industrial tax & registration facilitation.',
    stampDutyPvtBase: 1300,
    popularServices: [
      'Manipur Electrical Contractor License',
      'Private Limited & LLP Registration',
      'IEC Handloom & Agro Export License',
      'FSSAI, GST & MSME Udyam Registration'
    ]
  },
  {
    code: 'ML',
    slug: 'meghalaya',
    name: 'Meghalaya',
    type: 'State',
    capital: 'Shillong',
    rocBench: 'ROC Shillong',
    electricalBoard: 'Meghalaya Electrical Licensing Board, Shillong',
    keyIndustrialHubs: ['Shillong', 'Tura', 'Byrnihat', 'Jowai'],
    stampDutyNote: 'Single window Meghalaya Ease of Doing Business portal.',
    stampDutyPvtBase: 1400,
    popularServices: [
      'Meghalaya Electrical Contractor License',
      'Company Registration (ROC Shillong)',
      'Byrnihat Industrial Pollution NOC & Factory License',
      'FSSAI, GST & Trademark Protection'
    ]
  },
  {
    code: 'MZ',
    slug: 'mizoram',
    name: 'Mizoram',
    type: 'State',
    capital: 'Aizawl',
    rocBench: 'ROC Guwahati / Shillong',
    electricalBoard: 'Power & Electricity Department Licensing Board, Aizawl',
    keyIndustrialHubs: ['Aizawl', 'Lunglei', 'Champhai', 'Kolasib'],
    stampDutyNote: 'UNNATI capital subsidy eligibility for registered North East businesses.',
    stampDutyPvtBase: 1300,
    popularServices: [
      'Mizoram Electrical Contractor License',
      'Company & Society / Section 8 Registration',
      'Trade, FSSAI & MSME Udyam Certification',
      'GST & Border Trade IEC Licensing'
    ]
  },
  {
    code: 'NL',
    slug: 'nagaland',
    name: 'Nagaland',
    type: 'State',
    capital: 'Kohima',
    rocBench: 'ROC Guwahati / Shillong',
    electricalBoard: 'Department of Power Electrical Inspectorate, Kohima',
    keyIndustrialHubs: ['Dimapur', 'Kohima', 'Mokokchung', 'Chümoukedima'],
    stampDutyNote: 'Fast-track registration for Dimapur commercial & infrastructure units.',
    stampDutyPvtBase: 1300,
    popularServices: [
      'Nagaland Electrical Contractor License',
      'Private Limited & Partnership Registration',
      'FSSAI Food & Agro Export IEC',
      'GST, Trade License & Trademark Filing'
    ]
  },
  {
    code: 'SK',
    slug: 'sikkim',
    name: 'Sikkim',
    type: 'State',
    capital: 'Gangtok',
    rocBench: 'ROC Kolkata / Sikkim Registrar',
    electricalBoard: 'Energy & Power Department Licensing Authority, Gangtok',
    keyIndustrialHubs: ['Gangtok', 'Rangpo', 'Singtam', 'Namchi'],
    stampDutyNote: 'Special Sikkim industrial & organic agro-enterprise compliance desk.',
    stampDutyPvtBase: 1500,
    popularServices: [
      'Sikkim Electrical Contractor License',
      'Pharma & Organic Agro Entity Registration',
      'FSSAI, AYUSH & SPCB Environmental NOC',
      'Trade License & GST Registration'
    ]
  },
  {
    code: 'TR',
    slug: 'tripura',
    name: 'Tripura',
    type: 'State',
    capital: 'Agartala',
    rocBench: 'ROC Guwahati / Shillong',
    electricalBoard: 'Electrical Licensing Board, Agartala, Tripura',
    keyIndustrialHubs: ['Agartala', 'Dharmanagar', 'Udaipur', 'Bodhjungnagar'],
    stampDutyNote: 'SWAAGAT Tripura single window system for industrial clearances.',
    stampDutyPvtBase: 1400,
    popularServices: [
      'Tripura Electrical Contractor License',
      'Company & LLP Registration',
      'Cross-Border Export IEC & Bamboo/Rubber Unit Approvals',
      'FSSAI, GST & MSME Registration'
    ]
  },
  {
    code: 'JK',
    slug: 'jammu-and-kashmir',
    name: 'Jammu & Kashmir',
    type: 'Union Territory',
    capital: 'Srinagar / Jammu',
    rocBench: 'ROC Jammu & Kashmir',
    electricalBoard: 'Chief Electrical Inspector, J&K Power Development Dept.',
    keyIndustrialHubs: ['Srinagar', 'Jammu', 'Bari Brahmana', 'Samba', 'Anantnag'],
    stampDutyNote: 'J&K New Industrial Development Scheme compliance & single window filing.',
    stampDutyPvtBase: 1500,
    popularServices: [
      'J&K Electrical Contractor License',
      'Company Incorporation (ROC Jammu)',
      'Saffron, Dry Fruit & Craft Export IEC',
      'FSSAI, Tourism & Pollution NOC Clearances'
    ]
  },
  {
    code: 'CH',
    slug: 'chandigarh',
    name: 'Chandigarh',
    type: 'Union Territory',
    capital: 'Chandigarh',
    rocBench: 'ROC Chandigarh',
    electricalBoard: 'Chief Electrical Inspector, UT Chandigarh Engineering Dept.',
    keyIndustrialHubs: ['Sector 17', 'IT Park Chandigarh', 'Industrial Area Phase I & II'],
    stampDutyNote: 'Minimal UT stamp duty for IT, SaaS, and consulting companies.',
    stampDutyPvtBase: 1500,
    popularServices: [
      'Chandigarh Electrical Contractor License',
      'IT & Consulting Company Registration (ROC Chandigarh)',
      'Shop & Establishment Certificate',
      'GST, Trademark & Startup India DPIIT'
    ]
  },
  {
    code: 'PY',
    slug: 'puducherry',
    name: 'Puducherry',
    type: 'Union Territory',
    capital: 'Puducherry',
    rocBench: 'ROC Puducherry',
    electricalBoard: 'Electricity Department Licensing Board, Puducherry',
    keyIndustrialHubs: ['Puducherry', 'Karaikal', 'Mettupalayam Industrial Estate'],
    stampDutyNote: 'Low UT registration charges for coastal logistics and hospitality.',
    stampDutyPvtBase: 1400,
    popularServices: [
      'Puducherry Electrical Contractor License',
      'Company & LLP Registration (ROC Puducherry)',
      'FSSAI, Tourism & Coastal Pollution Clearances',
      'GST & Trademark Registration'
    ]
  },
  {
    code: 'DN',
    slug: 'dadra-and-nagar-haveli-daman-diu',
    name: 'Dadra & Nagar Haveli and Daman & Diu',
    type: 'Union Territory',
    capital: 'Daman',
    rocBench: 'ROC Ahmedabad / Goa',
    electricalBoard: 'Chief Electrical Inspector, DNH & DD Administration',
    keyIndustrialHubs: ['Silvassa', 'Daman', 'Vapi Border Belt', 'Diu'],
    stampDutyNote: 'Major plastic, textile, and packaging manufacturing hub with UT tax clarity.',
    stampDutyPvtBase: 1400,
    popularServices: [
      'DNH & DD Electrical Contractor License',
      'Manufacturing Factory & Pollution Control Clearance',
      'BIS ISI & ISO Quality Certification',
      'GST & Company Incorporation'
    ]
  },
  {
    code: 'LA',
    slug: 'ladakh',
    name: 'Ladakh',
    type: 'Union Territory',
    capital: 'Leh',
    rocBench: 'ROC Jammu & Kashmir / Ladakh',
    electricalBoard: 'Power Development Department, UT Ladakh, Leh',
    keyIndustrialHubs: ['Leh', 'Kargil'],
    stampDutyNote: 'Renewable solar & tourism compliance facilitation.',
    stampDutyPvtBase: 1300,
    popularServices: [
      'Ladakh Solar & Electrical Contractor License',
      'Tourism, Hotel & FSSAI Licensing',
      'Company & LLP Registration',
      'MSME Udyam & GST Setup'
    ]
  },
  {
    code: 'AN',
    slug: 'andaman-and-nicobar',
    name: 'Andaman & Nicobar Islands',
    type: 'Union Territory',
    capital: 'Sri Vijaya Puram (Port Blair)',
    rocBench: 'ROC Andaman & Nicobar',
    electricalBoard: 'Electricity Department, A&N Administration',
    keyIndustrialHubs: ['Port Blair', 'Havelock (Swaraj Dweep)', 'Diglipur'],
    stampDutyNote: 'Island hospitality, fisheries, and marine trade compliance.',
    stampDutyPvtBase: 1400,
    popularServices: [
      'A&N Electrical Contractor License',
      'Marine & Tourism Company Incorporation',
      'FSSAI & Export IEC Licensing',
      'GST & Municipal Trade License'
    ]
  },
  {
    code: 'LD',
    slug: 'lakshadweep',
    name: 'Lakshadweep',
    type: 'Union Territory',
    capital: 'Kavaratti',
    rocBench: 'ROC Ernakulam (Kochi)',
    electricalBoard: 'Department of Electricity, UT Lakshadweep, Kavaratti',
    keyIndustrialHubs: ['Kavaratti', 'Agatti', 'Minicoy'],
    stampDutyNote: 'Eco-tourism, solar microgrid & fisheries registration compliance.',
    stampDutyPvtBase: 1300,
    popularServices: [
      'Lakshadweep Solar & Electrical Licensing',
      'Eco-Tourism & Marine Company Registration',
      'FSSAI & GST Registration',
      'MSME Udyam Certificate'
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
      { name: 'West Bengal Electrical Contractor License', timeline: '25-35 Days', price: '₹9,499*', jurisdiction: 'Directorate of Electricity Kolkata (Class I & II)' },
      { name: 'Maharashtra Electrical Contractor License', timeline: '25-35 Days', price: '₹9,999*', jurisdiction: 'CEI Mumbai / Pune (Class A & B)' },
      { name: 'Karnataka Electrical Contractor License', timeline: '25-30 Days', price: '₹9,499*', jurisdiction: 'CEI Bengaluru (Class 1 & 2)' },
      { name: 'Delhi NCR Electrical Contractor License', timeline: '20-25 Days', price: '₹8,999*', jurisdiction: 'GNCTD Chief Electrical Inspector' },
      { name: 'Telangana Electrical Contractor License', timeline: '20-30 Days', price: '₹9,499*', jurisdiction: 'TSCEI Hyderabad (Grade A & B)' },
      { name: 'Tamil Nadu Electrical Contractor License', timeline: '25-35 Days', price: '₹9,999*', jurisdiction: 'TNELB Chennai (EA, ESA Grade)' },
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

export const DEFAULT_ELECTRICAL_CLASSES = (stateName: string, electricalBoard: string): ElectricalLicenseClass[] => [
  {
    id: 'MV',
    title: `${stateName} Medium Voltage (MV / Class II) License`,
    voltage: 'Up to 650 Volts',
    govtFee: '₹2,000 - ₹5,000 (State Challan)',
    consultingFee: '₹8,999*',
    staffReq: `Valid ${stateName} Certified Electrical Supervisor (MV) + Licensed Wiremen`,
    instruments: 'Earth Resistance Tester, 500V/1000V Megger, Multimeter, Safety Gear & NABL Calibration Report',
    idealFor: `Residential, commercial offices, retail wiring & local utility contracts under ${electricalBoard}`
  },
  {
    id: 'HT',
    title: `${stateName} High Tension (HT / Class I) License`,
    voltage: 'Up to 33,000 Volts (33 kV)',
    govtFee: '₹6,000 - ₹12,000 (State Challan)',
    consultingFee: '₹14,999*',
    staffReq: `Licensed High Voltage Supervisor Competency Holder + Certified Wiremen team`,
    instruments: '2.5kV/5kV Megger, Earth Tester, Phase Sequence Meter, Tong Tester & NABL Lab Certificate',
    idealFor: 'Substations, industrial plants, solar PV EPC projects & state DISCOM/PWD tenders'
  },
  {
    id: 'EHT',
    title: `${stateName} Extra High Tension (EHT) License`,
    voltage: 'Above 33 kV (132 kV / 220 kV+)',
    govtFee: '₹15,000+ (State Challan)',
    consultingFee: '₹24,999*',
    staffReq: 'Degree/Diploma EHT Certified Engineers & Licensed Linemen',
    instruments: 'Complete EHT diagnostic testing suite with active NABL accreditation',
    idealFor: 'State transmission grids, heavy manufacturing plants & railway/metro electrification'
  }
];
