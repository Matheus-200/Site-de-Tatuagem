import { useEffect, useRef } from "react";
import CONFIG from "../config";
import "../styles/Portfolio.css";

// Hook de scroll-reveal reutilizável
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            observer.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export default function Portfolio() {
  useReveal();

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <h2 className="section-title">Portfólio</h2>
        <div className="divider" />

        <div className="portfolio-grid">
          {/* --- FOTO DA TATUADORA --- */}
          <div className="portfolio-foto reveal">
            <img src="/fotos/estilos/perfil.jpg" alt={CONFIG.nomeCompleto} />
          </div>

          {/* --- BIO --- */}
          <div className="portfolio-bio reveal">
            <h3>{CONFIG.nomeCompleto}</h3>

            {CONFIG.bio.map((paragrafo, i) => (
              <p key={i}>{paragrafo}</p>
            ))}

            {/* Estatísticas */}
            <div className="portfolio-stats">
              {CONFIG.stats.map((s) => (
                <div className="stat" key={s.label}>
                  <div className="stat-num">{s.numero}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Tags de especialidade */}
            <div className="portfolio-tags">
              {CONFIG.especialidades.map((esp) => (
                <span className="tag" key={esp}>{esp}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
