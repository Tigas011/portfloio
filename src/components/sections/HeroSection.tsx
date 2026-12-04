import { ArrowUpRight } from "lucide-react";

export function HeroSection() {
  return (
    <section id="top" aria-labelledby="intro-title" className="byline">
      <h1 id="intro-title">Thiago Souza<br /><i>de Almeida</i></h1>
      <p className="byline-role">Analista de Suporte N2 · Guarulhos, SP</p>
      <p className="byline-note">Comecei no helpdesk da Inside. Hoje investigo incidentes de rede e escrevo scripts para automatizar tarefas no Microsoft 365 e no Google Workspace.</p>
      <a href="/docs/curriculo.pdf" target="_blank" rel="noopener noreferrer">Currículo (PDF) <ArrowUpRight size={16} aria-hidden="true" /></a>
    </section>
  );
}
