import "./styles/global.css";

import Header    from "./components/Header";
import Hero      from "./components/Hero";
import Portfolio from "./components/Portfolio";
import Galeria   from "./components/Galeria";
import Estilos   from "./components/Estilos";
import Avaliacoes from "./components/Avaliacoes";
import Contato   from "./components/Contato";
import Footer    from "./components/Footer";

export default function App() {
  return (
    <> 
      <main>
        <Hero />
        <Portfolio />
        <Galeria />
        <Estilos />
        <Contato />
      </main>
      <Footer />
    </>
  );
}

/*  Foi tirado o Header, caso um dia retorne, só colocar o <Header /> acima do <main>  */
/*  Foi tirado o Avaliações, caso um dia retorne, só colocar o <Avaliacoes /> acima do <main>  */