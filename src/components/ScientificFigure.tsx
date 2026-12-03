import React from 'react';

export type DiagramType =
  | 'synaptic-adaptation'
  | 'sleep-cycles'
  | 'stress-curve'
  | 'vascular-flow';

interface ScientificFigureProps {
  diagramType: DiagramType;
  caption: string;
}

export const ScientificFigure: React.FC<ScientificFigureProps> = ({ diagramType, caption }) => {
  return (
    <figure className="my-10 border border-hairline bg-linen/55 p-6 sm:p-8">
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-stone pb-4 mb-5 border-b border-hairline">
        <span>Conceptual Editorial Figure</span>
        <span className="text-bronze">Illustrative Model</span>
      </div>

      <div className="w-full overflow-hidden">
        {diagramType === 'synaptic-adaptation' && (
          <svg
            viewBox="0 0 680 230"
            role="img"
            aria-label="Conceptual diagram of adult neuroplasticity: Attention and Novelty leading to Synaptic Tagging and Sleep Consolidation"
            className="w-full h-auto"
          >
            <line x1="60" y1="115" x2="620" y2="115" stroke="#DDDAD1" strokeWidth="1.2" strokeDasharray="4 4" />
            {[
              { x: 110, step: '01', title: 'Focused Attention', sub: 'Neuromodulatory gating' },
              { x: 340, step: '02', title: 'Active Signaling', sub: 'Synaptic tagging & LTP' },
              { x: 570, step: '03', title: 'Quiet Consolidation', sub: 'Rest & sleep stabilization' }
            ].map((node, i) => (
              <g key={node.step}>
                <circle
                  cx={node.x}
                  cy="115"
                  r={i === 1 ? 42 : 36}
                  fill={i === 1 ? '#172522' : '#F7F5EF'}
                  stroke={i === 1 ? '#B18B65' : '#172522'}
                  strokeWidth="1.3"
                />
                <text
                  x={node.x}
                  y="120"
                  textAnchor="middle"
                  fill={i === 1 ? '#F7F5EF' : '#172522'}
                  fontSize="14"
                  fontFamily="Cormorant Garamond, serif"
                  letterSpacing="2"
                >
                  {node.step}
                </text>
                <text
                  x={node.x}
                  y="182"
                  textAnchor="middle"
                  fill="#172522"
                  fontSize="13"
                  fontWeight="600"
                >
                  {node.title}
                </text>
                <text
                  x={node.x}
                  y="201"
                  textAnchor="middle"
                  fill="#77766E"
                  fontSize="11"
                >
                  {node.sub}
                </text>
              </g>
            ))}
            <path d="M162 115 L282 115" stroke="#B18B65" strokeWidth="1.5" />
            <path d="M398 115 L518 115" stroke="#B18B65" strokeWidth="1.5" />
            <polygon points="282,111 290,115 282,119" fill="#B18B65" />
            <polygon points="518,111 526,115 518,119" fill="#B18B65" />
          </svg>
        )}

        {diagramType === 'sleep-cycles' && (
          <svg
            viewBox="0 0 680 240"
            role="img"
            aria-label="Conceptual sleep architecture hypnogram showing deep slow-wave sleep early in the night and longer REM periods toward morning"
            className="w-full h-auto"
          >
            {/* Horizontal stage guide lines */}
            {[
              { y: 38, label: 'Awake' },
              { y: 78, label: 'REM' },
              { y: 122, label: 'Light NREM' },
              { y: 174, label: 'Deep N3' }
            ].map((row) => (
              <g key={row.label}>
                <line x1="92" y1={row.y} x2="646" y2={row.y} stroke="#DDDAD1" strokeWidth="1" />
                <text x="16" y={row.y + 4} fill="#77766E" fontSize="11">
                  {row.label}
                </text>
              </g>
            ))}

            {/* REM Highlight bands */}
            <rect x="200" y="66" width="26" height="24" fill="#B18B65" fillOpacity="0.28" />
            <rect x="330" y="66" width="42" height="24" fill="#B18B65" fillOpacity="0.34" />
            <rect x="466" y="66" width="56" height="24" fill="#B18B65" fillOpacity="0.42" />
            <rect x="572" y="66" width="60" height="24" fill="#B18B65" fillOpacity="0.48" />

            {/* Conceptual Hypnogram Waveform */}
            <path
              d="M92 38 L108 122 L126 174 L178 174 L196 122 L200 78 L226 78 L244 122 L262 174 L302 174 L320 122 L330 78 L372 78 L392 122 L416 156 L444 156 L460 122 L466 78 L522 78 L544 122 L568 122 L572 78 L632 78 L644 38"
              fill="none"
              stroke="#172522"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />

            {/* Time labels */}
            {['Cycle 1', 'Cycle 2', 'Cycle 3', 'Cycle 4', 'Morning'].map((lbl, idx) => (
              <text
                key={lbl}
                x={145 + idx * 120}
                y="214"
                textAnchor="middle"
                fill="#77766E"
                fontSize="10.5"
                letterSpacing="1.2"
              >
                {lbl.toUpperCase()}
              </text>
            ))}
          </svg>
        )}

        {diagramType === 'stress-curve' && (
          <svg
            viewBox="0 0 680 230"
            role="img"
            aria-label="Conceptual autonomic curve comparing acute stress with recovery against sustained chronic load"
            className="w-full h-auto"
          >
            <line x1="68" y1="176" x2="636" y2="176" stroke="#172522" strokeOpacity="0.3" strokeWidth="1" />
            <line x1="68" y1="30" x2="68" y2="176" stroke="#172522" strokeOpacity="0.3" strokeWidth="1" />
            <text x="64" y="22" fill="#77766E" fontSize="10.5">
              Autonomic Arousal
            </text>
            <text x="580" y="198" fill="#77766E" fontSize="10.5">
              Time →
            </text>

            {/* Chronic unrecovered load */}
            <path
              d="M72 162 C130 154, 175 68, 240 72 C320 76, 420 68, 626 78"
              fill="none"
              stroke="#B18B65"
              strokeWidth="2"
              strokeDasharray="6 5"
            />
            <text x="456" y="58" fill="#B18B65" fontSize="11.5" fontWeight="600">
              Sustained Unrecovered Load
            </text>

            {/* Adaptive Acute Response & Recovery */}
            <path
              d="M72 162 C130 156, 168 62, 224 62 C278 62, 314 156, 396 160 C470 163, 550 162, 626 162"
              fill="none"
              stroke="#172522"
              strokeWidth="2.2"
            />
            <text x="385" y="144" fill="#172522" fontSize="11.5" fontWeight="600">
              Acute Challenge → Baseline Recovery
            </text>
          </svg>
        )}

        {diagramType === 'vascular-flow' && (
          <svg
            viewBox="0 0 680 220"
            role="img"
            aria-label="Conceptual relationship between physical movement, cerebral circulation, neurotrophic signaling, and cognitive resilience"
            className="w-full h-auto"
          >
            {[
              { x: 40, title: 'Rhythmic Movement', sub: 'Aerobic & coordinated activity' },
              { x: 255, title: 'Vascular Perfusion', sub: 'Oxygenation & endothelial tone' },
              { x: 470, title: 'Neural Resilience', sub: 'Trophic signaling & clarity' }
            ].map((box, idx) => (
              <g key={box.title}>
                <rect
                  x={box.x}
                  y="62"
                  width="172"
                  height="96"
                  fill={idx === 1 ? '#172522' : '#F7F5EF'}
                  stroke={idx === 1 ? '#172522' : '#DDDAD1'}
                  strokeWidth="1.2"
                />
                <text
                  x={box.x + 18}
                  y="98"
                  fill={idx === 1 ? '#F7F5EF' : '#172522'}
                  fontSize="15"
                  fontFamily="Cormorant Garamond, serif"
                >
                  {box.title}
                </text>
                <text
                  x={box.x + 18}
                  y="124"
                  fill={idx === 1 ? '#A8B1A1' : '#77766E'}
                  fontSize="11"
                >
                  {box.sub}
                </text>
              </g>
            ))}
            <line x1="212" y1="110" x2="250" y2="110" stroke="#B18B65" strokeWidth="1.6" />
            <polygon points="247,106 255,110 247,114" fill="#B18B65" />
            <line x1="427" y1="110" x2="465" y2="110" stroke="#B18B65" strokeWidth="1.6" />
            <polygon points="462,106 470,110 462,114" fill="#B18B65" />
          </svg>
        )}
      </div>

      <figcaption className="mt-5 pt-4 border-t border-hairline text-xs leading-relaxed text-stone">
        {caption}
      </figcaption>
    </figure>
  );
};
