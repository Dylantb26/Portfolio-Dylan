import { useState } from "react";
import "./WelcomePopup.css";

const confetti = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  x: `${Math.random() * 100}%`,
  delay: `${Math.random() * 0.25}s`,
  color: ["#ff577f", "#ffc857", "#38c9a9", "#6c63ff"][i % 4],
  rotation: `${Math.random() * 360}deg`,
}));

export default function WelcomePopup() {
  const [isOpen, setIsOpen] = useState(true);
  const [isClosing, setIsClosing] = useState(false);

  function closePopup() {
    if (isClosing) return;

    setIsClosing(true);
    window.setTimeout(() => setIsOpen(false), 700);
  }

  if (!isOpen) return null;

  return (
    <div
      className={`popup-backdrop ${isClosing ? "is-closing" : ""}`}
      onClick={(event) => {
        if (event.target === event.currentTarget) closePopup();
      }}
    >
      {isClosing &&
        confetti.map((piece) => (
          <span
            key={piece.id}
            className="confetti-piece"
            style={
              {
                left: piece.x,
                backgroundColor: piece.color,
                animationDelay: piece.delay,
                "--rotation": piece.rotation,
              } as React.CSSProperties
            }
          />
        ))}

      <section
        className="welcome-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
      >
        <button
          className="popup-close"
          onClick={closePopup}
          aria-label="Close welcome message"
        >
          ×
        </button>

        <h2 id="welcome-title">Welcome to my portfolio!</h2>
        <p>
          Thanks for stopping by. Have a look around, explore my projects, and
          feel free to get in touch.
        </p>

        <button className="popup-continue" onClick={closePopup}>
          Let’s go!
        </button>
      </section>
    </div>
  );
}