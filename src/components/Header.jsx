import { useState, useEffect } from "react";
import CONFIG from "../config";
import "../styles/Header.css";

// Hook: detecta scroll para adicionar sombra ao header
function useScrolled(threshold = 50) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

// Scroll suave para uma seção pelo ID
function scrollTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

const NAV_ITEMS = [
  { label: "Início",    id: "inicio"    },
  { label: "Portfólio", id: "portfolio" },
  { label: "Galeria",   id: "galeria"   },
  { label: "Estilos",   id: "estilos"   },
  { label: "Contato",   id: "contato"   },
];

export default function Header() {
  const scrolled     = useScrolled();
  const [open, setOpen] = useState(false);

  function handleNav(id) {
    scrollTo(id);
    setOpen(false);
  }

  return (
    <header className={scrolled ? "scrolled" : ""}>
      <nav>
        {/* LOGO */}
        <div className="logo" onClick={() => handleNav("inicio")}>
          <div className="logo-icon">
            {/*
              Para usar sua logo como imagem:
              <img src="/fotos/logo.png" alt="Logo" />

              Ou mantenha o emoji abaixo enquanto não tiver a logo:
            */}
            🖤
          </div>
          <span className="logo-text">{CONFIG.nomeArtistico.toUpperCase()}</span>
        </div>

        {/* Hambúrguer (mobile) */}
        <button
          className="nav-toggle"
          aria-label="Abrir menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        {/* Links de navegação */}
        <ul className={`nav-links ${open ? "open" : ""}`}>
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a onClick={() => handleNav(item.id)}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
