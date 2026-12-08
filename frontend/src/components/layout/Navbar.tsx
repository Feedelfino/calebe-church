import { useEffect, useRef, useState } from "react";
import "../../styles/navbar.css";

const WHATSAPP_URL =
  "https://wa.me/5511974137435?text=" +
  encodeURIComponent(
    "Olá! Paz do Senhor! Vim pelo site da Calebe Church e gostaria de mais informações."
  );

function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);
  const [contatoAberto, setContatoAberto] = useState(false);
  const contatoRef = useRef<HTMLDivElement | null>(null);

  function fecharMenus() {
    setMenuAberto(false);
    setContatoAberto(false);
  }

  useEffect(() => {
    function handleClickFora(event: MouseEvent) {
      if (
        contatoRef.current &&
        !contatoRef.current.contains(event.target as Node)
      ) {
        setContatoAberto(false);
      }
    }

    document.addEventListener("mousedown", handleClickFora);
    return () => document.removeEventListener("mousedown", handleClickFora);
  }, []);

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <h2 className="navbar-logo">Calebe Church</h2>

        <button
          className="navbar-toggle"
          type="button"
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          onClick={() => setMenuAberto(!menuAberto)}
        >
          {menuAberto ? "✕" : "☰"}
        </button>

        <nav
          className={`navbar-menu ${
            menuAberto ? "navbar-menu-open" : ""
          }`}
        >
          <a href="#home" onClick={fecharMenus}>Home</a>
          <a href="#sobre" onClick={fecharMenus}>Sobre</a>
          <a href="#services" onClick={fecharMenus}>Programação</a>
          <a href="#ministries" onClick={fecharMenus}>Ministérios</a>
          <a href="#naf" onClick={fecharMenus}>NAF</a>

          <div className="navbar-contact-dropdown" ref={contatoRef}>
            <button
              type="button"
              className="navbar-contact-trigger"
              aria-expanded={contatoAberto}
              onClick={() => setContatoAberto(!contatoAberto)}
            >
              Contato ▾
            </button>

            {contatoAberto && (
              <div className="navbar-contact-menu">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={fecharMenus}
                >
                  WhatsApp
                </a>
                <a
                  href="https://instagram.com/calebechurch"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={fecharMenus}
                >
                  Instagram
                </a>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
