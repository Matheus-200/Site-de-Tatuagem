import CONFIG from "../config";
import "../styles/Hero.css";

export default function Hero() {
  function scrollTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="inicio" className="hero">
      {/* Foto de fundo: coloque em public/fotos/hero-bg.jpg */}
      <div className="hero-bg" />
      <div className="hero-overlay" />

      <div className="hero-content">
        <span className="hero-badge">{CONFIG.slogan}</span>

        <h1 className="hero-title">
          {/* Divide o nome artístico na primeira palavra e o restante */}
          {CONFIG.nomeArtistico.split(" ")[0]}
          <br />
          <span>{CONFIG.nomeArtistico.split(" ").slice(1).join(" ")}</span>
        </h1>

        <p className="hero-sub">
          Tatuadora · {CONFIG.cidade}
        </p>

        <div className="hero-btns">
          <button className="btn" onClick={() => scrollTo("portfolio")}>
            Ver Portfólio
          </button>
          <button className="btn btn-solid" onClick={() => scrollTo("contato")}>
            Agendar
          </button>
        </div>
      </div>
    </section>
  );
}
