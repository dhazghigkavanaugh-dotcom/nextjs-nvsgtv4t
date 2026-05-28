import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  BadgeCheck,
  ChevronRight,
  Database,
  Edit3,
  Eye,
  FileSearch,
  FileText,
  Fingerprint,
  Globe2,
  Lock,
  LogOut,
  Radio,
  Satellite,
  Shield,
  Terminal,
  UserCheck,
  Users,
  Zap
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const roles = {
  Master: { rank: 100, classification: 5, canManageUsers: true, canEditSite: true, label: "MASTER ACCOUNT" },
  Oversight: { rank: 90, classification: 5, canManageUsers: true, canEditSite: true, label: "OVERSIGHT" },
  "Executive Command": { rank: 80, classification: 5, canManageUsers: true, canEditSite: true, label: "EXECUTIVE COMMAND" },
  "Main Force Command": { rank: 70, classification: 5, canManageUsers: true, canEditSite: true, label: "MAIN FORCE COMMAND" },
  "High Command": { rank: 60, classification: 5, canManageUsers: true, canEditSite: false, label: "HIGH COMMAND" },
  "Supervisory Command": { rank: 50, classification: 4, canManageUsers: true, canEditSite: false, label: "SUPERVISORY COMMAND" },
  "Medium Command": { rank: 40, classification: 3, canManageUsers: true, canEditSite: false, label: "MEDIUM COMMAND" },
  "Low Command": { rank: 30, classification: 2, canManageUsers: false, canEditSite: false, label: "LOW COMMAND" },
  "Entry Command": { rank: 20, classification: 1, canManageUsers: false, canEditSite: false, label: "ENTRY COMMAND" },
  Member: { rank: 10, classification: 0, canManageUsers: false, canEditSite: false, label: "MEMBER" }
};

const classificationLabels = ["Public", "Public / Terminal", "Confidential", "Top Secret", "Ultra Top Secret", "Classified Full Access"];

const pages = ["Home", "About", "Divisions", "Operations", "Personnel", "Archives", "Terminal", "Recruitment", "Admin"];

const pageAccess = {
  Home: 0,
  About: 0,
  Recruitment: 0,
  Divisions: 2,
  Operations: 2,
  Personnel: 3,
  Archives: 4,
  Terminal: 1,
  Admin: 3
};

const defaultAccounts = [
  { username: "master", password: "master123", role: "Master", displayName: "P3 Master Administrator" },
  { username: "oversight", password: "oversight123", role: "Oversight", displayName: "Oversight Command" },
  { username: "executive", password: "executive123", role: "Executive Command", displayName: "Executive Command" },
  { username: "mainforce", password: "mainforce123", role: "Main Force Command", displayName: "Main Force Command" },
  { username: "highcommand", password: "high123", role: "High Command", displayName: "High Command Officer" },
  { username: "supervisor", password: "super123", role: "Supervisory Command", displayName: "Supervisory Command" },
  { username: "medium", password: "medium123", role: "Medium Command", displayName: "Medium Command" },
  { username: "low", password: "low123", role: "Low Command", displayName: "Low Command" },
  { username: "entry", password: "entry123", role: "Entry Command", displayName: "Entry Command" },
  { username: "member", password: "member123", role: "Member", displayName: "Member Account" }
];

const defaultContent = {
  homeTitle: "Private Security for a World That Was Never Meant to Know.",
  homeBody: "Platonic 3 is a covert military contractor operating under restricted agreements with the SCP Foundation, providing tactical containment support, security reinforcement, intelligence protection, and Project ANKH operational readiness.",
  aboutBody: "Platonic 3, also known as P3, is a high-tech private military contractor secretly embedded into anomalous defense operations. Publicly, P3 appears as a specialist security corporation. Internally, it functions as a rapid deployment force for classified containment breaches, Foundation security upgrades, and cross-agency special operations linked to Project ANKH.",
  recruitmentBody: "Applicants may apply for tactical security, intelligence analysis, engineering support, medical response, Foundation liaison duties, or ANKH field operations. All accepted personnel are subject to clearance screening and oath-bound confidentiality.",
  publicNotice: "Members may access public pages only. Entry Command and above may access the terminal. Command roles may access higher classified information according to their role authority."
};

