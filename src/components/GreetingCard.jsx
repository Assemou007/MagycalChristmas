export default function GreetingCard({ name, onMakeAnother }) {
  return (
    <div className="greeting-card">
      <div className="card-corner">✦</div>
      <div className="mini-label">UN MESSAGE RIEN QUE POUR TOI</div>
      <div className="big-star">✧</div>
      <h1>
        Joyeux Noël,
        <br />
        <em id="recipientName">{name}</em> !
      </h1>
      <p className="wish">
        Que cette fête t’apporte de beaux sourires, des instants chaleureux et
        mille petites raisons d’espérer. Que la douceur de Noël illumine ton
        chemin aujourd’hui et tout au long de la nouvelle année.
      </p>
      <div className="ornament">❄　✦　❄</div>
      <p className="signature">Avec toute mon affection</p>
      <button
        className="primary-button"
        id="makeAnother"
        type="button"
        onClick={onMakeAnother}
      >
        Envoyer un vœu à mon tour <span>→</span>
      </button>
      <div className="card-corner bottom">✦</div>
    </div>
  );
}
