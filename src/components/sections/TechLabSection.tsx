import { SafeTerminal } from "@/components/interactive/SafeTerminal";
import { terminalCommands } from "@/data/terminalCommands";

export function TechLabSection() {
  return (
    <section id="tech-lab" className="shell-lab" aria-labelledby="lab-title">
      <div>
        <h2 id="lab-title">Meu perfil pelo terminal</h2>
        <p>Digite <code>help</code> ou use os atalhos do terminal.</p>
        <dl>
          {terminalCommands.map(({ command, label }) => (
            <div key={command}>
              <dt><code>{command}</code></dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="min-w-0"><SafeTerminal /></div>
    </section>
  );
}