const divisions = [
  { title: "P3 Security Division", icon: Shield, text: "Private military operations, asset protection, tactical response, breach suppression, and high-risk containment security.", status: "CONFIDENTIAL" },
  { title: "Foundation Liaison Office", icon: FileText, text: "Coordinates tasking, contracts, intelligence exchange, and operational compliance with SCP Foundation command authorities.", status: "CONFIDENTIAL" },
  { title: "Project ANKH Directorate", icon: Satellite, text: "Joint off-world and Earthside anomaly response framework connected to Stargate Command operations.", status: "ULTRA TOP SECRET" },
  { title: "Intelligence & Threat Analysis", icon: Database, text: "Maintains classified profiles on hostile groups, anomalous events, containment failures, and interdiction targets.", status: "TOP SECRET" }
];

const operations = ["Containment Site Reinforcement", "Anomalous Asset Escort", "Blacksite Security Deployment", "Off-World Threat Response", "Internal Breach Suppression", "Foundation Emergency Contract Activation"];
const personnel = [
  { name: "Agent Harris", role: "Foundation Bridge Operative", clearance: "Top Secret", tag: "Active" },
  { name: "Dr. Miller", role: "Senior Research Contact", clearance: "Ultra Top Secret", tag: "Protected" },
  { name: "Commander Vale", role: "P3 Tactical Command", clearance: "Classified Full Access", tag: "Active" },
  { name: "ANKH-7", role: "Off-World Response Cell", clearance: "Ultra Top Secret", tag: "Classified" }
];
const archive = [
  { code: "P3-001", title: "Initial Foundation Contract", type: "Historical Dossier" },
  { code: "P3-014", title: "Containment Breach Reinforcement", type: "Mission Report" },
  { code: "ANKH-003", title: "Joint Command Activation", type: "Directive" },
  { code: "SEC-022", title: "Blacksite Security Protocol", type: "Security Policy" }
];

