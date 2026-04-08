import React from "react";

const SUIT_SYMBOLS = { "♥": "♥", "♦": "♦", "♠": "♠", "♣": "♣" };

export default function Card({ card, faceDown = false, size = "normal", animKey }) {
  const isRed = card && (card.suit === "♥" || card.suit === "♦");
  const colorClass = isRed ? "red" : "black";
  const sizeClass = size === "large" ? "hl-big-card" : "";

  if (faceDown) {
    return (
      <div className={`playing-card face-down ${sizeClass}`} key={animKey}>
        <div className="card-back-icon">🂠</div>
      </div>
    );
  }

  if (!card) return null;

  return (
    <div className={`playing-card ${colorClass} ${sizeClass}`} key={animKey}>
      <div className="card-corner">
        <div className="card-rank">{card.name}</div>
        <div className="card-suit-small">{card.suit}</div>
      </div>
      <div className="card-center">{card.suit}</div>
      <div className="card-corner bottom">
        <div className="card-rank">{card.name}</div>
        <div className="card-suit-small">{card.suit}</div>
      </div>
    </div>
  );
}
