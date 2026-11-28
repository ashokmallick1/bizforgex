import { useState } from 'react';
import { CheckCircle2, AlertTriangle, Play, RotateCcw, ShieldCheck, Terminal } from 'lucide-react';
import type { SimulatorType } from '../../data/academyData';

interface TrainingSimulatorsProps {
  type: SimulatorType;
  isPassed: boolean;
  onPass: () => void;
}

export const TrainingSimulators = ({ type, isPassed, onPass }: TrainingSimulatorsProps) => {
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);

  // Simulator 1: SPICe+ Part A
  const [name1, setName1] = useState('Odisha National Solar Solutions Private Limited');
  const [name2, setName2] = useState('Tata Kalinga Power Private Limited');
  const [nicCode, setNicCode] = useState('62011');
  const [tmChecked, setTmChecked] = useState(false);

  // Simulator 2: SPICe+ Part B Audit
  const [flaggedTraps, setFlaggedTraps] = useState<string[]>([]);
  const [inc20aWindow, setInc20aWindow] = useState('365');

  // Simulator 3: LLP Form 3 & Udyam
  const [llpDefect, setLlpDefect] = useState('');
  const [llpLateDays, setLlpLateDays] = useState('0');
  const [panNeededAfterFillip, setPanNeededAfterFillip] = useState('no');

  // Simulator 4: Electrical License (Odisha ELBO / West Bengal)
  const [elecBoardMode, setElecBoardMode] = useState<'OD' | 'WB'>('OD');
  const [elecDefects, setElecDefects] = useState<string[]>([]);
  const [passedOd, setPassedOd] = useState(false);
  const [passedWb, setPassedWb] = useState(false);

  // Simulator 5: GST REG-01 & REG-03
  const [gstPremiseFix, setGstPremiseFix] = useState('');
  const [gstRule10aDays, setGstRule10aDays] = useState('180');

  // Simulator 6: Trademark TM-A
  const [tmClass, setTmClass] = useState('42');
  const [tmWithUdyam, setTmWithUdyam] = useState('9000');
  const [tmDefense, setTmDefense] = useState('');

  // Simulator 7: ISO / BIS / CE
  const [isoTenderStd, setIsoTenderStd] = useState('');
  const [isoAccr, setIsoAccr] = useState('non-iaf');
  const [itStd, setItStd] = useState('');
  const [ledStd, setLedStd] = useState('');

  // Simulator 8: FSSAI & PSARA
  const [bakerTier, setBakerTier] = useState('');
  const [importerTier, setImporterTier] = useState('');
  const [waterDoc, setWaterDoc] = useState('');

  // Simulator 9: SPCB / Factory / IEC
  const [stoneCategory, setStoneCategory] = useState('');
  const [spcbOrder, setSpcbOrder] = useState('');
  const [iecMonth, setIecMonth] = useState('');

  // Simulator 10: ROC Final Exam
  const [dir3KycPenalty, setDir3KycPenalty] = useState('');
  const [llpForm11Due, setLlpForm11Due] = useState('');
  const [dormantNeeded, setDormantNeeded] = useState('');

  const toggleItem = (list: string[], setList: (v: string[]) => void, id: string) => {
    setList(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
    setFeedback(null);
  };

  const passSim = (msg: string) => {
    setFeedback({ ok: true, msg });
    onPass();
  };

  const failSim = (msg: string) => {
    setFeedback({ ok: false, msg });
  };

  const resetCurrent = () => {
    setFeedback(null);
    setName1('Odisha National Solar Solutions Private Limited');
    setName2('Tata Kalinga Power Private Limited');
    setNicCode('62011');
    setTmChecked(false);
    setFlaggedTraps([]);
    setInc20aWindow('365');
    setLlpDefect('');
    setLlpLateDays('0');
    setPanNeededAfterFillip('no');
    setElecDefects([]);
    setPassedOd(false);
    setPassedWb(false);
    setGstPremiseFix('');
    setGstRule10aDays('180');
    setTmClass('42');
    setTmWithUdyam('9000');
    setTmDefense('');
    setIsoTenderStd('');
    setIsoAccr('non-iaf');
    setItStd('');
    setLedStd('');
    setBakerTier('');
    setImporterTier('');
    setWaterDoc('');
    setStoneCategory('');
    setSpcbOrder('');
    setIecMonth('');
    setDir3KycPenalty('');
    setLlpForm11Due('');
    setDormantNeeded('');
  };

  return (
    <div className="bg-slate-900 text-slate-100 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl">
      {/* Top Terminal Bar */}
      <div className="bg-slate-800/90 px-5 py-3.5 border-b border-slate-700 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center space-x-2.5">
          <Terminal className="w-4 h-4 text-sky-400" />
          <span className="text-xs font-bold uppercase tracking-wider text-sky-300">
            Dummy Govt Portal Sandbox • Safe Practice Mode
          </span>
        </div>
        <div className="flex items-center space-x-2">
          {isPassed && (
            <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-[11px] font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Lab Passed</span>
            </span>
          )}
          <button
            type="button"
            onClick={resetCurrent}
            className="text-xs text-slate-400 hover:text-white flex items-center space-x-1 px-2 py-1 rounded hover:bg-slate-700 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-7 space-y-5">
        {/* SIMULATOR 1: SPICe+ PART A */}
        {type === 'spice-part-a' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200">
              <strong>Scenario:</strong> A Bhubaneswar Solar EPC contractor wants a Private Limited company name. Fix the pre-filled violating names, verify IP India Trademark search, and choose the Solar Electric Power Generation/EPC NIC code (`35105` vs `62011`).
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Proposed Name 1</label>
                <input
                  type="text"
                  value={name1}
                  onChange={(e) => { setName1(e.target.value); setFeedback(null); }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white focus:ring-2 focus:ring-sky-500 outline-none"
                />
                <p className="text-[11px] text-slate-400 mt-1">Hint: Remove restricted word "National" &amp; keep "Private Limited".</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Proposed Name 2</label>
                <input
                  type="text"
                  value={name2}
                  onChange={(e) => { setName2(e.target.value); setFeedback(null); }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white focus:ring-2 focus:ring-sky-500 outline-none"
                />
                <p className="text-[11px] text-slate-400 mt-1">Hint: Remove famous trademark "Tata" (Rule 8A violation).</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Primary NIC 2008 Code (5-Digit)</label>
                <select
                  value={nicCode}
                  onChange={(e) => { setNicCode(e.target.value); setFeedback(null); }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white outline-none"
                >
                  <option value="62011">62011 — Writing, modifying, testing of computer program</option>
                  <option value="35105">35105 — Electric power generation using solar energy</option>
                  <option value="56101">56101 — Restaurants without bars</option>
                </select>
              </div>

              <label className="flex items-center space-x-2.5 pt-4 cursor-pointer text-xs text-slate-200">
                <input
                  type="checkbox"
                  checked={tmChecked}
                  onChange={(e) => { setTmChecked(e.target.checked); setFeedback(null); }}
                  className="w-4 h-4 rounded text-sky-500"
                />
                <span>Confirmed IP India Public Search clearance (Class 37 &amp; 40)</span>
              </label>
            </div>

            <button
              type="button"
              onClick={() => {
                const n1 = name1.toLowerCase();
                const n2 = name2.toLowerCase();
                if (n1.includes('national') || n2.includes('national')) {
                  return failSim('CRC Rejection (Rule 8): "National" is restricted and requires Central Govt permission.');
                }
                if (n1.includes('tata') || n2.includes('tata') || n1.includes('odishasolar') || n2.includes('odishasolar')) {
                  return failSim('CRC Rejection (Rule 8A): Existing registered trademark detected ("TATA" / "ODISHASOLAR").');
                }
                if (!n1.includes('private limited') || !n2.includes('private limited') || n1.trim() === n2.trim()) {
                  return failSim('Format Error: Provide 2 distinct names both ending with "Private Limited".');
                }
                if (nicCode !== '35105') {
                  return failSim('NIC Mismatch: 62011 is Software/IT! Solar EPC uses NIC 35105.');
                }
                if (!tmChecked) {
                  return failSim('SOP Violation: Never submit SPICe+ Part A without running IP India Public Search first.');
                }
                passSim('CRC Pre-Scrutiny Passed! Both names are Rule 8/8A compliant with NIC 35105.');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#027D9B] hover:bg-sky-500 text-white text-xs font-bold flex items-center space-x-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Run MCA CRC Pre-Scrutiny</span>
            </button>
          </div>
        )}

        {/* SIMULATOR 2: SPICe+ PART B */}
        {type === 'spice-part-b' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200">
              <strong>Dossier Audit Challenge:</strong> Inspect this dummy Private Limited incorporation file and check ONLY the items that are fatal CRC rejection defects (Leave valid items unchecked!):
            </div>

            <div className="space-y-2 text-xs">
              {[
                { id: 'old-bill', label: 'Registered Office Electricity Bill is dated 4 months ago (120 days old).' },
                { id: 'pan-match', label: 'Director 1 PAN & Aadhaar show identical spelling and Date of Birth.' },
                { id: 'tenant-noc', label: 'Property NOC is signed by the current Tenant instead of the Property Owner on the bill.' },
                { id: 'part-b-edit', label: 'Executive edited Authorized Capital in SPICe+ Part B AFTER uploading INC-33 e-MOA.' },
                { id: 'valid-photo', label: 'Director 2 uploaded clean passport photo on white background.' }
              ].map((item) => (
                <label key={item.id} className="flex items-start space-x-3 p-3 rounded-xl bg-slate-800/80 border border-slate-700 cursor-pointer hover:border-slate-500">
                  <input
                    type="checkbox"
                    checked={flaggedTraps.includes(item.id)}
                    onChange={() => toggleItem(flaggedTraps, setFlaggedTraps, item.id)}
                    className="w-4 h-4 mt-0.5 rounded"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">Form INC-20A (Commencement of Business) statutory deadline from COI date:</label>
              <select
                value={inc20aWindow}
                onChange={(e) => { setInc20aWindow(e.target.value); setFeedback(null); }}
                className="w-full sm:w-72 px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white"
              >
                <option value="365">365 Days</option>
                <option value="180">180 Days</option>
                <option value="30">30 Days</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                const expected = ['old-bill', 'tenant-noc', 'part-b-edit'];
                const hasAll = expected.every((id) => flaggedTraps.includes(id));
                const noFalsePos = !flaggedTraps.includes('pan-match') && !flaggedTraps.includes('valid-photo');
                if (!hasAll || !noFalsePos) {
                  return failSim('Audit Incomplete: Utility bill >2 months, Tenant-signed NOC, and Post-MOA Part B edits are the 3 fatal CRC defects!');
                }
                if (inc20aWindow !== '180') {
                  return failSim('Wrong Deadline: Form INC-20A must be filed within 180 days of Incorporation (penalty ₹50,000 + ₹1,000/day).');
                }
                passSim('Dossier Audit Passed! You caught all 3 CRC traps and locked the 180-day INC-20A deadline.');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#027D9B] hover:bg-sky-500 text-white text-xs font-bold flex items-center space-x-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Validate SPICe+ Part B Audit</span>
            </button>
          </div>
        )}

        {/* SIMULATOR 3: LLP FORM 3 */}
        {type === 'llp-form3' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200">
              <strong>LLP Case File:</strong> COI Date: <strong>01-Oct-2026</strong>. Partners printed LLP Agreement on stamp paper dated <strong>29-Sep-2026</strong> and have not filed Form 3 until <strong>15-Nov-2026</strong> (45 days post-COI).
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">1. Legal Defect in Agreement Date</label>
                <select value={llpDefect} onChange={(e) => { setLlpDefect(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="">-- Select --</option>
                  <option value="ok">Valid — executed early</option>
                  <option value="invalid-pre">Invalid — Agreement cannot pre-date COI (01-Oct)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">2. Form 3 Late Penalty (15 days late @ ₹100/day)</label>
                <select value={llpLateDays} onChange={(e) => { setLlpLateDays(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="0">₹0 (60 day grace)</option>
                  <option value="1500">₹1,500 (15 late days × ₹100/day, uncapped)</option>
                  <option value="500">₹500 flat fee</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">3. Does FiLLiP auto-allot LLP PAN/TAN?</label>
                <select value={panNeededAfterFillip} onChange={(e) => { setPanNeededAfterFillip(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="no">Yes, auto-allotted like SPICe+</option>
                  <option value="apply-49a">No — must file NSDL Form 49A separately</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (llpDefect !== 'invalid-pre' || llpLateDays !== '1500' || panNeededAfterFillip !== 'apply-49a') {
                  return failSim('Check again: Agreement cannot pre-date Incorporation, Form 3 triggers ₹100/day after 30 days (45-30 = 15 days = ₹1,500), and Form 49A must be filed for LLP PAN!');
                }
                passSim('LLP Form 3 Lab Passed! Zero missed compliance traps.');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#027D9B] hover:bg-sky-500 text-white text-xs font-bold flex items-center space-x-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Submit LLP Audit</span>
            </button>
          </div>
        )}

        {/* SIMULATOR 4: ELECTRICAL CONTRACTOR LICENSE */}
        {type === 'electrical-license' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => { setElecBoardMode('OD'); setElecDefects([]); setFeedback(null); }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer inline-flex items-center space-x-1.5 ${elecBoardMode === 'OD' ? 'bg-amber-500 text-slate-900' : 'bg-slate-800 text-slate-300'}`}
              >
                <span>Mode A: Odisha ELBO (HT 33kV)</span>
                {passedOd && <span className="text-emerald-900 bg-emerald-300 px-1.5 py-0.2 rounded text-[10px] font-black">✓</span>}
              </button>
              <button
                type="button"
                onClick={() => { setElecBoardMode('WB'); setElecDefects([]); setFeedback(null); }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold cursor-pointer inline-flex items-center space-x-1.5 ${elecBoardMode === 'WB' ? 'bg-sky-500 text-white' : 'bg-slate-800 text-slate-300'}`}
              >
                <span>Mode B: West Bengal Directorate (Class I)</span>
                {passedWb && <span className="text-emerald-950 bg-emerald-300 px-1.5 py-0.2 rounded text-[10px] font-black">✓</span>}
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200">
              {elecBoardMode === 'OD'
                ? 'Odisha HT (33kV) Dossier Check — Flag ALL items that will cause ELBO Bhubaneswar rejection:'
                : 'West Bengal Class I (HT) Dossier Check — Flag ALL items that will cause Kolkata Directorate rejection:'}
            </div>

            <div className="space-y-2 text-xs">
              {(elecBoardMode === 'OD'
                ? [
                    { id: 'mv-scc', label: 'Employed Supervisor holds Medium Voltage (650V) SCC instead of High Tension (33kV) SCC.' },
                    { id: 'shared-wireman', label: 'Lead Wireman is currently active on another contractor’s ELBO license.' },
                    { id: 'expired-stl', label: 'Earth Tester calibration certificate from STL Bhubaneswar expired 18 months ago.' },
                    { id: 'valid-gst', label: 'Firm submitted valid Odisha GST Certificate, PAN & Scheduled Bank Solvency.' }
                  ]
                : [
                    { id: 'trade-mismatch', label: 'KMC Trade License Nature of Trade states "Hardware Retail" instead of "Electrical Contractor".' },
                    { id: 'no-nabl', label: '5kV Megger invoice attached WITHOUT Directorate Lab / NABL Calibration Certificate.' },
                    { id: 'no-grips', label: 'Client refused GRIPS treasury challan and tried paying cash.' },
                    { id: 'valid-scc', label: 'West Bengal endorsed HT Supervisor submitted notarized exclusive joining letter.' }
                  ]
              ).map((item) => (
                <label key={item.id} className="flex items-start space-x-3 p-3 rounded-xl bg-slate-800/80 border border-slate-700 cursor-pointer hover:border-slate-500">
                  <input
                    type="checkbox"
                    checked={elecDefects.includes(item.id)}
                    onChange={() => toggleItem(elecDefects, setElecDefects, item.id)}
                    className="w-4 h-4 mt-0.5 rounded"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                if (elecBoardMode === 'OD') {
                  const ok = ['mv-scc', 'shared-wireman', 'expired-stl'].every((x) => elecDefects.includes(x)) && !elecDefects.includes('valid-gst');
                  if (!ok) return failSim('Odisha ELBO Audit Failed: Flag MV SCC mismatch, shared wireman conflict, and expired STL calibration!');
                  setPassedOd(true);
                  if (passedWb) {
                    passSim('Both Odisha ELBO & West Bengal Class I Audits Passed! Day 4 marked Complete.');
                  } else {
                    setFeedback({ ok: true, msg: 'Odisha ELBO HT Audit Passed! Now switch to Mode B (West Bengal) above and pass it to complete Day 4.' });
                  }
                } else {
                  const ok = ['trade-mismatch', 'no-nabl', 'no-grips'].every((x) => elecDefects.includes(x)) && !elecDefects.includes('valid-scc');
                  if (!ok) return failSim('West Bengal Audit Failed: Trade License must specify "Electrical Contractor", NABL calibration & GRIPS challan are mandatory!');
                  setPassedWb(true);
                  if (passedOd) {
                    passSim('Both Odisha ELBO & West Bengal Class I Audits Passed! Day 4 marked Complete.');
                  } else {
                    setFeedback({ ok: true, msg: 'West Bengal Class I Audit Passed! Now switch to Mode A (Odisha ELBO) above and pass it to complete Day 4.' });
                  }
                }
              }}
              className="px-5 py-2.5 rounded-xl bg-[#027D9B] hover:bg-sky-500 text-white text-xs font-bold flex items-center space-x-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Run Electrical Board Pre-Audit</span>
            </button>
          </div>
        )}

        {/* SIMULATOR 5: GST REG-01 & REG-03 */}
        {type === 'gst-reg' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200">
              <strong>Officer Show-Cause Notice (REG-03):</strong> "Applicant uploaded only a signed Consent Letter from family owner. Rejected unless proper ownership proof & Rule 10A compliance plan are verified."
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">1. Valid REG-04 Attachment to Resolve Consent Objection</label>
                <select value={gstPremiseFix} onChange={(e) => { setGstPremiseFix(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="">-- Choose Proof Bundle --</option>
                  <option value="consent-only">Re-upload same Consent Letter with Aadhaar only</option>
                  <option value="combo">Signed Consent Letter + Owner’s Latest Electricity Bill / Municipal Tax Receipt</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">2. Rule 10A Mandatory Current Bank Account Update Deadline</label>
                <select value={gstRule10aDays} onChange={(e) => { setGstRule10aDays(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="180">Within 180 days</option>
                  <option value="45">Within 45 days of GSTIN grant (Rule 10A)</option>
                  <option value="optional">Optional — never required</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (gstPremiseFix !== 'combo' || gstRule10aDays !== '45') {
                  return failSim('REG-05 Auto-Rejection Risk: Consent Letter ALWAYS needs the owner’s Electricity Bill / Tax Receipt, and Rule 10A enforces Bank update within 45 days!');
                }
                passSim('GST REG-04 Clarification & Rule 10A Check Passed!');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#027D9B] hover:bg-sky-500 text-white text-xs font-bold flex items-center space-x-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Submit REG-04 Simulation</span>
            </button>
          </div>
        )}

        {/* SIMULATOR 6: TRADEMARK TM-A */}
        {type === 'trademark-tma' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200">
              <strong>IP India Case:</strong> A SaaS IT Consultancy with valid <strong>Udyam MSME Certificate</strong> wants Trademark filing, and receives a Section 11 objection citing an unrelated footwear brand.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">1. Primary Nice Class (SaaS/IT)</label>
                <select value={tmClass} onChange={(e) => { setTmClass(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="25">Class 25 (Clothing/Footwear)</option>
                  <option value="42">Class 42 (SaaS &amp; IT Services)</option>
                  <option value="43">Class 43 (Restaurants/Hotels)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">2. Official TM-A Fee with Udyam</label>
                <select value={tmWithUdyam} onChange={(e) => { setTmWithUdyam(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="9000">₹9,000</option>
                  <option value="4500">₹4,500 (50% MSME Rebate)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">3. Key Legal Defense vs Footwear Mark</label>
                <select value={tmDefense} onChange={(e) => { setTmDefense(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="">-- Select Argument --</option>
                  <option value="admit">Accept similarity and withdraw</option>
                  <option value="anti-dissection">Different Class, Goods &amp; Trade Channels + Whole Mark Comparison</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (tmClass !== '42' || tmWithUdyam !== '4500' || tmDefense !== 'anti-dissection') {
                  return failSim('IP India Audit Failed: SaaS falls under Class 42, Udyam unlocks ₹4,500 fee, and Section 11 defense relies on distinct services/trade channels!');
                }
                passSim('TM-A Filing & Section 11 Legal Defense Passed!');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#027D9B] hover:bg-sky-500 text-white text-xs font-bold flex items-center space-x-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Verify IP India Submission</span>
            </button>
          </div>
        )}

        {/* SIMULATOR 7: ISO / BIS / CE */}
        {type === 'iso-bis-ce' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200">
              <strong>Certification Mapping Lab:</strong> Assign the exact compliance standard &amp; accreditation for 3 client briefs:
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Client A: Odisha Govt Electrical Tender Bidder (Quality Standard)</label>
                <select value={isoTenderStd} onChange={(e) => { setIsoTenderStd(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="">-- Select Standard --</option>
                  <option value="9001">ISO 9001:2015 (QMS)</option>
                  <option value="22000">ISO 22000 (Food Safety)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Client A: Accreditation Body Mandatory for Govt Tenders</label>
                <select value={isoAccr} onChange={(e) => { setIsoAccr(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="non-iaf">Non-IAF Budget Certificate</option>
                  <option value="iaf">IAF Accredited (NABCB / EGAC / UKAS on certcheck)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Client B: IT SaaS Startup Storing User Data</label>
                <select value={itStd} onChange={(e) => { setItStd(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="">-- Select Standard --</option>
                  <option value="27001">ISO/IEC 27001:2022 (ISMS)</option>
                  <option value="14001">ISO 14001 (Environmental)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Client C: LED Driver Manufacturer Selling in India + Exporting to EU</label>
                <select value={ledStd} onChange={(e) => { setLedStd(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="">-- Select Certifications --</option>
                  <option value="fssai">FSSAI + Shop Act</option>
                  <option value="bis-ce">BIS CRS (India Lab Test) + CE Marking (EU DoC)</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (isoTenderStd !== '9001' || isoAccr !== 'iaf' || itStd !== '27001' || ledStd !== 'bis-ce') {
                  return failSim('Mismatch Detected: Govt tenders require IAF-accredited ISO 9001, IT SaaS needs ISO 27001, and Electronics for India+EU require BIS CRS + CE!');
                }
                passSim('ISO, BIS & CE Standards Matrix Passed!');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#027D9B] hover:bg-sky-500 text-white text-xs font-bold flex items-center space-x-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Validate Standards Assignment</span>
            </button>
          </div>
        )}

        {/* SIMULATOR 8: FSSAI & PSARA */}
        {type === 'fssai-psara' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Home Bakery (₹6 Lakh Turnover)</label>
                <select value={bakerTier} onChange={(e) => { setBakerTier(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="">-- Select FoSCoS Tier --</option>
                  <option value="basic">Basic Registration (Form A)</option>
                  <option value="central">Central License</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Olive Oil Importer (₹18 Lakh Turnover)</label>
                <select value={importerTier} onChange={(e) => { setImporterTier(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="">-- Select FoSCoS Tier --</option>
                  <option value="state">State License (since &lt; ₹20Cr)</option>
                  <option value="central">Central License (Mandatory for Importers)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Bottled Water Plant Mandatory Attachment</label>
                <select value={waterDoc} onChange={(e) => { setWaterDoc(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="">-- Select Attachment --</option>
                  <option value="menu">Restaurant Menu Card only</option>
                  <option value="water-lab">NABL Water Potability Lab Report + Layout + Form IX</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (bakerTier !== 'basic' || importerTier !== 'central' || waterDoc !== 'water-lab') {
                  return failSim('FoSCoS Rule Violation: All Food Importers MUST obtain a Central License regardless of turnover, and Manufacturers need NABL Water Test + Layout + Form IX!');
                }
                passSim('FoSCoS FSSAI Tier Classification Passed!');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#027D9B] hover:bg-sky-500 text-white text-xs font-bold flex items-center space-x-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Run FoSCoS Pre-Check</span>
            </button>
          </div>
        )}

        {/* SIMULATOR 9: SPCB / FACTORY / IEC */}
        {type === 'spcb-factory-iec' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Stone Crusher / Electroplating SPCB Category</label>
                <select value={stoneCategory} onChange={(e) => { setStoneCategory(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="">-- Select CPCB Color --</option>
                  <option value="white">White Category (No Consent needed)</option>
                  <option value="red-orange">Orange / Red Category (CTE &amp; CTO Mandatory)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Correct Industrial Approval Sequence</label>
                <select value={spcbOrder} onChange={(e) => { setSpcbOrder(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="">-- Select Sequence --</option>
                  <option value="cto-first">Production → CTO → CTE</option>
                  <option value="cte-first">CTE + Factory Plan → Machinery Setup → CTO</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Annual DGFT IEC Confirmation Window</label>
                <select value={iecMonth} onChange={(e) => { setIecMonth(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="">-- Select Window --</option>
                  <option value="apr-jun">April 1 to June 30 every year</option>
                  <option value="never">Never needs confirmation</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (stoneCategory !== 'red-orange' || spcbOrder !== 'cte-first' || iecMonth !== 'apr-jun') {
                  return failSim('Regulatory Error: CTE must precede construction/setup before CTO, and DGFT requires annual IEC update every April–June!');
                }
                passSim('Industrial Pollution & DGFT Trade Compliance Passed!');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#027D9B] hover:bg-sky-500 text-white text-xs font-bold flex items-center space-x-2 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Validate Industrial Workflow</span>
            </button>
          </div>
        )}

        {/* SIMULATOR 10: ROC ANNUAL EXAM */}
        {type === 'roc-annual-exam' && (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs text-amber-200">
              <strong>Final Certification Exam:</strong> Answer all 3 ROC governance checks accurately to graduate as a Certified Bizforgex Associate.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">1. Missed DIR-3 KYC (Post Sep 30) Penalty per Director</label>
                <select value={dir3KycPenalty} onChange={(e) => { setDir3KycPenalty(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="">-- Select Penalty --</option>
                  <option value="500">₹500</option>
                  <option value="5000">DIN Deactivated + ₹5,000 fixed penalty</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">2. LLP Form 11 (Annual Return) Statutory Due Date</label>
                <select value={llpForm11Due} onChange={(e) => { setLlpForm11Due(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="">-- Select Date --</option>
                  <option value="may30">30th May every year</option>
                  <option value="dec31">31st December every year</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">3. Must a Zero-Turnover (₹0) Pvt Ltd file AOC-4 &amp; MGT-7A?</label>
                <select value={dormantNeeded} onChange={(e) => { setDormantNeeded(e.target.value); setFeedback(null); }} className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-600 text-xs text-white">
                  <option value="">-- Select Answer --</option>
                  <option value="skip">No, ₹0 revenue skips ROC</option>
                  <option value="yes">Yes — Mandatory every year (Nil Balance Sheet + Board Report)</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (dir3KycPenalty !== '5000' || llpForm11Due !== 'may30' || dormantNeeded !== 'yes') {
                  return failSim('Exam Not Passed Yet: Missed DIR-3 KYC costs ₹5,000 per director, LLP Form 11 is due May 30, and zero-turnover companies MUST file AOC-4 & MGT-7A!');
                }
                passSim('Final Exam Passed! Module marked Complete.');
              }}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center space-x-2 cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Submit Final Certification Exam</span>
            </button>
          </div>
        )}

        {/* Validation Feedback Banner */}
        {feedback && (
          <div
            className={`p-4 rounded-xl border text-xs font-medium flex items-start space-x-2.5 ${
              feedback.ok
                ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                : 'bg-red-500/15 border-red-400/40 text-red-200'
            }`}
          >
            {feedback.ok ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
            )}
            <span>{feedback.msg}</span>
          </div>
        )}
      </div>
    </div>
  );
};
