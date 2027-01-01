"use client";

import { useEffect, useState } from "react";
import { Activity, ArrowUpRight, Bell, BriefcaseBusiness, CheckCircle2, ChevronDown, CircleHelp, Command, Inbox, LayoutDashboard, Search, Send, Settings2, ShieldCheck, Users, Zap } from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL;

type Health = "checking" | "online" | "offline";

export default function Home() {
  const [health, setHealth] = useState<Health>("checking");
  const [apiMessage, setApiMessage] = useState("Checking backend connection");
  const [tab, setTab] = useState("Overview");

  useEffect(() => {
    if (!API) { setHealth("offline"); setApiMessage("Backend URL not configured"); return; }
    fetch(`${API.replace(/\/$/, "")}/health`)
      .then(r => { if (!r.ok) throw new Error("Backend returned an error"); return r.json(); })
      .then(d => { setHealth("online"); setApiMessage(d.status === "ok" ? "Backend connected" : "Backend responded"); })
      .catch(() => { setHealth("offline"); setApiMessage("Backend unreachable"); });
  }, []);

  const nav = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "Prospects", icon: Users },
    { label: "Research", icon: Search },
    { label: "Outreach", icon: Send },
    { label: "Inbox", icon: Inbox },
    { label: "Founder handoff", icon: BriefcaseBusiness }
  ];

  return <main className="shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Command size={19}/></div><span>freelance<span className="brand-accent">OS</span></span></div>
      <div className="workspace"><div className="workspace-avatar">S</div><div><b>Sehej Sharma</b><small>Founder workspace</small></div><ChevronDown size={15}/></div>
      <div className="nav-label">WORKSPACE</div>
      <nav>{nav.map(({label, icon: Icon}) => <button key={label} className={tab === label ? "nav-item active" : "nav-item"} onClick={() => setTab(label)}><Icon size={17}/>{label}{label === "Founder handoff" && <span className="nav-count">0</span>}</button>)}</nav>
      <div className="sidebar-bottom"><button className="nav-item"><Settings2 size={17}/>Settings</button><div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><b>Need a hand?</b><p>Your sales workspace, without the busywork.</p><a href="mailto:support@freelanceos.app">Contact support <ArrowUpRight size={13}/></a></div><div className="profile"><div className="profile-avatar">SS</div><div><b>Sehej Sharma</b><small>Administrator</small></div><ChevronDown size={15}/></div></div>
    </aside>
    <section className="main">
      <header className="topbar"><div className="crumb">Workspace <span>/</span> {tab}</div><div className="top-actions"><div className="connection"><span className={health === "online" ? "dot online" : "dot"} />{apiMessage}</div><button className="icon-btn" aria-label="Notifications"><Bell size={18}/></button><div className="top-avatar">SS</div></div></header>
      <div className="content">
        <div className="welcome-row"><div><div className="eyebrow">FRIDAY, JANUARY 1, 2027</div><h1>{tab === "Overview" ? "Your sales command centre." : tab}</h1><p className="subhead">Build relationships. Find opportunities. Keep every conversation moving.</p></div><button className="primary" onClick={() => setTab("Prospects")}><Zap size={16}/> Explore prospects</button></div>
        <div className="status-banner"><div className="status-icon"><ShieldCheck size={19}/></div><div><b>Human approval is enabled</b><p>Outreach stays in draft until you approve it. Pricing and delivery commitments always remain yours.</p></div><span className="safe-pill">SAFE MODE ON</span></div>
        <div className="section-heading"><div><h2>Pipeline snapshot</h2><p>Your sales activity at a glance</p></div><button className="period">Last 30 days <ChevronDown size={14}/></button></div>
        <div className="metrics">
          {[["Total prospects","0","No prospects added",Users],["Researched","0","Ready for review",Search],["Outreach drafts","0","Awaiting your approval",Send],["Qualified leads","0","Founder handoff queue",CheckCircle2]].map(([label,value,desc,Icon]: any) => <div className="metric" key={label}><div className="metric-top"><span>{label}</span><Icon size={17}/></div><strong>{value}</strong><small>{desc}</small></div>)}
        </div>
        <div className="lower-grid"><div className="panel pipeline"><div className="panel-head"><div><h3>Pipeline activity</h3><p>Prospects move through your sales workflow</p></div><button className="more">•••</button></div><div className="empty-state"><div className="empty-art"><Activity size={25}/></div><b>Your pipeline starts here</b><p>Add your first prospect to begin researching opportunities and preparing personalised outreach.</p><button className="outline" onClick={() => setTab("Prospects")}>Go to prospects <ArrowUpRight size={15}/></button></div></div>
          <div className="panel activity"><div className="panel-head"><div><h3>Founder handoff</h3><p>Qualified opportunities needing you</p></div><span className="count-badge">0</span></div><div className="handoff-empty"><div className="handoff-icon"><BriefcaseBusiness size={21}/></div><b>All clear for now</b><p>When a prospect replies and confirms a relevant need, they’ll appear here with their qualification details.</p></div></div></div>
        <footer><span>FreelanceOS <span className="muted">v0.1.0</span></span><span><span className={health === "online" ? "dot online" : "dot"}/>{apiMessage}</span></footer>
      </div>
    </section>
  </main>;
}
