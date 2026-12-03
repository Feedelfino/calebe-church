import { useEffect, useState } from "react";
import logoCalebe from "../assets/logo-calebe.png";
import "../styles/culto-virada-modal.css";

interface TimeLeft {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
}

const TARGET_DATE = new Date("2026-12-31T22:00:00-03:00").getTime();

function calculateTimeLeft(): TimeLeft | null {
  const now = Date.now();
  const diff = TARGET_DATE - now;

  if (diff <= 0) {
    return null;
  }

  return {
    dias: Math.floor(diff / (1000 * 60 * 60 * 24)),
    horas: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutos: Math.floor((diff / 1000 / 60) % 60),
    segundos: Math.floor((diff / 1000) % 60),
  };
}

export function CultoViradaModal() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(() => calculateTimeLeft());
  const [isOpen, setIsOpen] = useState<boolean>(() => {
    return !sessionStorage.getItem("calebe_virada_2026_seen");
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) {
    return null;
  }

  const handleClose = () => {
    sessionStorage.setItem("calebe_virada_2026_seen", "true");
    setIsOpen(false);
  };

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <>
      {isOpen ? (
        <div className="virada-overlay" onClick={handleClose}>
          <div className="virada-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="virada-close"
              onClick={handleClose}
              aria-label="Fechar aviso"
            >
              ✕
            </button>

            <img src={logoCalebe} alt="Calebe Church" className="virada-logo" />
            <span className="virada-badge">Celebração Especial</span>
            <h2 className="virada-title">Culto da Virada</h2>
            <p className="virada-date">31 de Dezembro de 2026 • às 22h00</p>

            <div className="virada-countdown">
              <div className="virada-box">
                <span className="virada-number">{pad(timeLeft.dias)}</span>
                <span className="virada-label">Dias</span>
              </div>
              <div className="virada-box">
                <span className="virada-number">{pad(timeLeft.horas)}</span>
                <span className="virada-label">Horas</span>
              </div>
              <div className="virada-box">
                <span className="virada-number">{pad(timeLeft.minutos)}</span>
                <span className="virada-label">Min</span>
              </div>
              <div className="virada-box">
                <span className="virada-number">{pad(timeLeft.segundos)}</span>
                <span className="virada-label">Seg</span>
              </div>
            </div>

            <p className="virada-message">
              Venha agradecer a Deus por tudo o que Ele fez em 2026 e consagrar o novo ano na presença do Senhor junto com a sua família!
            </p>

            <a href="#localizacao" className="virada-cta" onClick={handleClose}>
              Como Chegar • Venha nos Visitar
            </a>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="virada-floating-btn"
          onClick={() => setIsOpen(true)}
        >
          ⏳ Culto da Virada ({timeLeft.dias}d {pad(timeLeft.horas)}h)
        </button>
      )}
    </>
  );
}
