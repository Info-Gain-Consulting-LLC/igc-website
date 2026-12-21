const workstreams = [
  ["Records", "management"],
  ["Complaints", "handling"],
  ["Investigations"],
  ["Legal", "processes"],
];

function SystemDiagram({ compact = false }) {
  const variant = compact ? "compact" : "wide";
  const titleId = `ipoa-system-${variant}-title`;
  const descriptionId = `ipoa-system-${variant}-description`;
  const nodeWidth = compact ? 140 : 224;
  const nodes = workstreams.map((lines, index) => ({
    lines,
    x: compact ? 8 + (index % 2) * 164 : 20 + index * 256,
    y: compact ? 16 + Math.floor(index / 2) * 96 : 20,
  }));

  return <svg className={`ipoa-system-svg ipoa-system-${variant}`} viewBox={compact ? "0 0 320 470" : "0 0 1032 420"} role="img" aria-labelledby={titleId} aria-describedby={descriptionId} focusable="false" xmlns="http://www.w3.org/2000/svg">
    <title id={titleId}>IPOA’s connected case management platform</title>
    <desc id={descriptionId}>Records management, complaints handling, investigations and legal processes are integrated in a digital platform. Document management supports digitization and access. Business intelligence provides real-time monitoring of case progress and performance. Lines show connections, not sequential case stages.</desc>

    <g className="ipoa-map-connections" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {compact ? <>
        <path d="M78 82V98H242V82 M160 98V234 M78 178V202H242V178 M160 310V342 M78 370V342H242V370" />
      </> : <>
        <path d="M132 92V124H900V92 M388 92V124 M644 92V124 M516 124V176 M516 258V296 M350 326V296H682V326" />
      </>}
    </g>

    {nodes.map(({ lines, x, y }) => <g key={lines[0]} aria-hidden="true">
      <rect className="ipoa-map-node" x={x} y={y} width={nodeWidth} height={compact ? 66 : 72} rx="4" />
      <text className="ipoa-map-workstream" x={x + nodeWidth / 2} y={y + (lines.length === 1 ? (compact ? 39 : 43) : (compact ? 28 : 31))} textAnchor="middle">
        {lines.map((line, index) => <tspan key={line} x={x + nodeWidth / 2} dy={index === 0 ? 0 : (compact ? 21 : 25)}>{line}</tspan>)}
      </text>
    </g>)}

    <g aria-hidden="true">
      <rect className="ipoa-map-platform" x={compact ? 30 : 336} y={compact ? 234 : 176} width={compact ? 260 : 360} height={compact ? 76 : 82} rx="4" />
      <text className="ipoa-map-platform-label" textAnchor="middle" x={compact ? 160 : 516} y={compact ? 266 : 211}>Connected digital platform</text>
      <text className="ipoa-map-platform-note" textAnchor="middle" x={compact ? 160 : 516} y={compact ? 289 : 239}>IPOA case management</text>
    </g>

    <g aria-hidden="true">
      <rect className="ipoa-map-node" x={compact ? 8 : 210} y={compact ? 370 : 326} width={compact ? 140 : 280} height={compact ? 80 : 74} rx="4" />
      <rect className="ipoa-map-node" x={compact ? 172 : 542} y={compact ? 370 : 326} width={compact ? 140 : 280} height={compact ? 80 : 74} rx="4" />
      {compact ? <>
        <text className="ipoa-map-workstream" textAnchor="middle" x="78" y="405">Document<tspan x="78" dy="21">management</tspan></text>
        <text className="ipoa-map-workstream" textAnchor="middle" x="242" y="405">Business<tspan x="242" dy="21">intelligence</tspan></text>
      </> : <>
        <text className="ipoa-map-workstream" textAnchor="middle" x="350" y="356">Document management</text>
        <text className="ipoa-map-note" textAnchor="middle" x="350" y="382">Digitization and access</text>
        <text className="ipoa-map-workstream" textAnchor="middle" x="682" y="356">Business intelligence</text>
        <text className="ipoa-map-note" textAnchor="middle" x="682" y="382">Real-time case reporting</text>
      </>}
    </g>
  </svg>;
}

export default function IpoaSystemMap() {
  return <figure className="ipoa-system-map">
    <figcaption><h3>Connected work. Shared visibility.</h3><p>The digital platform brings together four areas of casework, supported by document management and real-time reporting.</p></figcaption>
    <SystemDiagram />
    <SystemDiagram compact />
    <p className="ipoa-system-map-caption">Document management supports digitization and access. Business intelligence provides real-time monitoring of case progress and performance.</p>
  </figure>;
}