export default function PlatonicThreeWebsite() {
  const [accounts, setAccounts] = useState(defaultAccounts);
  const [currentUser, setCurrentUser] = useState(null);
  const [page, setPage] = useState("Home");
  const [content, setContent] = useState(defaultContent);
  const [terminalInput, setTerminalInput] = useState("ACCESS P3-DATABASE");

  const userPower = currentUser ? roles[currentUser.role] : null;
  const canAccess = currentUser ? userPower.classification >= pageAccess[page] && (page !== "Admin" || userPower.canManageUsers || userPower.canEditSite) : false;

  const terminalResponse = useMemo(() => {
    if (terminalInput.toLowerCase().includes("ankh")) return "PROJECT ANKH NODE FOUND // ACCESS REQUIRES ULTRA TOP SECRET AUTHORITY";
    if (terminalInput.toLowerCase().includes("database")) return "P3 DATABASE ONLINE // ROLE-BASED ACCESS ENABLED";
    if (terminalInput.toLowerCase().includes("recruit")) return "RECRUITMENT REGISTRY OPEN // PUBLIC APPLICATION ROUTE AVAILABLE";
    return "COMMAND RECEIVED // AWAITING AUTHORIZED QUERY";
  }, [terminalInput]);

  if (!currentUser) return <AuthScreen accounts={accounts} setAccounts={setAccounts} setCurrentUser={setCurrentUser} />;

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100">
      <div className="sticky top-0 z-50 border-b border-cyan-400/20 bg-neutral-950/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 xl:flex-row xl:items-center xl:justify-between">
          <button onClick={() => setPage("Home")} className="flex items-center gap-3 text-left">
            <div className="rounded-2xl border border-cyan-400/40 bg-cyan-400/10 p-3 shadow-lg shadow-cyan-950"><Terminal className="h-7 w-7 text-cyan-300" /></div>
            <div><h1 className="text-xl font-bold tracking-[0.25em] text-cyan-200">PLATONIC 3</h1><p className="text-xs uppercase tracking-[0.3em] text-neutral-400">Secure Contractor Interface</p></div>
          </button>
          <div className="flex flex-wrap gap-2 text-sm text-neutral-300">
            {pages.map((item) => {
              const locked = userPower.classification < pageAccess[item] || (item === "Admin" && !userPower.canManageUsers && !userPower.canEditSite);
              return <button key={item} onClick={() => setPage(item)} className={`rounded-xl px-3 py-2 transition ${page === item ? "bg-cyan-300 text-neutral-950" : locked ? "text-neutral-600 hover:bg-red-950/30 hover:text-red-300" : "hover:bg-neutral-900 hover:text-cyan-300"}`}>{locked ? "🔒 " : ""}{item}</button>;
            })}
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-sm">
            <div><p className="font-semibold text-cyan-200">{currentUser.displayName}</p><p className="text-xs text-neutral-500">{roles[currentUser.role].label} // {classificationLabels[userPower.classification]}</p></div>
            <button onClick={() => { setCurrentUser(null); setPage("Home"); }} className="rounded-xl p-2 text-neutral-400 hover:bg-neutral-800 hover:text-red-300"><LogOut className="h-4 w-4" /></button>
          </div>
        </nav>
      </div>

      <motion.div key={page + canAccess} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        {!canAccess && <AccessDeniedPage page={page} required={classificationLabels[pageAccess[page]]} current={classificationLabels[userPower.classification]} />}
        {canAccess && page === "Home" && <HomePage setPage={setPage} content={content} currentUser={currentUser} />}
        {canAccess && page === "About" && <AboutPage content={content} />}
        {canAccess && page === "Divisions" && <DivisionsPage />}
        {canAccess && page === "Operations" && <OperationsPage />}
        {canAccess && page === "Personnel" && <PersonnelPage />}
        {canAccess && page === "Archives" && <ArchivesPage />}
        {canAccess && page === "Terminal" && <TerminalPage terminalInput={terminalInput} setTerminalInput={setTerminalInput} terminalResponse={terminalResponse} />}
        {canAccess && page === "Recruitment" && <RecruitmentPage content={content} />}
        {canAccess && page === "Admin" && <AdminPage accounts={accounts} setAccounts={setAccounts} currentUser={currentUser} content={content} setContent={setContent} />}
      </motion.div>

      <footer className="border-t border-neutral-900 px-6 py-8 text-center text-xs uppercase tracking-[0.25em] text-neutral-600">PLATONIC 3 // ROLE-BASED COMMAND ACCESS // PROJECT ANKH SECURE NODE</footer>
    </main>
  );
}

