import type { ReactNode } from 'react';

export type Scene = { label: string; art: ReactNode };

// 홈 지도 패널에 랜덤으로 보여줄 풍경들.
// 공통 문법: 세이지 등고선, 포레스트 점선 경로와 출발점, 테라코타 목적지.
export const scenes: Scene[] = [
  {
    label: 'UNCHARTED',
    art: (
      <svg
        className="field-map"
        viewBox="0 0 360 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-labelledby="scene-uncharted"
      >
        <title id="scene-uncharted">
          등고선 위로, 현재 위치에서 아직 정해지지 않은 목적지까지 이어지는 점선
          경로
        </title>
        <g stroke="#a8b99d" strokeOpacity=".55" strokeWidth="1">
          <ellipse cx="92" cy="96" rx="80" ry="40" />
          <ellipse cx="92" cy="98" rx="60" ry="29" />
          <ellipse cx="93" cy="100" rx="41" ry="19" />
          <ellipse cx="94" cy="102" rx="22" ry="10" />
        </g>
        <g stroke="#a8b99d" strokeOpacity=".55" strokeWidth="1">
          <ellipse cx="282" cy="48" rx="66" ry="34" />
          <ellipse cx="283" cy="47" rx="48" ry="24" />
          <ellipse cx="284" cy="46" rx="31" ry="15" />
          <ellipse cx="285" cy="45" rx="15" ry="7" />
        </g>
        <path
          d="M64 118C120 132 160 84 190 76S254 70 284 45"
          stroke="#354a3d"
          strokeWidth="1.8"
          strokeDasharray="1 8"
          strokeLinecap="round"
        />
        <circle
          cx="64"
          cy="118"
          r="5.5"
          fill="#354a3d"
          stroke="#fbfaf3"
          strokeWidth="2.5"
        />
        <g stroke="#b4582e" strokeWidth="3" strokeLinecap="round">
          <path d="M284 34V56M273 45H295" />
        </g>
        <circle
          cx="284"
          cy="45"
          r="17"
          stroke="#b4582e"
          strokeOpacity=".3"
          strokeWidth="1.2"
        />
        <g transform="translate(190 102)">
          <circle r="20" fill="#fbfaf3" stroke="#a8b99d" />
          <circle r="14.5" stroke="#ccd6bd" strokeDasharray="1 5" />
          <path d="M5-9 2 9l-8-4Z" fill="#354a3d" />
        </g>
        <g stroke="#75806f" strokeOpacity=".6" strokeWidth="1.2">
          <path d="M322 112v10m-5-5h10M36 24v10m-5-5h10" />
        </g>
      </svg>
    ),
  },
  {
    label: 'WANDER',
    art: (
      <svg
        className="field-map"
        viewBox="0 0 360 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-labelledby="scene-wander"
      >
        <title id="scene-wander">
          햇살 아래 언덕 능선을 넘어 깃발까지 이어지는 점선 길
        </title>
        <defs>
          <clipPath id="scene-wander-clip">
            <rect width="360" height="150" rx="18" />
          </clipPath>
        </defs>
        <g clipPath="url(#scene-wander-clip)">
          <circle cx="298" cy="34" r="17" fill="#e9c182" />
          <path
            d="M0 150C70 96 140 92 200 116S320 142 360 100V150Z"
            fill="#cdd7bf"
          />
          <path
            d="M0 150C80 128 160 132 230 140S330 132 360 138V150Z"
            fill="#a8b99d"
          />
        </g>
        <path
          d="M22 136C80 120 140 98 190 106S260 128 312 120"
          stroke="#354a3d"
          strokeWidth="1.8"
          strokeDasharray="1 8"
          strokeLinecap="round"
        />
        <circle
          cx="22"
          cy="136"
          r="5.5"
          fill="#354a3d"
          stroke="#fbfaf3"
          strokeWidth="2.5"
        />
        <path
          d="M312 120V96"
          stroke="#b4582e"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path d="M312 96l15 5.5-15 5.5Z" fill="#b4582e" />
        <g stroke="#75806f" strokeOpacity=".6" strokeWidth="1.2">
          <path d="M52 44v10m-5-5h10M226 20v10m-5-5h10" />
        </g>
      </svg>
    ),
  },
  {
    label: 'MYSTERY',
    art: (
      <svg
        className="field-map"
        viewBox="0 0 360 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-labelledby="scene-mystery"
      >
        <title id="scene-mystery">
          은하수와 달 아래, 물음표 목적지로 향하는 점선 길
        </title>
        <defs>
          <radialGradient id="scene-mw" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#b8acd0" stopOpacity=".32" />
            <stop offset="1" stopColor="#b8acd0" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse
          cx="180"
          cy="62"
          rx="215"
          ry="34"
          fill="url(#scene-mw)"
          transform="rotate(-14 180 62)"
        />
        <ellipse
          cx="150"
          cy="74"
          rx="150"
          ry="18"
          fill="url(#scene-mw)"
          transform="rotate(-14 150 74)"
          opacity=".7"
        />
        <g fill="#b8acd0">
          <circle cx="40" cy="80" r="1.2" />
          <circle cx="62" cy="72" r=".9" opacity=".7" />
          <circle cx="80" cy="64" r="1.4" />
          <circle cx="98" cy="60" r="1" opacity=".6" />
          <circle cx="120" cy="55" r="1.5" />
          <circle cx="140" cy="50" r="1" opacity=".7" />
          <circle cx="158" cy="46" r="1.3" />
          <circle cx="176" cy="44" r=".9" opacity=".6" />
          <circle cx="196" cy="40" r="1.4" />
          <circle cx="214" cy="38" r="1" opacity=".7" />
          <circle cx="232" cy="34" r="1.2" />
          <circle cx="250" cy="31" r=".9" opacity=".6" />
          <circle cx="150" cy="62" r=".8" opacity=".55" />
          <circle cx="110" cy="70" r=".9" opacity=".55" />
          <circle cx="202" cy="54" r=".8" opacity=".55" />
          <circle cx="242" cy="46" r="1.1" opacity=".7" />
          <circle cx="18" cy="96" r="1.1" opacity=".7" />
          <circle cx="34" cy="88" r="1.3" />
          <circle cx="50" cy="86" r=".8" opacity=".5" />
          <circle cx="12" cy="106" r=".9" opacity=".5" />
          <circle cx="262" cy="24" r="1.2" />
          <circle cx="252" cy="16" r=".9" opacity=".6" />
          <circle cx="330" cy="12" r="1.3" />
          <circle cx="342" cy="22" r="1" opacity=".7" />
          <circle cx="350" cy="34" r=".9" opacity=".55" />
          <circle cx="336" cy="44" r="1.1" opacity=".6" />
        </g>
        <circle cx="132" cy="38" r="1.3" fill="#e9c182" />
        <circle cx="220" cy="24" r="1.1" fill="#e9c182" opacity=".8" />
        <path
          d="M300 15A24 24 0 1 0 300 61A26 26 0 0 1 300 15Z"
          fill="#e9c182"
        />
        <g stroke="#b8acd0" strokeWidth="1.6" strokeLinecap="round">
          <path d="M62 28v9m-4.5-4.5h9M118 52v9m-4.5-4.5h9M224 30v9m-4.5-4.5h9" />
        </g>
        <g stroke="#a8b99d" strokeOpacity=".5" strokeWidth="1">
          <ellipse cx="90" cy="110" rx="70" ry="32" />
          <ellipse cx="91" cy="112" rx="48" ry="21" />
          <ellipse cx="92" cy="114" rx="26" ry="11" />
        </g>
        <path
          d="M64 128C120 120 180 98 228 92S266 86 280 88"
          stroke="#354a3d"
          strokeWidth="1.8"
          strokeDasharray="1 8"
          strokeLinecap="round"
        />
        <circle
          cx="64"
          cy="128"
          r="5.5"
          fill="#354a3d"
          stroke="#fbfaf3"
          strokeWidth="2.5"
        />
        <circle
          cx="296"
          cy="90"
          r="15"
          stroke="#615683"
          strokeWidth="1.6"
          strokeDasharray="2 4"
        />
        <text
          x="296"
          y="96"
          textAnchor="middle"
          fontFamily="ui-monospace, Consolas, monospace"
          fontSize="16"
          fontWeight="700"
          fill="#615683"
        >
          ?
        </text>
      </svg>
    ),
  },
  {
    label: 'ALOFT',
    art: (
      <svg
        className="field-map"
        viewBox="0 0 360 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-labelledby="scene-aloft"
      >
        <title id="scene-aloft">구름 사이 열기구를 향해 떠오르는 점선 길</title>
        <g stroke="#a8b99d" strokeOpacity=".5" strokeWidth="1">
          <ellipse cx="110" cy="128" rx="90" ry="26" />
          <ellipse cx="111" cy="130" rx="60" ry="17" />
          <ellipse cx="112" cy="132" rx="32" ry="9" />
        </g>
        <g fill="#eef2e2">
          <path d="M70 52a16 16 0 0 1 22-18a20 20 0 0 1 36 0a16 16 0 0 1 24 18q-8 5-41 5q-33 0-41-5Z" />
          <path d="M198 72a13 13 0 0 1 17-14a15 15 0 0 1 26 1a11 11 0 0 1 9 13q-6 4-26 4q-20 0-26-4Z" />
        </g>
        <path
          d="M70 130C140 120 210 92 266 70"
          stroke="#354a3d"
          strokeWidth="1.8"
          strokeDasharray="1 8"
          strokeLinecap="round"
        />
        <circle
          cx="70"
          cy="130"
          r="5.5"
          fill="#354a3d"
          stroke="#fbfaf3"
          strokeWidth="2.5"
        />
        <circle cx="286" cy="48" r="21" fill="#a8b99d" />
        <path d="M286 27c-9 0-9 42 0 42s9-42 0-42Z" fill="#cdd7bf" />
        <path
          d="M272 63l8 20M300 63l-8 20"
          stroke="#354a3d"
          strokeWidth="1.2"
        />
        <rect x="278" y="83" width="16" height="11" rx="2.5" fill="#354a3d" />
        <g stroke="#75806f" strokeOpacity=".6" strokeWidth="1.2">
          <path d="M330 112v10m-5-5h10M40 40v10m-5-5h10" />
        </g>
        <circle cx="60" cy="30" r="12" fill="#e9c182" />
      </svg>
    ),
  },
];
