import SantaArt from "./SantaArt.jsx";

export default function SantaIntro() {
  return (
    <div className="santa-intro" id="santaIntro">
      <div className="santa-glow" />
      <div className="santa-figure" aria-hidden="true">
        <SantaArt />
      </div>
      <p className="santa-line">Ho ho ho ! Une surprise de Noël t'attend…</p>
      <span className="intro-stars" aria-hidden="true">
        ✦　❄　✧
      </span>
    </div>
  );
}