function AuthScreen({ accounts, setAccounts, setCurrentUser }) {
  const [mode, setMode] = useState("login");
  const [username, setUsername] = useState("master");
  const [password, setPassword] = useState("master123");
  const [displayName, setDisplayName] = useState("New Member");
  const [message, setMessage] = useState("Master login: master/master123. New accounts begin as Member.");

  function login() {
    const found = accounts.find((account) => account.username === username && account.password === password);
    if (!found) return setMessage("ACCESS DENIED // Invalid credentials");
    setCurrentUser(found);
  }
  function register() {
    if (!username.trim() || !password.trim() || !displayName.trim()) return setMessage("REGISTRATION FAILED // Complete all fields");
    if (accounts.some((account) => account.username === username)) return setMessage("REGISTRATION FAILED // Username already exists");
    const newAccount = { username, password, displayName, role: "Member" };
    setAccounts([...accounts, newAccount]);
    setCurrentUser(newAccount);
  }

  return <main className="min-h-screen bg-neutral-950 text-neutral-100"><div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.18),transparent_40%),linear-gradient(to_bottom,rgba(15,23,42,0.5),rgba(10,10,10,1))]" /><section className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-[1fr_0.9fr]"><div><div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm text-red-200"><AlertTriangle className="h-4 w-4" /> AUTHORIZED PERSONNEL ONLY</div><h1 className="text-5xl font-black leading-tight md:text-7xl">P3 Secure Access Gateway</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-300">Log in to access Platonic 3 systems. New users may create a Member account, but command staff must promote them before they can access classified material.</p><div className="mt-8 grid gap-4 md:grid-cols-3"><MiniAccessCard title="Member" text="Public pages only." /><MiniAccessCard title="Entry Command+" text="Terminal access granted." /><MiniAccessCard title="Command Staff" text="Classified access and user management." /></div></div><Card className="rounded-3xl border-cyan-400/20 bg-neutral-900/80 shadow-2xl shadow-cyan-950/40 backdrop-blur"><CardContent className="p-6"><div className="mb-6 flex items-center justify-between border-b border-neutral-800 pb-5"><div><p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Identity Verification</p><h2 className="text-3xl font-black text-cyan-200">{mode === "login" ? "Login" : "Create Account"}</h2></div><Lock className="h-8 w-8 text-cyan-300" /></div><div className="mb-5 grid grid-cols-2 gap-3"><button onClick={() => setMode("login")} className={`rounded-xl px-4 py-3 text-sm font-semibold ${mode === "login" ? "bg-cyan-300 text-neutral-950" : "bg-neutral-950 text-neutral-400"}`}>Login</button><button onClick={() => setMode("register")} className={`rounded-xl px-4 py-3 text-sm font-semibold ${mode === "register" ? "bg-cyan-300 text-neutral-950" : "bg-neutral-950 text-neutral-400"}`}>Register</button></div><div className="space-y-4">{mode === "register" && <AuthInput label="Display Name" value={displayName} setValue={setDisplayName} />}<AuthInput label="Username" value={username} setValue={setUsername} /><AuthInput label="Password" value={password} setValue={setPassword} type="password" /></div><p className={`mt-4 rounded-xl border px-4 py-3 text-sm ${message.includes("DENIED") || message.includes("FAILED") ? "border-red-400/30 bg-red-500/10 text-red-200" : "border-cyan-400/20 bg-cyan-400/10 text-cyan-200"}`}>{message}</p><Button onClick={mode === "login" ? login : register} className="mt-6 w-full rounded-2xl bg-cyan-300 py-6 text-neutral-950 hover:bg-cyan-200">{mode === "login" ? "Authenticate" : "Create Member Account"}</Button></CardContent></Card></section></main>;
}

