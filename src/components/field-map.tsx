export function FieldMap() {
  return (
    <svg
      className="field-map"
      viewBox="0 0 360 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="map-title"
    >
      <title id="map-title">
        등고선 위로, 현재 위치에서 아직 정해지지 않은 목적지까지 이어지는 점선
        경로
      </title>
      {/* 등고선 — 왼쪽 군집 */}
      <g stroke="#a8b99d" strokeOpacity=".55" strokeWidth="1">
        <ellipse cx="92" cy="96" rx="80" ry="40" />
        <ellipse cx="92" cy="98" rx="60" ry="29" />
        <ellipse cx="93" cy="100" rx="41" ry="19" />
        <ellipse cx="94" cy="102" rx="22" ry="10" />
      </g>
      {/* 등고선 — 오른쪽 군집 */}
      <g stroke="#a8b99d" strokeOpacity=".55" strokeWidth="1">
        <ellipse cx="282" cy="48" rx="66" ry="34" />
        <ellipse cx="283" cy="47" rx="48" ry="24" />
        <ellipse cx="284" cy="46" rx="31" ry="15" />
        <ellipse cx="285" cy="45" rx="15" ry="7" />
      </g>
      {/* 점선 경로: 출발점 → 목적지 */}
      <path
        d="M64 118C120 132 160 84 190 76S254 70 284 45"
        stroke="#354a3d"
        strokeWidth="1.8"
        strokeDasharray="1 8"
        strokeLinecap="round"
      />
      {/* 출발점 */}
      <circle
        cx="64"
        cy="118"
        r="5.5"
        fill="#354a3d"
        stroke="#fbfaf3"
        strokeWidth="2.5"
      />
      {/* 목적지 십자 표식 */}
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
      {/* 나침반 */}
      <g transform="translate(190 102)">
        <circle r="20" fill="#fbfaf3" stroke="#a8b99d" />
        <circle r="14.5" stroke="#ccd6bd" strokeDasharray="1 5" />
        <path d="M5-9 2 9l-8-4Z" fill="#354a3d" />
      </g>
      {/* 작은 십자 장식 */}
      <g stroke="#75806f" strokeOpacity=".6" strokeWidth="1.2">
        <path d="M322 112v10m-5-5h10M36 24v10m-5-5h10" />
      </g>
    </svg>
  );
}
