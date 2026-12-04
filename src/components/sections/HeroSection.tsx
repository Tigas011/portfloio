import { ArrowDown, ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section id="top" aria-labelledby="intro-title" className="intro-sheet">
      <div className="intro-layout">
        <div>
          <p className="intro-role">Analista de Suporte N2 · Guarulhos, SP</p>
          <h1 id="intro-title">Thiago Souza<br /><i>de Almeida</i></h1>
        </div>
        <div className="intro-note">
          <p>Comecei no helpdesk da Inside. Hoje investigo incidentes de rede e escrevo scripts para automatizar tarefas no Microsoft 365 e no Google Workspace.</p>
          <a className="intro-action" href="#drive-audit">Explorar a auditoria do Drive <ArrowDown size={18} aria-hidden="true" /></a>
          <a className="intro-resume" href="/docs/curriculo.pdf" target="_blank" rel="noopener noreferrer">Currículo (PDF) <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
