import type { Art } from '../data';

/** Small drawings, so each project shows its subject instead of a stock photo. */
const scenes: Record<Art, { bg: string; draw: React.ReactNode }> = {
  finance: {
    bg: '#ff6b35',
    draw: (
      <>
        {[52, 84, 64, 116, 92, 140].map((h, i) => (
          <rect key={i} x={72 + i * 44} y={186 - h} width="28" height={h} rx="5" fill={i === 5 ? '#fde047' : '#000'} />
        ))}
        <path d="M60 186h280" stroke="#000" strokeWidth="5" strokeLinecap="round" />
        <path d="M86 112l44-32 44 18 44-50 44 22 42-46" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  sofa: {
    bg: '#ff5fd2',
    draw: (
      <>
        <path d="M322 30v156M296 186h52" stroke="#000" strokeWidth="6" strokeLinecap="round" />
        <path d="M296 66l14-40h24l14 40z" fill="#fde047" />
        <rect x="84" y="78" width="176" height="76" rx="20" fill="#000" />
        <rect x="100" y="118" width="70" height="36" rx="9" fill="#fff" />
        <rect x="174" y="118" width="70" height="36" rx="9" fill="#fff" />
        <rect x="62" y="104" width="38" height="70" rx="17" fill="#000" />
        <rect x="244" y="104" width="38" height="70" rx="17" fill="#000" />
        <path d="M80 148h184v26H80zM84 172v14M260 172v14" fill="#000" stroke="#000" strokeWidth="7" strokeLinecap="round" />
      </>
    ),
  },
  tasks: {
    bg: '#39ff5a',
    draw: (
      <>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${74 + i * 18} ${32 + i * 56})`}>
            <rect width="216" height="44" rx="11" fill="#000" />
            <rect x="11" y="10" width="24" height="24" rx="6" fill={i < 2 ? '#fde047' : 'none'} stroke="#fde047" strokeWidth="3" />
            {i < 2 && <path d="M17 22l5 6 9-12" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />}
            <path d={`M52 22h${[126, 86, 108][i]}`} stroke="#fff" strokeWidth="7" strokeLinecap="round" />
          </g>
        ))}
      </>
    ),
  },
  tree: {
    bg: '#fde047',
    draw: (
      <>
        <path d="M200 52v52M96 104h208M96 104v36M200 104v36M304 104v36" fill="none" stroke="#000" strokeWidth="6" />
        <circle cx="200" cy="48" r="27" fill="#000" />
        <circle cx="200" cy="48" r="9" fill="#fde047" />
        {[96, 200, 304].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy="162" r="24" fill={i === 1 ? '#ff5fd2' : '#000'} />
            <circle cx={x} cy="162" r="8" fill={i === 1 ? '#000' : '#fff'} />
          </g>
        ))}
      </>
    ),
  },
};

export default function ProjectArt({ kind }: { kind: Art }) {
  const { bg, draw } = scenes[kind];
  return (
    <svg viewBox="0 0 400 220" aria-hidden className="block h-auto w-full" style={{ background: bg }}>
      {draw}
    </svg>
  );
}
