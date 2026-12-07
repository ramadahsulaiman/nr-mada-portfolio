
const INK = "#17211C";
const SHADOW = "#DCE3DE";
const KEY_SIDE = "#D9DFDB";
const GREEN = "#0E8A55";
const GREEN_SIDE = "#0A6B42";

/*
 * Keyboard drawn flat in its own coordinates (570 x 300), then projected
 * with a matrix so it reads as a 3D board lying on a desk, tilted toward
 * the viewer. Only its top-right corner sits inside the viewBox; the rest
 * runs off the left/bottom edge of the screen on purpose.
 */
export function KeyboardIllustration() {
  const COLS = 11;
  const ROWS = 5;
  const PITCH = 48;
  const KEY_W = 42;
  const KEY_H = 34;
  const DEPTH = 9;
  const ORIGIN = 26;

  type Key = { x: number; y: number; w: number; green?: boolean };
  const keys: Key[] = [];

  for (let r = 0; r < ROWS; r++) {
    const y = ORIGIN + r * PITCH;

    if (r === ROWS - 1) {
      // Bottom row: a few keys plus a long space bar.
      keys.push({ x: ORIGIN, y, w: KEY_W });
      keys.push({ x: ORIGIN + PITCH, y, w: KEY_W });
      keys.push({ x: ORIGIN + PITCH * 2, y, w: PITCH * 5 - 6 });
      for (let c = 7; c < COLS; c++) {
        keys.push({ x: ORIGIN + c * PITCH, y, w: KEY_W });
      }
      continue;
    }

    for (let c = 0; c < COLS; c++) {
      // Row 2: columns 7-8 merge into one wide green key.
      if (r === 2 && c === 7) {
        keys.push({ x: ORIGIN + c * PITCH, y, w: PITCH * 2 - 6, green: true });
        c++;
        continue;
      }
      keys.push({ x: ORIGIN + c * PITCH, y, w: KEY_W });
    }
  }

  const body =
    "M30 0 H540 Q570 0 570 30 V270 Q570 300 540 300 H30 Q0 300 0 270 V30 Q0 0 30 0Z";
  const projection = "matrix(0.966 -0.259 0.62 0.78 -340 165)";

  return (
    <svg
      viewBox="0 0 420 300"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className="h-auto w-full"
    >
      {/* Soft drop shadow */}
      <g transform="translate(14 30)">
        <path d={body} transform={projection} fill={SHADOW} />
      </g>

      {/* Board thickness: same outline pushed down to form the side wall */}
      <g transform="translate(0 16)">
        <path
          d={body}
          transform={projection}
          fill={KEY_SIDE}
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </g>

      <g transform={projection}>
        {/* Board */}
        <path
          d={body}
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="4.5"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />

        {/* Keys: darker side face below, light top face above */}
        {keys.map((k, i) => (
          <g key={i}>
            <rect
              x={k.x}
              y={k.y + DEPTH}
              width={k.w}
              height={KEY_H}
              rx="6"
              fill={k.green ? GREEN_SIDE : KEY_SIDE}
              stroke={INK}
              strokeWidth="1.8"
              vectorEffect="non-scaling-stroke"
            />
            <rect
              x={k.x}
              y={k.y}
              width={k.w}
              height={KEY_H}
              rx="6"
              fill={k.green ? GREEN : "#FFFFFF"}
              stroke={INK}
              strokeWidth="1.8"
              vectorEffect="non-scaling-stroke"
            />
          </g>
        ))}
      </g>
    </svg>
  );
}

/*
 * Mouse drawn upright around (0,0), then rotated so it leans to the right.
 * The cable leaves the top of the mouse and runs off the right edge.
 */
export function MouseIllustration() {
  const body =
    "M0 -110 C52 -110 78 -58 77 4 C76 72 46 112 0 112 C-46 112 -76 72 -77 4 C-78 -58 -52 -110 0 -110Z";

  return (
    <svg
      viewBox="0 0 300 260"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className="h-auto w-full"
    >
      {/* Cable */}
      <path
        d="M193 52 C200 28 220 10 248 10 C268 10 284 18 302 16"
        stroke={INK}
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
      />

      {/* Soft drop shadow */}
      <path d={body} transform="translate(144 150) rotate(35)" fill={SHADOW} />

      <g transform="translate(130 140) rotate(35)">
        {/* Body */}
        <path
          d={body}
          fill="#FFFFFF"
          stroke={INK}
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Left / right button divider */}
        <path
          d="M0 -108 V-40"
          stroke={INK}
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Green scroll wheel */}
        <rect
          x="-11"
          y="-84"
          width="22"
          height="38"
          rx="11"
          fill={GREEN}
          stroke={INK}
          strokeWidth="3"
        />

        {/* Subtle inner contour near the bottom */}
        <path
          d="M-58 62 C-42 92 -22 102 0 102 C22 102 42 92 58 62"
          stroke={INK}
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.2"
        />
      </g>
    </svg>
  );
}
