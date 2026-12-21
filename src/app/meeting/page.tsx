"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Video, Copy, Users, ShieldCheck, Clock3 } from "lucide-react";

export default function MeetingPage() {
  const [roomName, setRoomName] = useState("Reunião da equipa");
  const [copied, setCopied] = useState(false);
  const roomCode = "TC-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  async function copyCode() {
    try { await navigator.clipboard.writeText(roomCode); setCopied(true); }
    catch { setCopied(false); }
  }
  return <main className="meeting-page"><header className="meeting-nav"><Link href="/" className="brand"><span className="brand-mark"><Video size={20}/></span> TOOLINE<span className="brand-light">CALL</span></Link><Link href="/dashboard" className="back-link"><ArrowLeft size={16}/> Voltar ao dashboard</Link></header>
    <section className="create-card"><div className="create-symbol"><Video size={27}/></div><div className="eyebrow">TOOLINECALL MEET</div><h1>Prepare a sua reunião</h1><p>Crie uma sala e prepare-se para convidar os participantes.</p>
      <label htmlFor="room">Nome da reunião</label><input id="room" value={roomName} onChange={e=>setRoomName(e.target.value)} maxLength={80}/>
      <div className="room-code"><div><small>CÓDIGO DEMONSTRATIVO DA SALA</small><strong>{roomCode}</strong></div><button onClick={copyCode} className="copy-button"><Copy size={16}/>{copied ? "Copiado" : "Copiar"}</button></div>
      <button className="button full-button" disabled={!roomName.trim()} onClick={()=>alert("A interface da sala será ligada ao serviço WebRTC na próxima etapa. Esta versão ainda não transmite áudio ou vídeo.")}><Video size={18}/> Continuar para a reunião</button>
      <div className="meeting-facts"><span><Users size={15}/> Sala preparada para participantes</span><span><ShieldCheck size={15}/> Acesso a configurar</span><span><Clock3 size={15}/> Sessão demonstrativa</span></div>
      <div className="demo-warning">Pré-versão: o código é gerado no navegador e ainda não cria uma sala real no servidor. A integração de sinalização, autenticação e WebRTC será implementada na próxima fase.</div>
    </section>
  </main>;
}
