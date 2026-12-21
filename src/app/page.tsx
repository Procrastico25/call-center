import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Globe2, MonitorUp, ShieldCheck, Video, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <main className="landing">
      <nav className="topbar wrap">
        <Link href="/" className="brand"><span className="brand-mark"><Video size={21}/></span> TOOLINE<span className="brand-light">CALL</span></Link>
        <div className="navlinks"><a href="#funcionalidades">Funcionalidades</a><a href="#empresas">Para empresas</a><a href="#idiomas">Idiomas</a></div>
        <div className="nav-actions"><Link className="text-link" href="/login">Entrar</Link><Link className="button button-small" href="/dashboard">Aceder à plataforma <ArrowRight size={16}/></Link></div>
      </nav>

      <section className="hero wrap">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> COMUNICAÇÃO EMPRESARIAL, SEM FRONTEIRAS</div>
          <h1>As melhores conversas<br/>fazem <span>grandes negócios.</span></h1>
          <p className="hero-lead">Reúna equipas, clientes e parceiros num espaço de comunicação simples, seguro e preparado para o trabalho moderno.</p>
          <div className="hero-actions"><Link className="button" href="/dashboard"><Video size={18}/> Começar uma reunião</Link><a className="button button-outline" href="#funcionalidades">Conhecer a plataforma</a></div>
          <div className="trust-row"><span><ShieldCheck size={16}/> Controlo empresarial</span><span><Globe2 size={16}/> PT · EN · FR</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-glow"/>
          <div className="meeting-window">
            <div className="meeting-head"><div><span className="live-dot"/> Pré-visualização da reunião</div><span className="tiny-pill">TOOLINECALL MEET</span></div>
            <div className="video-grid">
              <div className="video-tile tile-one"><div className="avatar avatar-blue">AM</div><span>André Manuel</span></div>
              <div className="video-tile tile-two"><div className="avatar avatar-violet">SC</div><span>Sofia Costa</span></div>
              <div className="video-tile tile-three"><div className="avatar avatar-cyan">JM</div><span>João Miguel</span></div>
              <div className="video-tile tile-four"><div className="avatar avatar-dark">+3</div><span>Mais participantes</span></div>
            </div>
            <div className="meeting-controls"><span className="control muted">◖</span><span className="control muted">⌕</span><span className="control hangup">×</span><span className="control muted">▣</span><span className="control muted">•••</span></div>
          </div>
          <div className="floating-card"><span className="float-icon"><Users size={17}/></span><div><strong>Equipas conectadas</strong><small>Colaboração num só lugar</small></div><Check size={17} className="check-icon"/></div>
        </div>
      </section>

      <section className="metrics wrap"><div><strong>01</strong><span>Reuniões simples</span></div><div><strong>02</strong><span>Equipas organizadas</span></div><div><strong>03</strong><span>Empresas conectadas</span></div><div><strong>04</strong><span>Uma experiência global</span></div></section>

      <section id="funcionalidades" className="features-section wrap">
        <div className="section-heading"><div className="eyebrow">UM ESPAÇO DE TRABALHO CONECTADO</div><h2>Tudo o que a sua equipa<br/>precisa para colaborar.</h2><p>Uma base única para reuniões, planeamento e comunicação entre pessoas.</p></div>
        <div className="feature-grid">
          <article className="feature-card"><span className="feature-icon"><Video/></span><h3>Videochamadas</h3><p>Reuniões individuais e em grupo, com controlos claros e experiência intuitiva.</p></article>
          <article className="feature-card"><span className="feature-icon"><CalendarDays/></span><h3>Agendamento</h3><p>Organize encontros, convide participantes e acompanhe a sua agenda.</p></article>
          <article className="feature-card"><span className="feature-icon"><Users/></span><h3>Gestão de equipas</h3><p>Organizações, departamentos e permissões preparados para crescer.</p></article>
          <article className="feature-card"><span className="feature-icon"><MonitorUp/></span><h3>Partilha de ecrã</h3><p>Apresente ideias, documentos e trabalho durante as reuniões.</p></article>
          <article className="feature-card"><span className="feature-icon"><ShieldCheck/></span><h3>Privacidade</h3><p>Estrutura orientada a acessos controlados e separação entre empresas.</p></article>
          <article className="feature-card"><span className="feature-icon"><Zap/></span><h3>Planos flexíveis</h3><p>Comece gratuitamente e evolua para funcionalidades empresariais.</p></article>
        </div>
      </section>

      <section id="empresas" className="business-band wrap"><div><div className="eyebrow">FEITA PARA O TRABALHO EM EQUIPA</div><h2>Uma ligação melhor<br/>começa aqui.</h2><p>Da primeira reunião à colaboração entre departamentos, a TOOLINECALL acompanha o crescimento da sua organização.</p></div><Link href="/dashboard" className="button button-white">Explorar dashboard <ArrowRight size={17}/></Link></section>
      <footer id="idiomas" className="footer wrap"><Link href="/" className="brand"><span className="brand-mark"><Video size={18}/></span> TOOLINE<span className="brand-light">CALL</span></Link><span>© 2026 TOOLINECALL. Uma solução TOOLINE.</span><span>Português · English · Français</span></footer>
    </main>
  );
}
