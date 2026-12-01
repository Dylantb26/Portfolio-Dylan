import type { CSSProperties } from "react";
import "./WelcomePopup.css";

const colors = ["#ff577f", "#ffc857", "#38c9a9", "#6c63ff", "#40c9ff"];

const confetti = Array.from({ length: 250 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  delay: `${Math.random() * 2}s`,
  color: colors[i % colors.length],
  rotation: `${Math.random() * 720}deg`,
  drift: `${Math.random() * 200 - 100}px`,
}));


export default function WelcomePopup() {
  return (
    <div className="celebration" aria-hidden="true">
      {confetti.map((piece) => (
        <span
          key={piece.id}
          className="confetti-piece"
            style={
              {
                left: piece.left,
                top: piece.top,
                backgroundColor: piece.color,
                animationDelay: piece.delay,
                "--rotation": piece.rotation,
                "--drift": piece.drift,
              } as CSSProperties
            }
        />
      ))}
    </div>
  );
}