/** Demonstration drawings (vector) — replace with real sheets as images when ready. */

export function PlanDrawing() {
  return (
    <svg className="plan-svg" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Демонстрационная планировка квартиры">
      <rect className="fill-soft" x="40" y="40" width="300" height="200" />
      {/* outer walls */}
      <path className="wall" d="M30 30 H560 V390 H30 Z M40 40 V380 H550 V40 Z" fillRule="evenodd" />
      {/* partitions */}
      <rect className="wall" x="336" y="40" width="8" height="120" />
      <rect className="wall" x="336" y="210" width="8" height="170" />
      <rect className="wall" x="40" y="236" width="160" height="8" />
      <rect className="wall" x="250" y="236" width="90" height="8" />
      <rect className="wall" x="344" y="276" width="70" height="8" />
      <rect className="wall" x="470" y="276" width="80" height="8" />
      {/* windows */}
      <path className="thin" d="M110 30 H260 M110 36 H260 M410 30 H510 M410 36 H510 M560 120 V220 M554 120 V220" />
      {/* doors */}
      <path className="thin" d="M200 240 A50 50 0 0 1 250 290 M250 240 V290" />
      <path className="thin" d="M340 160 A50 50 0 0 1 390 210 M340 210 H390" />
      <path className="thin" d="M414 280 A56 56 0 0 0 470 336 M470 280 V336" />
      {/* furniture hints */}
      <rect className="thin" x="70" y="170" width="160" height="46" />
      <rect className="thin" x="110" y="110" width="80" height="40" />
      <rect className="thin" x="380" y="70" width="140" height="160" />
      <rect className="thin" x="60" y="300" width="120" height="60" />
      <circle className="thin" cx="120" cy="330" r="16" />
      {/* dims */}
      <path className="soft" d="M30 14 H560 M30 8 V20 M560 8 V20 M576 30 V390 M570 30 H582 M570 390 H582" />
      <text x="275" y="10">8 400</text>
      <text x="584" y="214" transform="rotate(90 584 214)">5 700</text>
      {/* rooms */}
      <text className="room" x="60" y="80">Гостиная</text>
      <text className="room" x="380" y="62" style={{ fontSize: 15 }}>Спальня</text>
      <text className="room" x="60" y="285" style={{ fontSize: 15 }}>Кухня</text>
      <text className="room" x="440" y="320" style={{ fontSize: 15 }}>С/у</text>
      <text x="40" y="410">ИСХОДНЫЙ ПЛАН · ДЕМО</text>
    </svg>
  );
}

export function ElevationDrawing() {
  return (
    <svg className="plan-svg" viewBox="0 0 600 420" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Демонстрационная развёртка стены с размерами">
      {/* wall outline */}
      <rect className="thin" x="60" y="60" width="460" height="280" />
      <path className="thin" d="M40 340 H540" />
      {/* tv / joinery */}
      <rect className="thin" x="110" y="250" width="360" height="60" />
      <path className="thin" d="M200 250 V310 M290 250 V310 M380 250 V310" />
      <rect className="thin" x="180" y="120" width="220" height="110" />
      <rect className="fill-soft" x="180" y="120" width="220" height="110" />
      {/* shelves */}
      <path className="thin" d="M430 110 H500 M430 160 H500 M430 210 H500" />
      <rect className="thin" x="80" y="100" width="70" height="140" />
      {/* lights */}
      <circle className="thin" cx="150" cy="80" r="6" />
      <circle className="thin" cx="290" cy="80" r="6" />
      <circle className="thin" cx="430" cy="80" r="6" />
      {/* dimensions */}
      <path className="soft" d="M60 380 H520 M60 372 V388 M520 372 V388 M110 366 V394 M470 366 V394" />
      <text x="270" y="400">4 600</text>
      <path className="soft" d="M30 60 V340 M22 60 H38 M22 340 H38 M22 250 H38" />
      <text x="0" y="200" transform="rotate(-90 14 200)">2 800</text>
      <path className="soft" d="M550 250 V310 M544 250 H556 M544 310 H556" />
      <text x="556" y="284">600</text>
      {/* stamp */}
      <rect className="thin" x="400" y="20" width="180" height="30" />
      <text x="410" y="40">РАЗВЁРТКА А · М 1:25 · ДЕМО</text>
      {/* callouts */}
      <path className="soft" d="M290 175 L360 40" />
      <circle className="thin" cx="360" cy="40" r="10" />
      <text x="356" y="44">1</text>
    </svg>
  );
}

export function BeforeWire() {
  return (
    <svg className="ba__wire" viewBox="0 0 1600 1000" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 640 L520 560 L1100 560 L1600 660" />
      <path d="M520 560 V0 M1100 560 V0" />
      <path d="M0 120 L520 170 L1100 170 L1600 100" />
      <path d="M520 360 H1100 M520 260 H1100" />
      <path d="M200 690 L700 620 L1250 620 L1450 700" />
      <path d="M700 620 V520 H1250 V620" />
      <path d="M0 820 L1600 820" opacity="0.5" />
    </svg>
  );
}
