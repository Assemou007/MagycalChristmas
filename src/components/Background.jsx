const MOTES = [
  { left: "6%", top: "16%", size: "3px", delay: "0s", duration: "12s", opacity: 0.5 },
  { left: "14%", top: "58%", size: "2px", delay: "-3s", duration: "15s", opacity: 0.38 },
  { left: "22%", top: "32%", size: "4px", delay: "-6s", duration: "13s", opacity: 0.46 },
  { left: "31%", top: "74%", size: "2px", delay: "-1s", duration: "16s", opacity: 0.34 },
  { left: "38%", top: "12%", size: "3px", delay: "-8s", duration: "14s", opacity: 0.42 },
  { left: "46%", top: "48%", size: "2px", delay: "-4s", duration: "12s", opacity: 0.36 },
  { left: "54%", top: "84%", size: "4px", delay: "-9s", duration: "17s", opacity: 0.44 },
  { left: "61%", top: "26%", size: "2px", delay: "-5s", duration: "13s", opacity: 0.4 },
  { left: "69%", top: "62%", size: "3px", delay: "-2s", duration: "15s", opacity: 0.48 },
  { left: "76%", top: "18%", size: "2px", delay: "-7s", duration: "12s", opacity: 0.36 },
  { left: "84%", top: "44%", size: "4px", delay: "-10s", duration: "16s", opacity: 0.44 },
  { left: "91%", top: "72%", size: "3px", delay: "-3s", duration: "14s", opacity: 0.4 },
  { left: "96%", top: "28%", size: "2px", delay: "-11s", duration: "13s", opacity: 0.34 },
  { left: "27%", top: "90%", size: "2px", delay: "-6.5s", duration: "15s", opacity: 0.3 },
  { left: "58%", top: "8%", size: "2px", delay: "-2.5s", duration: "12s", opacity: 0.36 },
  { left: "79%", top: "88%", size: "3px", delay: "-8.5s", duration: "14s", opacity: 0.32 },
];

export default function Background() {
  return (
    <>
      <div className="ambient" aria-hidden="true">
        <div className="ambient__glow ambient__glow--gold" />
        <div className="ambient__glow ambient__glow--aurora" />
        <div className="ambient__glow ambient__glow--night" />
        <div className="bokeh bokeh--one" />
        <div className="bokeh bokeh--two" />
        <div className="bokeh bokeh--three" />
        <div className="bokeh bokeh--four" />
      </div>
      <div className="gold-dust" aria-hidden="true">
        {MOTES.map((mote, index) => (
          <span
            key={`${mote.left}-${mote.top}-${index}`}
            className="gold-mote"
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
              opacity: mote.opacity,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
          />
        ))}
      </div>
      <div className="grain-overlay" aria-hidden="true" />
    </>
  );
}
