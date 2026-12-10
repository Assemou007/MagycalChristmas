export default function HangingOrnaments({ className = "" }) {
  return (
    <div className={`hanging-ornaments ${className}`.trim()} aria-hidden="true">
      <span className="hanging-ornament hanging-ornament--a">
        <span className="hanging-wire" />
        <span className="hanging-bauble hanging-bauble--red">✦</span>
      </span>
      <span className="hanging-ornament hanging-ornament--b">
        <span className="hanging-wire" />
        <span className="hanging-bauble hanging-bauble--gold">✧</span>
      </span>
      <span className="hanging-ornament hanging-ornament--c">
        <span className="hanging-wire" />
        <span className="hanging-bauble hanging-bauble--ivory">✦</span>
      </span>
    </div>
  );
}
