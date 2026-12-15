// The front, top and side share an oblique projection. Keep the keyboard
// on the same desk plane as the computer base.
export function Workstation() {
  return (
    <svg viewBox="0 0 620 530" className="workstation" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <pattern id="hatch" patternUnits="userSpaceOnUse" width="5" height="5">
          <path d="M0 5 5 0" strokeWidth=".8" />
        </pattern>
        <pattern id="screen-lines" patternUnits="userSpaceOnUse" width="4" height="4">
          <path d="M0 0h4" stroke="var(--mint)" strokeWidth="1" opacity=".28" />
        </pattern>
      </defs>
      <g className="dial" opacity=".35" strokeWidth="1">
        <circle cx="321" cy="251" r="236" strokeDasharray="1 6" />
        <circle cx="321" cy="251" r="215" strokeDasharray="245 56 325 52" />
        {Array.from({ length: 48 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 7.5} 321 251)`}
            d={i % 6 === 0 ? "M321 2v26" : "M321 11v8"} />
        ))}
      </g>
      <path fill="url(#hatch)" stroke="none" d="M38 379 279 242 600 348 346 496Z" opacity=".5" />
      <g strokeWidth="3">
        <path d="M425 273c95 32 48-100 130-68s67-68 127-51h540" />
        <path stroke="var(--signal)" d="M430 286c103 35 60-99 125-69s82-51 135-47h550" />
        <path d="M410 343c90 29 75-34 130-16s45 62 9 76l-76 31" />
        <path d="M159 282c-111-36-96 24-50 43l45 16" />
      </g>
      <g transform="translate(150 88)">
        <path fill="var(--shade)" d="M0 181 128 110 374 196 374 254 246 325 0 239Z" />
        <path fill="var(--paper)" d="M0 181 128 110 374 196 246 267Z" />
        <g transform="skewY(19.29)">
          <rect y="181" width="246" height="58" rx="4" fill="var(--paper)" />
          <path d="M9 188h228v42H9z" strokeWidth="1" />
          <rect x="122" y="203" width="100" height="6" fill="currentColor" />
          <path d="M200 216h22M23 202h37m-37 5h37m-37 5h37" />
          <circle cx="89" cy="208" r="5" fill="var(--signal)" />
        </g>
        <path d="M246 267 374 196M246 267v58" />
        <path fill="var(--shade)" d="m63 186 26-36 105 37 18 52-28 15-135-47Z" />
        <path fill="var(--paper)" d="M49 207 64 170 177 210 184 254Z" />
        <path fill="var(--shade)" d="m12 0 110-61 218 76 3 150-109 78Z" />
        <path fill="var(--paper)" d="M12 0 122-61 340 15 234 78Z" />
        <path d="m234 78 106-63M255 65v163" />
        <g transform="matrix(1 -.57 0 1 271 76)" strokeWidth="3">
          {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${i * 5} 0v46`} />)}
          <path d="M0 114h51m-51 6h51m-51 6h51" />
        </g>
        <g transform="skewY(19.29)">
          <rect x="8" y="-4" width="227" height="175" rx="9" fill="var(--paper)" />
          <rect x="19" y="6" width="205" height="137" rx="14" fill="var(--shade)" />
          <rect x="29" y="13" width="185" height="123" rx="17" fill="var(--ink)" />
          <rect x="29" y="13" width="185" height="123" rx="17" fill="url(#screen-lines)" />
          <g stroke="none" fill="var(--mint)" fontFamily="monospace" fontSize="16">
            <text className="boot-command" x="46" y="55">$ whoami</text>
            <text className="boot-result" x="46" y="80">thiago</text>
            <text className="boot-result" x="46" y="109">$</text>
            <rect x="65" y="96" width="10" height="15" className="prompt-cursor" />
          </g>
          <path d="M25 157h27m132 0h15" />
          <circle cx="213" cy="157" r="5" fill="var(--signal)" />
        </g>
      </g>
      <path d="m31 396 95-53 260 91v14l-96 54-259-91Z" fill="var(--shade)" />
      <path d="m31 396 95-53 260 91-96 54Z" fill="var(--paper)" />
      <path d="M290 488v14" />
      <g transform="matrix(1 .35 -1 .56 130 352)" strokeWidth="1.3">
        {Array.from({ length: 5 }, (_, row) => (
          <g key={row} transform={`translate(0 ${row * 16})`}>
            {Array.from({ length: 14 }, (_, col) => {
              if (row === 4 && col > 2 && col < 11) return null;
              return <rect key={col} x={col * 17} width={row === 4 && col === 2 ? 151 : 15}
                height="14" rx="2" fill={row === 0 && col === 0 ? "var(--signal)" : "var(--shade)"} />;
            })}
          </g>
        ))}
      </g>
      <path fill="var(--paper)" d="M483 416c-13-6-28-5-40 3l-37 23c-26 19 19 36 43 21l39-24q17-15-5-23Z" />
      <path d="m425 430 42 15m-21-8 28-18" />
    </svg>
  );
}
