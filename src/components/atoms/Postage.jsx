export default function Postage() {
  return (
    <div className="postage" aria-hidden="true">
      <div className="stamp">
        <span>INDIA</span>
        <img src="/Images/valley/valley.webp" alt="" />
        <span>भारत · ₹5</span>
      </div>
      <svg viewBox="0 0 160 90" className="postmark" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="50" cy="45" r="41" />
        <circle cx="50" cy="45" r="36" />
        <path d="M16 32H84 M16 58H84" />
        {[29, 39, 49, 59].map(y => <path key={y} d={`M90 ${y} q18 -10 34 0t34 0`} />)}
        <g fill="currentColor" stroke="none" textAnchor="middle" fontFamily="monospace" fontSize="10">
          <text x="50" y="26">NEW DELHI</text>
          <text x="50" y="52" fontSize="24" fontFamily="Instrument Serif">hm.</text>
          <text x="50" y="71">INDIA</text>
        </g>
      </svg>
    </div>
  );
}
