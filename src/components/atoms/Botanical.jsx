export function Sprig({ flower = false }) {
  return (
    <svg aria-hidden="true" className="sprig" viewBox="-48 -55 96 108" fill="none">
      <path d="M0 0Q-5-24 23-38M0 0Q6 15 22 19" stroke="#576641" strokeWidth="1.5" />
      <path fill="#63744f" d="M-1-6Q-29-10-34-39Q-7-35-1-6M8-24Q14-48 39-47Q33-29 8-24" />
      <path fill="#95a06c" d="M0-8Q14-29 38-18Q26-3 0-8M0 2Q-8 28-35 28Q-28 5 0 2" />
      <path stroke="#e7e2d6" strokeWidth=".85" d="M-28-33L0-5L29-16M9-25L33-44M-1 3L-29 25" />
      {flower && <g transform="translate(21 20)">
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 40})`} fill={i%2 ? "#bb502e" : "#db713a"}
            d="M0 0C-18-19 0-28 5-18Q10-10 0 0" />
        ))}
        <circle r="7" fill="#efb241" /><circle r="3.5" fill="#8d452b" />
      </g>}
    </svg>
  );
}

export function TrailSegment() {
  return (
    <span aria-hidden="true" className="trail-segment">
      <svg viewBox="0 0 60 200" preserveAspectRatio="none">
        <path d={"M30 0 q-30 5 0 10" + " t0 10".repeat(19)} pathLength="1" fill="none"
          stroke="#687653" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}
