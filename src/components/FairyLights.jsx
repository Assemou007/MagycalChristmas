const BULBS = [
  { left: 3, top: 32, color: "#f9efcf", delay: "0s" },
  { left: 11, top: 58, color: "#e8ca7f", delay: "-0.4s" },
  { left: 21, top: 72, color: "#f9efcf", delay: "-0.9s" },
  { left: 31, top: 74, color: "#d94a55", delay: "-1.3s" },
  { left: 41, top: 62, color: "#e8ca7f", delay: "-1.7s" },
  { left: 50, top: 46, color: "#f9efcf", delay: "-2.1s" },
  { left: 59, top: 52, color: "#e8ca7f", delay: "-0.7s" },
  { left: 69, top: 68, color: "#f9efcf", delay: "-1.1s" },
  { left: 79, top: 74, color: "#d94a55", delay: "-1.5s" },
  { left: 89, top: 64, color: "#e8ca7f", delay: "-1.9s" },
  { left: 97, top: 38, color: "#f9efcf", delay: "-2.3s" },
];

export default function FairyLights({ className = "" }) {
  return (
    <div className={`fairy-lights ${className}`.trim()} aria-hidden="true">
      <svg
        className="fairy-lights__wire"
        viewBox="0 0 100 12"
        preserveAspectRatio="none"
      >
        <path
          d="M0 2 Q 25 11 50 5 T 100 2"
          fill="none"
          stroke="rgba(232, 202, 127, 0.4)"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {BULBS.map((bulb, index) => (
        <span
          key={`${bulb.left}-${index}`}
          className="fairy-lights__bulb"
          style={{
            left: `${bulb.left}%`,
            top: `${bulb.top}%`,
            "--bulb-color": bulb.color,
            animationDelay: bulb.delay,
          }}
        />
      ))}
    </div>
  );
}
