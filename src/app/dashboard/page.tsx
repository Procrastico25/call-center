"use client";
import Link from "next/link";
import { useState } from "react";
import { Video, LayoutDashboard, CalendarDays, Users, MessageSquare, Settings, Bell, Plus, Search, Clock3, ArrowUpRight, MoreHorizontal, Globe2 } from "lucide-react";

export default function Dashboard() {
  const [language, setLanguage] = useState("PT");
  const [showNotice, setShowNotice] = useState(true);
  return <main className="app-shell">
    <aside className="sidebar">
      <Link href="/" className="brand side-brand"><span className="brand-mark"><Video size={20}/></span><span>TOOLINE<span className="brand-light">CALL</span></span></Link>
      <div className="workspace"><div className="workspace-avatar">T</div><div><b>Tooline Workspace</b><small>Plano de demonstração</small></div><MoreHorizontal size={17}/></div>
      <div className="side-label">ESPAÇO DE TRABALHO</div>
      <Link className="side-item active" href="/dashboard"><LayoutDashboard size={18}/> Visão geral</Link>
      <Link className="side-item" href="/meeting"><Video size={18}/> Reuniões</Link>
      <a className="side-item" href="#"><CalendarDays size={18}/> Calendário</a>
      <a className="side-item" href="#"><Users size={18}/> Equipas</a>
      <a className="side-item" href="#"><MessageSquare size={18}/> Mensagens <span className="side-count">2</span></a>
      <div className="side-label side-label-bottom">PREFERÊNCIAS</div>
      <a className="side-item" href="#"><Settings size={18}/> Definições</a>
      <div className="sidebar-bottom"><div className="profile-avatar">LM</div><div><b>Leandro Manuel</b><small>Administrador demo</small></div><MoreHorizontal size={17}/></div>
    </aside>
    <section className="dash-main">
      <header className="dash-top"><div className="crumb">Workspace <span>/</span> Visão geral</div><div className="top-tools"><button className="icon-button" aria-label="Notificações"><Bell size={18}/><i/></button><select value={language} onChange={e=>setLanguage(e.target.value)} aria-label="Idioma"><option>PT</option><option>EN</option><option>FR</option></select><div className="profile-avatar small">LM</div></div></header>
      <div className="dash-content">
        <div className="welcome-row"><div><div className="eyebrow">QUARTA-FEIRA, 10 DE DEZEMBRO</div><h1>Bom dia, Leandro <span>✦</span></h1><p>Veja o que está a acontecer no seu espaço de trabalho.</p></div><Link href="/meeting" className="button"><Plus size={18}/> Nova reunião</Link></div>
        {showNotice && <div className="notice"><div className="notice-icon"><Globe2 size={19}/></div><div><b>Bem-vindo à primeira versão da TOOLINECALL</b><p>Este dashboard contém dados demonstrativos. Ligue o Supabase para activar contas e dados reais.</p></div><button onClick={()=>setShowNotice(false)} aria-label="Fechar aviso">×</button></div>}
        <div className="stat-grid"><div className="stat-card"><div className="stat-top"><span>Reuniões este mês</span><Video size={18}/></div><strong>12</strong><small className="positive">Dados de demonstração</small></div><div className="stat-card"><div className="stat-top"><span>Tempo em reuniões</span><Clock3 size={18}/></div><strong>08h 35m</strong><small>Tempo acumulado fictício</small></div><div className="stat-card"><div className="stat-top"><span>Membros da equipa</span><Users size={18}/></div><strong>08</strong><small>Equipa demonstrativa</small></div></div>
        <div className="dash-columns"><section className="panel"><div className="panel-heading"><div><h2>Próximas reuniões</h2><p>Os seus encontros agendados</p></div><a href="#">Ver calendário <ArrowUpRight size={14}/></a></div><div className="empty-state"><div className="empty-icon"><CalendarDays size={25}/></div><b>Ainda não existem reuniões agendadas</b><p>Crie uma reunião e convide a sua equipa.</p><Link href="/meeting" className="button button-small"><Plus size={15}/> Criar reunião</Link></div></section>
        <section className="panel activity-panel"><div className="panel-heading"><div><h2>Acesso rápido</h2><p>Comece por aqui</p></div></div><Link href="/meeting" className="quick-link"><span className="quick-icon"><Video size={18}/></span><span><b>Iniciar reunião</b><small>Crie uma sala instantânea</small></span><ArrowUpRight size={16}/></Link><a href="#" className="quick-link"><span className="quick-icon"><Users size={18}/></span><span><b>Convidar equipa</b><small>Disponível após configurar contas</small></span><ArrowUpRight size={16}/></a><a href="#" className="quick-link"><span className="quick-icon"><Search size={18}/></span><span><b>Explorar funcionalidades</b><small>Conheça o espaço de trabalho</small></span><ArrowUpRight size={16}/></a></section></div>
        <div className="dash-footer">TOOLINECALL V1 · AMBIENTE DE DESENVOLVIMENTO <span>Construído para ligar equipas.</span></div>
      </div>
    </section>
  </main>;
}
