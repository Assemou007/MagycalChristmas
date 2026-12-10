import Scene from "./Scene.jsx";

export default function Hero({
  recipient,
  onRecipientChange,
  onSubmit,
  recipientRef,
}) {
  return (
    <section className="hero" id="homeView">
      <div className="eyebrow">
        <span>✧</span> LA SAISON DES PETITES ATTENTIONS <span>✧</span>
      </div>
      <h1>
        Faites briller
        <br />
        <em>la magie de Noël</em>
      </h1>
      <p className="intro">
        Un prénom, un lien, et une jolie surprise à partager avec ceux qui comptent.
      </p>

      <Scene />

      <form className="create-card" id="createForm" onSubmit={onSubmit}>
        <label htmlFor="recipient">À qui souhaitez-vous envoyer un vœu ?</label>
        <div className="input-row">
          <input
            id="recipient"
            name="recipient"
            ref={recipientRef}
            maxLength={45}
            autoComplete="name"
            placeholder="Écrivez son prénom…"
            value={recipient}
            onChange={(event) => onRecipientChange(event.target.value)}
            required
          />
          <button className="primary-button" type="submit">
            Créer ma carte <span>→</span>
          </button>
        </div>
        <p className="form-note">Votre carte sera accessible grâce à un lien personnel.</p>
      </form>
      <div className="share-hint">
        FAIT AVEC <span>♥</span> POUR ÊTRE PARTAGÉ
      </div>
    </section>
  );
}
