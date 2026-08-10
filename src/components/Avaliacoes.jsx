import CONFIG from "../config";
import "../styles/Avaliacoes.css";

export default function Avaliacoes() {
  return (
    <section id="avaliacoes" className="section">
      <div className="container">
        <h2 className="section-title">Avaliações</h2>
        <div className="divider" />

        <div className="avaliacoes-grid">
          {CONFIG.avaliacoes.map((av, i) => (
            <div className="avaliacao-card reveal" key={i}>
              <div className="estrelas">★★★★★</div>
              <p className="avaliacao-texto">"{av.texto}"</p>
              <div className="avaliacao-autor">{av.autor}</div>
              <div className="avaliacao-detalhe">{av.detalhe}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
