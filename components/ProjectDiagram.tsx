export function ProjectDiagram({ projectId }: { projectId: string }) {
  if (projectId === "akfd-erp") {
    return (
      <svg viewBox="0 0 220 96" className="h-24 w-full border border-border bg-background" aria-hidden="true">
        <line x1="70" y1="48" x2="150" y2="48" stroke="#0a0a0a" strokeWidth="1.4" strokeDasharray="3 3" />
        <rect x="24" y="28" width="52" height="40" fill="#0a0a0a" />
        <text x="50" y="51" textAnchor="middle" fill="#ffffff" fontSize="9" fontFamily="monospace">ERP</text>
        <circle cx="110" cy="48" r="10" fill="#ff3b00" />
        <text x="110" y="51" textAnchor="middle" fill="#ffffff" fontSize="7" fontFamily="monospace">SYNC</text>
        <rect x="144" y="28" width="52" height="40" fill="#ffffff" stroke="#0a0a0a" strokeWidth="1.4" />
        <text x="170" y="51" textAnchor="middle" fill="#0a0a0a" fontSize="9" fontFamily="monospace">TALLY</text>
      </svg>
    );
  }

  if (projectId === "aicall") {
    return (
      <svg viewBox="0 0 220 96" className="h-24 w-full border border-border bg-background" aria-hidden="true">
        <line x1="56" y1="48" x2="164" y2="48" stroke="#d4d4d4" strokeWidth="1.2" />
        <rect x="20" y="34" width="46" height="28" fill="#ffffff" stroke="#0a0a0a" strokeWidth="1.2" />
        <text x="43" y="51" textAnchor="middle" fill="#0a0a0a" fontSize="7" fontFamily="monospace">TWILIO</text>
        <path d="M84 48 L92 32 L100 64 L108 26 L116 70 L124 38 L132 56 L138 48" fill="none" stroke="#ff3b00" strokeWidth="1.6" />
        <rect x="154" y="34" width="46" height="28" fill="#0a0a0a" />
        <text x="177" y="51" textAnchor="middle" fill="#ffffff" fontSize="7" fontFamily="monospace">GEMINI</text>
      </svg>
    );
  }

  if (projectId === "printflow") {
    return (
      <svg viewBox="0 0 220 96" className="h-24 w-full border border-border bg-background" aria-hidden="true">
        <rect x="24" y="20" width="48" height="56" fill="#0a0a0a" />
        <rect x="32" y="28" width="12" height="12" fill="#ffffff" />
        <rect x="52" y="28" width="12" height="12" fill="#ff3b00" />
        <rect x="32" y="48" width="32" height="18" fill="#ffffff" />
        <line x1="72" y1="48" x2="112" y2="48" stroke="#0a0a0a" strokeWidth="1.2" strokeDasharray="3 2" />
        <rect x="112" y="24" width="84" height="14" fill="#ffffff" stroke="#0a0a0a" strokeWidth="1" />
        <rect x="112" y="42" width="84" height="14" fill="#ff3b00" />
        <rect x="112" y="60" width="84" height="14" fill="#ffffff" stroke="#0a0a0a" strokeWidth="1" />
      </svg>
    );
  }

  if (projectId === "geopothole") {
    return (
      <svg viewBox="0 0 220 96" className="h-24 w-full border border-border bg-background" aria-hidden="true">
        <line x1="20" y1="32" x2="200" y2="32" stroke="#e5e5e5" strokeWidth="1" />
        <line x1="20" y1="64" x2="200" y2="64" stroke="#e5e5e5" strokeWidth="1" />
        <line x1="75" y1="12" x2="75" y2="84" stroke="#e5e5e5" strokeWidth="1" />
        <line x1="145" y1="12" x2="145" y2="84" stroke="#e5e5e5" strokeWidth="1" />
        <circle cx="110" cy="48" r="22" fill="none" stroke="#0a0a0a" strokeWidth="1.2" strokeDasharray="3 3" />
        <circle cx="110" cy="48" r="6" fill="#ff3b00" />
        <circle cx="75" cy="32" r="3" fill="#0a0a0a" />
        <circle cx="145" cy="64" r="3" fill="#0a0a0a" />
      </svg>
    );
  }

  if (projectId === "lotus-infosys") {
    return (
      <svg viewBox="0 0 220 96" className="h-24 w-full border border-border bg-background" aria-hidden="true">
        <rect x="20" y="24" width="50" height="48" fill="#0a0a0a" />
        <text x="45" y="51" textAnchor="middle" fill="#ffffff" fontSize="7" fontFamily="monospace">NEXT.JS</text>
        <line x1="70" y1="48" x2="90" y2="48" stroke="#ff3b00" strokeWidth="1.4" />
        <rect x="90" y="24" width="50" height="48" fill="#ffffff" stroke="#0a0a0a" strokeWidth="1.2" />
        <text x="115" y="51" textAnchor="middle" fill="#0a0a0a" fontSize="7" fontFamily="monospace">FASTAPI</text>
        <line x1="140" y1="48" x2="160" y2="48" stroke="#0a0a0a" strokeWidth="1.4" />
        <rect x="160" y="24" width="40" height="48" fill="#ff3b00" />
        <text x="180" y="51" textAnchor="middle" fill="#ffffff" fontSize="7" fontFamily="monospace">PGSQL</text>
      </svg>
    );
  }

  if (projectId === "tunnelsnap") {
    return (
      <svg viewBox="0 0 220 96" className="h-24 w-full border border-border bg-background" aria-hidden="true">
        <rect x="20" y="34" width="54" height="28" fill="#ffffff" stroke="#0a0a0a" strokeWidth="1.2" />
        <text x="47" y="51" textAnchor="middle" fill="#0a0a0a" fontSize="7" fontFamily="monospace">:3000</text>
        <line x1="74" y1="48" x2="146" y2="48" stroke="#ff3b00" strokeWidth="1.8" />
        <polygon points="142,43 150,48 142,53" fill="#ff3b00" />
        <rect x="150" y="34" width="50" height="28" fill="#0a0a0a" />
        <text x="175" y="51" textAnchor="middle" fill="#ffffff" fontSize="7" fontFamily="monospace">PUBLIC</text>
      </svg>
    );
  }

  if (projectId === "ar-gesture") {
    return (
      <svg viewBox="0 0 220 96" className="h-24 w-full border border-border bg-background" aria-hidden="true">
        <rect x="34" y="18" width="152" height="60" fill="none" stroke="#0a0a0a" strokeWidth="1.2" />
        <rect x="52" y="28" width="116" height="40" fill="none" stroke="#ff3b00" strokeWidth="1.2" strokeDasharray="3 2" />
        <circle cx="110" cy="48" r="6" fill="#ff3b00" />
        <line x1="34" y1="18" x2="52" y2="28" stroke="#a3a3a3" strokeWidth="1" />
        <line x1="186" y1="18" x2="168" y2="28" stroke="#a3a3a3" strokeWidth="1" />
        <line x1="34" y1="78" x2="52" y2="68" stroke="#a3a3a3" strokeWidth="1" />
        <line x1="186" y1="78" x2="168" y2="68" stroke="#a3a3a3" strokeWidth="1" />
      </svg>
    );
  }

  if (projectId === "junkmail") {
    return (
      <svg viewBox="0 0 220 96" className="h-24 w-full border border-border bg-background" aria-hidden="true">
        <rect x="24" y="24" width="60" height="48" fill="#ffffff" stroke="#0a0a0a" strokeWidth="1.2" />
        <polyline points="24,24 54,50 84,24" fill="none" stroke="#0a0a0a" strokeWidth="1.2" />
        <line x1="84" y1="48" x2="136" y2="48" stroke="#ff3b00" strokeWidth="1.6" />
        <rect x="136" y="28" width="60" height="40" fill="#0a0a0a" />
        <text x="166" y="51" textAnchor="middle" fill="#ffffff" fontSize="8" fontFamily="monospace">CLEAN</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 220 96" className="h-24 w-full border border-border bg-background" aria-hidden="true">
      <rect x="20" y="18" width="54" height="60" fill="#ffffff" stroke="#0a0a0a" strokeWidth="1.2" />
      <rect x="83" y="18" width="54" height="26" fill="#0a0a0a" />
      <rect x="83" y="52" width="54" height="26" fill="#ffffff" stroke="#d4d4d4" strokeWidth="1.2" />
      <rect x="146" y="18" width="54" height="60" fill="#ff3b00" />
    </svg>
  );
}
