import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Workstation } from "@/components/interactive/Workstation";

export function HeroSection() {
  return (
    <section id="top" aria-labelledby="intro-title" className="byline">
      <div className="signature">
        <p className="byline-role">Suporte N2 · Infraestrutura e automação</p>
        <h1 id="intro-title">Thiago Souza<br /><i>de Almeida</i></h1>
        <p className="byline-note">
          Na Inside, investigo falhas de rede e escrevo
          scripts para automatizar rotinas no Microsoft 365 e no Google Workspace.
        </p>
        <div className="byline-links">
          <a href="#drive-audit">Ver projetos <ArrowDown size={18} aria-hidden="true" /></a>
          <a href="/docs/curriculo.pdf" target="_blank" rel="noopener noreferrer">
            Currículo (PDF) <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <a className="machine-link" href="#tech-lab" aria-label="Explorar o terminal interativo">
        <Workstation />
      </a>
    </section>
  );
}
