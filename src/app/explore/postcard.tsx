import type { Occasion } from './occasions';

const ink = '#304b40',
  gold = '#efb85f',
  paper = '#fff6db',
  red = '#be593e';
const scenes = {
  awards: ['#f3d49d', '#de965e', '#af513a'],
  tree: ['#244c46', '#628579', '#aac1a8'],
  cake: ['#f2d3c7', '#da9783', '#af6263'],
  sun: ['#f8dfad', '#edaa70', '#985b47'],
  record: ['#dfd7ea', '#b59bc0', '#715775'],
  letter: ['#c8dce4', '#81a9b5', '#416876'],
  flower: ['#dfe6bd', '#b4c58e', '#61836b'],
  moon: ['#414566', '#777497', '#aba2c4'],
};
function Star({ x, y, r = 1 }: { x: number; y: number; r?: number }) {
  return (
    <path
      transform={`translate(${x} ${y}) scale(${r})`}
      fill={paper}
      d="M0 -10 Q1 -1 8 0 Q1 1 0 10 Q-1 1 -8 0 Q-1 -1 0 -10"
    />
  );
}
function Motif({ id }: { id: Occasion['id'] }) {
  switch (id) {
    case 'awards':
      return (
        <>
          <path
            d="M-30 32H-49Q-48 67 -16 62M30 32H49Q48 67 16 62"
            stroke={ink}
            strokeWidth="6"
            fill="none"
          />
          <path
            fill={ink}
            d="M-32 23H32V44Q32 70 5 75V89H21V98H-21V89H-5V75Q-32 70 -32 44Z"
          />
          <rect x="-36" y="20" width="72" height="8" rx="4" fill={paper} />
          <path
            fill={gold}
            d="M0 33L4 43L15 44L7 52L9 63L0 57L-9 63L-7 52L-15 44L-4 43Z"
          />
          <rect x="-28" y="96" width="56" height="10" rx="3" fill={ink} />
        </>
      );
    case 'tree':
      return (
        <>
          <path fill={gold} d="M-5 91H5V108H-5Z" />
          <path
            fill="#9fbd95"
            d="M0 21L-28 56H-16L-40 79H-24L-50 98H50L24 79H40L16 56H28Z"
          />
          <Star x={0} y={19} r={1.35} />
          {[-11, 14, -22, 3, 28].map((x, i) => (
            <circle
              key={x}
              cx={x}
              cy={49 + i * 10}
              r="4"
              fill={[red, gold, paper, red, gold][i]}
            />
          ))}
        </>
      );
    case 'cake':
      return (
        <>
          {[-23, 0, 23].map((x) => (
            <g key={x} transform={`translate(${x} ${x === 0 ? -7 : 0})`}>
              <rect x="-4" y="37" width="8" height="29" fill={ink} />
              <path fill={red} d="M0 18 Q-12 34 0 34 Q12 34 0 18" />
            </g>
          ))}
          <rect x="-47" y="55" width="94" height="46" rx="7" fill={red} />
          <path
            fill={paper}
            d="M-47 78V61Q-47 53 -39 53H39Q47 53 47 61V78Q35 90 23 78Q12 90 0 78Q-12 90 -23 78Q-35 90 -47 78"
          />
          <rect x="-58" y="99" width="116" height="6" rx="3" fill={ink} />
        </>
      );
    case 'sun':
      return (
        <>
          <circle cy="68" r="41" fill={red} />
          {[-60, -30, 0, 30, 60].map((a) => (
            <path
              key={a}
              stroke={red}
              strokeWidth="3"
              d="M0 6V18"
              transform={`rotate(${a} 0 68)`}
            />
          ))}
        </>
      );
    case 'record':
      return (
        <>
          <circle cy="64" r="46" fill={ink} />
          {[28, 34, 40].map((r) => (
            <circle key={r} cy="64" r={r} fill="none" stroke="#688375" />
          ))}
          <circle cy="64" r="19" fill={gold} />
          <circle cy="64" r="4" fill={ink} />
        </>
      );
    case 'letter':
      return (
        <g transform="translate(0 63) rotate(-9)">
          <rect x="-49" y="-33" width="98" height="66" rx="5" fill={paper} />
          <path
            d="M-49 -31L0 5L49 -31"
            stroke={ink}
            strokeWidth="3"
            fill="none"
          />
          <circle cy="5" r="10" fill={red} />
        </g>
      );
    case 'flower':
      return (
        <>
          <path
            d="M0 105V54M0 95Q-38 90 -34 70Q-6 70 0 95"
            stroke={ink}
            strokeWidth="4"
            fill={ink}
          />
          {[0, 72, 144, 216, 288].map((a) => (
            <circle
              key={a}
              cy="30"
              r="17"
              transform={`rotate(${a} 0 52)`}
              fill={paper}
            />
          ))}
          <circle cy="52" r="14" fill={gold} />
        </>
      );
    case 'moon':
      return (
        <path d="M18 17A45 45 0 1 0 46 78A41 41 0 0 1 18 17" fill={paper} />
      );
  }
}
export function Postcard({ id }: { id: Occasion['id'] }) {
  const [sky, far, near] = scenes[id];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 124"
      width="100%"
      style={{ background: sky }}
    >
      <path d="M0 65Q49 48 110 92T236 89Q320 34 360 51V124H0Z" fill={far} />
      <path d="M0 85Q70 69 150 108Q231 132 360 74V124H0Z" fill={near} />
      <path d="M0 112Q138 82 265 113L360 124H0Z" fill={paper} opacity=".56" />
      <Star x={65} y={44} />
      <Star x={110} y={23} r={0.6} />
      <Star x={274} y={36} r={1.25} />
      <Star x={299} y={62} r={0.55} />
      <g transform="translate(180 0)">
        <Motif id={id} />
      </g>
    </svg>
  );
}
