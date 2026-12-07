
export function KeyboardIllustration() {
  const rows = [
    { count: 10, offset: 0 },
    { count: 10, offset: 5 },
    { count: 9, offset: 12 },
  ];

  return (
    <svg
      viewBox="0 0 430 300"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className="h-auto w-full"
    >
      <g transform="rotate(-12 215 150)">
        {/* Shadow */}
        <path
          d="M25 58 L370 25 Q400 24 405 55 L410 235 Q410 258 380 263 L30 278 Q5 278 5 250 L5 85 Q5 62 25 58Z"
          fill="#DCE3DE"
        />

        {/* Keyboard body */}
        <path
          d="M25 40 L370 7 Q400 6 405 37 L410 217 Q410 240 380 245 L30 260 Q5 260 5 232 L5 67 Q5 44 25 40Z"
          fill="#FFFFFF"
          stroke="#17211C"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Keys */}
        {rows.map((row, rowIndex) =>
          Array.from({ length: row.count }).map((_, colIndex) => {
            const x = 19 + row.offset + colIndex * 37;
            const y = 53 + rowIndex * 43;
            const isGreen = rowIndex === 2 && colIndex === 6;

            return (
              <g key={`${rowIndex}-${colIndex}`}>
                <rect
                  x={x}
                  y={y + 4}
                  width="32"
                  height="33"
                  rx="5"
                  fill="#D8DEDA"
                  stroke="#17211C"
                  strokeWidth="1.8"
                />
                <rect
                  x={x}
                  y={y}
                  width="32"
                  height="30"
                  rx="5"
                  fill={isGreen ? "#059669" : "#FFFFFF"}
                  stroke="#17211C"
                  strokeWidth="1.8"
                />
              </g>
            );
          })
        )}

        {/* Space bar */}
        <rect
          x="105"
          y="190"
          width="175"
          height="30"
          rx="5"
          fill="#FFFFFF"
          stroke="#17211C"
          strokeWidth="2"
        />

        {/* Keyboard bottom edge */}
        <path
          d="M20 238 L380 223"
          stroke="#17211C"
          strokeWidth="2"
        />
      </g>
    </svg>
  );
}

export function MouseIllustration() {
  return (
    <svg
      viewBox="0 0 260 300"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className="h-auto w-full"
    >
      {/* Cable */}
      <path
        d="M125 78 C120 25 220 5 248 55"
        stroke="#17211C"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Shadow */}
      <path
        d="M130 65 C185 65 220 105 220 165 C220 230 180 268 130 268 C80 268 40 230 40 165 C40 105 75 65 130 65Z"
        fill="#DCE3DE"
      />

      {/* Mouse body */}
      <path
        d="M125 50 C180 50 215 92 215 152 C215 220 175 255 125 255 C75 255 35 220 35 152 C35 92 70 50 125 50Z"
        fill="#FFFFFF"
        stroke="#17211C"
        strokeWidth="4"
        strokeLinejoin="round"
      />

      {/* Left and right mouse buttons */}
      <path
        d="M125 52 V112"
        stroke="#17211C"
        strokeWidth="3"
      />

      {/* Green scroll wheel */}
      <rect
        x="113"
        y="76"
        width="24"
        height="43"
        rx="11"
        fill="#059669"
        stroke="#17211C"
        strokeWidth="3"
      />

      {/* Mouse bottom contour */}
      <path
        d="M47 195 C65 232 94 247 125 247 C156 247 185 232 203 195"
        stroke="#17211C"
        strokeWidth="2"
        opacity="0.5"
      />
    </svg>
  );
}
