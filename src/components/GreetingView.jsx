import GreetingCard from "./GreetingCard.jsx";
import SantaIntro from "./SantaIntro.jsx";
import SharePanel from "./SharePanel.jsx";

export default function GreetingView({
  name,
  revealed,
  shareStatus,
  onShare,
  onCopy,
  onMakeAnother,
}) {
  return (
    <section
      className={`greeting-view${revealed ? " show-card" : ""}`}
      id="greetingView"
      aria-live="polite"
    >
      <SantaIntro />
      <div className={`stage${revealed ? " revealed" : ""}`} id="cardStage">
        <div className="curtain curtain-left" aria-hidden="true" />
        <div className="curtain curtain-right" aria-hidden="true" />
        <GreetingCard name={name} onMakeAnother={onMakeAnother} />
      </div>
      <SharePanel status={shareStatus} onShare={onShare} onCopy={onCopy} />
    </section>
  );
}