function AdminPage({ accounts, setAccounts, currentUser, content, setContent }) {
  const power = roles[currentUser.role];
  function updateRole(username, role) { setAccounts(accounts.map((account) => account.username === username ? { ...account, role } : account)); }
  function updateContent(key, value) { setContent({ ...content, [key]: value }); }
  return <PageShell eyebrow="Administration" title="Master Control Panel"><div className="grid gap-8 lg:grid-cols-2"><Card className="rounded-3xl border-cyan-400/20 bg-neutral-950/80"><CardContent className="p-6"><div className="mb-6 flex items-center gap-3"><Users className="h-7 w-7 text-cyan-300" /><div><h3 className="text-2xl font-black">User Management</h3><p className="text-sm text-neutral-500">Promote or demote users by command role.</p></div></div>{!power.canManageUsers && <p className="text-red-300">You do not have user management authority.</p>}{power.canManageUsers && <div className="space-y-4">{accounts.map((account) => { const isSelf = account.username === currentUser.username; const cannotEditMaster = account.role === "Master" && currentUser.role !== "Master"; return <div key={account.username} className="rounded-2xl border border-neutral-800 bg-neutral-900 p-4"><div className="mb-3 flex items-center justify-between gap-3"><div><p className="font-bold text-cyan-200">{account.displayName}</p><p className="text-sm text-neutral-500">@{account.username}</p></div><span className="rounded-full border border-neutral-700 px-3 py-1 text-xs text-neutral-300">{account.role}</span></div><select disabled={isSelf || cannotEditMaster} value={account.role} onChange={(event) => updateRole(account.username, event.target.value)} className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-cyan-100 disabled:opacity-40">{Object.keys(roles).map((role) => <option key={role} value={role}>{role} — {classificationLabels[roles[role].classification]}</option>)}</select>{isSelf && <p className="mt-2 text-xs text-neutral-500">You cannot change your own role while logged in.</p>}{cannotEditMaster && <p className="mt-2 text-xs text-red-300">Only the master account can edit another master account.</p>}</div>; })}</div>}</CardContent></Card><Card className="rounded-3xl border-cyan-400/20 bg-neutral-950/80"><CardContent className="p-6"><div className="mb-6 flex items-center gap-3"><Edit3 className="h-7 w-7 text-cyan-300" /><div><h3 className="text-2xl font-black">Website Content Editor</h3><p className="text-sm text-neutral-500">Available to Master, Oversight, Executive Command, and Main Force Command.</p></div></div>{!power.canEditSite && <p className="text-red-300">Your role can manage users but cannot edit public website content.</p>}{power.canEditSite && <div className="space-y-4">{Object.entries(content).map(([key, value]) => <label key={key} className="block"><span className="mb-2 block text-sm font-semibold text-cyan-200">{key}</span><textarea value={value} onChange={(event) => updateContent(key, event.target.value)} className="min-h-24 w-full rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3 text-neutral-100 outline-none focus:border-cyan-300" /></label>)}</div>}</CardContent></Card></div></PageShell>;
}

function AuthInput({ label, value, setValue, type = "text" }) { return <label className="block"><span className="mb-2 block text-sm text-neutral-400">{label}</span><input type={type} value={value} onChange={(event) => setValue(event.target.value)} className="w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-cyan-100 outline-none focus:border-cyan-300" /></label>; }
function MiniAccessCard({ title, text }) { return <div className="rounded-2xl border border-neutral-800 bg-neutral-900/70 p-4"><p className="font-bold text-cyan-200">{title}</p><p className="mt-1 text-sm text-neutral-400">{text}</p></div>; }
function AccessDeniedPage({ page, required, current }) { return <PageShell eyebrow="Access Denied" title="Restricted Page"><Card className="rounded-3xl border-red-400/30 bg-red-950/20"><CardContent className="p-8"><AlertTriangle className="mb-5 h-12 w-12 text-red-300" /><h3 className="text-2xl font-black text-red-200">You do not have permission to access {page}.</h3><p className="mt-4 text-neutral-300">Required access: {required}. Your access: {current}.</p><p className="mt-2 text-neutral-500">Request promotion from authorized command staff.</p></CardContent></Card></PageShell>; }
function HomePage({ setPage, content, currentUser }) { return <section className="relative overflow-hidden border-b border-cyan-400/20"><div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.18),transparent_40%),linear-gradient(to_bottom,rgba(15,23,42,0.5),rgba(10,10,10,1))]" /><div className="relative mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"><div><div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-500/10 px-4 py-2 text-sm text-red-200"><AlertTriangle className="h-4 w-4" /> CLASSIFIED ACCESS ONLY</div><h2 className="max-w-4xl text-5xl font-black leading-tight tracking-tight md:text-7xl">{content.homeTitle}</h2><p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-300">Welcome, {currentUser.displayName}. {content.homeBody}</p><p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-500">{content.publicNotice}</p><div className="mt-8 flex flex-wrap gap-4"><Button onClick={() => setPage("Terminal")} className="rounded-2xl bg-cyan-300 px-6 py-6 text-neutral-950 hover:bg-cyan-200">Access Terminal <ChevronRight className="ml-2 h-4 w-4" /></Button><Button onClick={() => setPage("About")} variant="outline" className="rounded-2xl border-neutral-700 px-6 py-6 text-neutral-100 hover:bg-neutral-900">View Dossier</Button></div></div><Card className="rounded-3xl border-cyan-400/20 bg-neutral-900/70 shadow-2xl shadow-cyan-950/40 backdrop-blur"><CardContent className="p-6"><div className="mb-5 flex items-center justify-between border-b border-neutral-800 pb-4"><div><p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Operator Status</p><h3 className="text-2xl font-bold text-cyan-200">Secure Session Active</h3></div><Lock className="h-7 w-7 text-cyan-300" /></div><div className="space-y-4 text-sm"><StatusRow label="Command Role" value={roles[currentUser.role].label} /><StatusRow label="Classification" value={classificationLabels[roles[currentUser.role].classification]} /><StatusRow label="Foundation Link" value="ENCRYPTED" /><StatusRow label="Containment Alerts" value="2 ACTIVE" warning /></div></CardContent></Card></div></section>; }
function AboutPage({ content }) { return <PageShell eyebrow="Mission Brief" title="What is Platonic 3?"><div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]"><div className="space-y-5 text-lg leading-8 text-neutral-300"><p>{content.aboutBody}</p><p>P3 was selected because of its loyalty, discretion, and capability to operate where ordinary forces cannot.</p></div><div className="grid gap-5"><InfoCard icon={Eye} title="Public Mask" text="A specialist security and risk-management corporation." /><InfoCard icon={Globe2} title="Hidden Network" text="Sealed contracts, covert alliances, and classified emergency powers." /><InfoCard icon={BadgeCheck} title="Oath Bound" text="Strict confidentiality, loyalty, and operational discipline." /></div></div></PageShell>; }
function DivisionsPage() { return <PageShell eyebrow="Confidential" title="Operational Divisions"><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{divisions.map((division) => { const Icon = division.icon; return <Card key={division.title} className="rounded-3xl border-neutral-800 bg-neutral-950/80 transition hover:border-cyan-400/40"><CardContent className="p-6"><div className="mb-5 flex items-center justify-between"><Icon className="h-9 w-9 text-cyan-300" /><span className="rounded-full border border-neutral-800 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-neutral-400">{division.status}</span></div><h3 className="text-xl font-bold text-neutral-100">{division.title}</h3><p className="mt-3 text-sm leading-6 text-neutral-400">{division.text}</p></CardContent></Card>; })}</div></PageShell>; }
function OperationsPage() { return <PageShell eyebrow="Confidential" title="Operation Types"><div className="grid gap-10 lg:grid-cols-2 lg:items-start"><p className="text-lg leading-8 text-neutral-300">P3 is designed for crisis response, classified escorts, blacksite protection, and joint Foundation/ANKH emergency deployments.</p><div className="space-y-3">{operations.map((operation, index) => <div key={operation} className="flex items-center justify-between rounded-2xl border border-neutral-800 bg-neutral-900/50 px-5 py-4"><div className="flex items-center gap-4"><Radio className="h-5 w-5 text-cyan-300" /><span className="font-semibold">{operation}</span></div><span className="text-xs text-neutral-500">OP-{String(index + 1).padStart(3, "0")}</span></div>)}</div></div></PageShell>; }
function PersonnelPage() { return <PageShell eyebrow="Top Secret" title="Restricted Personnel Index"><div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{personnel.map((person) => <Card key={person.name} className="rounded-3xl border-neutral-800 bg-neutral-950/80"><CardContent className="p-6"><Fingerprint className="mb-5 h-8 w-8 text-cyan-300" /><h3 className="text-xl font-bold">{person.name}</h3><p className="mt-2 text-sm text-neutral-400">{person.role}</p><div className="mt-5 flex items-center justify-between text-xs"><span className="text-neutral-500">{person.clearance}</span><span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-cyan-200">{person.tag}</span></div></CardContent></Card>)}</div></PageShell>; }
function ArchivesPage() { return <PageShell eyebrow="Ultra Top Secret" title="Classified Records"><div className="overflow-hidden rounded-3xl border border-neutral-800">{archive.map((item, index) => <div key={item.code} className={`grid gap-4 px-6 py-5 md:grid-cols-[0.3fr_1fr_0.5fr_0.2fr] ${index !== archive.length - 1 ? "border-b border-neutral-800" : ""}`}><span className="font-mono text-cyan-300">{item.code}</span><span className="font-semibold">{item.title}</span><span className="text-neutral-400">{item.type}</span><FileSearch className="h-5 w-5 text-neutral-500" /></div>)}</div></PageShell>; }
function TerminalPage({ terminalInput, setTerminalInput, terminalResponse }) { return <PageShell eyebrow="Entry Command+" title="Interactive Command Node"><div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center"><p className="leading-7 text-neutral-300">The terminal is available to Entry Command and above. Members cannot access this system.</p><Card className="rounded-3xl border-cyan-400/20 bg-neutral-950 shadow-2xl shadow-cyan-950/30"><CardContent className="p-6 font-mono text-sm"><div className="mb-4 flex items-center gap-2 text-cyan-300"><Zap className="h-4 w-4" /> P3 TERMINAL // SESSION 774-A</div><div className="rounded-2xl border border-neutral-800 bg-black p-4"><p className="text-neutral-500">Type a command: try ANKH, DATABASE, or RECRUIT</p><input value={terminalInput} onChange={(event) => setTerminalInput(event.target.value)} className="mt-4 w-full rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-cyan-200 outline-none focus:border-cyan-300" /><p className="mt-4 text-cyan-200">&gt; {terminalResponse}</p></div></CardContent></Card></div></PageShell>; }
function RecruitmentPage({ content }) { return <PageShell eyebrow="Public" title="Join the Contractor Registry"><Card className="rounded-3xl border-cyan-400/20 bg-neutral-950/80 shadow-2xl shadow-cyan-950/30"><CardContent className="grid gap-8 p-8 lg:grid-cols-[1fr_0.8fr] lg:items-center"><div><p className="text-neutral-300 leading-7">{content.recruitmentBody}</p></div><div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-5"><p className="mb-4 text-sm uppercase tracking-[0.25em] text-neutral-500">Application Status</p><div className="space-y-3 text-sm"><StatusRow label="Tactical Operators" value="OPEN" /><StatusRow label="Researchers" value="LIMITED" /><StatusRow label="ANKH Specialists" value="RESTRICTED" warning /></div><Button className="mt-6 w-full rounded-2xl bg-cyan-300 py-6 text-neutral-950 hover:bg-cyan-200"><UserCheck className="mr-2 h-4 w-4" /> Begin Application</Button></div></CardContent></Card></PageShell>; }
function PageShell({ eyebrow, title, children }) { return <section className="mx-auto min-h-[72vh] max-w-7xl px-6 py-20"><p className="text-sm uppercase tracking-[0.35em] text-cyan-300">{eyebrow}</p><h2 className="mt-3 mb-10 text-4xl font-black md:text-5xl">{title}</h2>{children}</section>; }
function StatusRow({ label, value, warning = false }) { return <div className="flex items-center justify-between rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3"><span className="text-neutral-500">{label}</span><span className={warning ? "font-bold text-red-300" : "font-bold text-cyan-200"}>{value}</span></div>; }
function InfoCard({ icon: Icon, title, text }) { return <Card className="rounded-3xl border-neutral-800 bg-neutral-900/60"><CardContent className="p-6"><Icon className="mb-5 h-8 w-8 text-cyan-300" /><h3 className="text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-6 text-neutral-400">{text}</p></CardContent></Card>; }