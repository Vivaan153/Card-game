import { useState, useContext } from "react";
import Blackjack from "./components/Blackjack";
import War from "./components/War";
import HigherLower from "./components/HigherLower";
import { ScoreContext } from "./context/scoreContext";
import "./App.css";

const GAMES = [
  { id: "Blackjack", label: "Blackjack", icon: "🃏", desc: "Beat the dealer to 21" },
  { id: "War",       label: "War",       icon: "⚔️", desc: "Highest card wins" },
  { id: "HigherLower", label: "Higher or Lower", icon: "🎯", desc: "Guess the next card" },
];

export default function App() {
  const [selectedGame, setSelectedGame] = useState(null);
  const { score, addPoints, resetScore } = useContext(ScoreContext);

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-ornament">♠ &nbsp; ♥ &nbsp; ♣ &nbsp; ♦</div>
        <h1>The Royal Parlour</h1>
        
        {/* Wallet / Score Display */}
        <div className="score-display" style={{ margin: "10px 0", color: "var(--gold)" }}>
          <h2 style={{ fontSize: "2rem" }}>💰 {score}</h2>
          <div className="score-controls">
            <button onClick={() => addPoints(50)} className="nav-btn" style={{ padding: "5px 10px", margin: "5px" }}>
              +50 Points
            </button>
            <button onClick={resetScore} className="nav-btn" style={{ padding: "5px 10px", margin: "5px" }}>
              Reset
            </button>
          </div>
        </div>

        <div className="header-suits">♠ ♥ ♣ ♦</div>
      </header>

      <nav className="app-nav">
        {GAMES.map(g => (
          <button
            key={g.id}
            className={`nav-btn ${selectedGame === g.id ? "active" : ""}`}
            onClick={() => setSelectedGame(g.id)}
          >
            <span>{g.icon} {g.label}</span>
          </button>
        ))}
      </nav>

      <div className="game-area">
        {selectedGame === "Blackjack" && <Blackjack />}
        {selectedGame === "War" && <War />}
        {selectedGame === "HigherLower" && <HigherLower />}
        {!selectedGame && (
          <div className="welcome-screen">
            <span className="welcome-icon">🎰</span>
            <h2>Welcome to the Table</h2>
            <p>Choose a game above and let fortune decide your fate. Cards await.</p>
            <div className="game-list">
              {GAMES.map(g => (
                <div key={g.id} className="game-list-item" onClick={() => setSelectedGame(g.id)}
                  style={{ cursor: "pointer" }}>
                  <span className="game-list-item-icon">{g.icon}</span>
                  <div>
                    <strong style={{ color: "var(--gold)", fontFamily: "var(--font-display)", letterSpacing: 1 }}>{g.label}</strong>
                    <div style={{ fontSize: 12, marginTop: 2 }}>{g.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <footer className="app-footer">
        ♠ &nbsp; THE ROYAL PARLOUR &nbsp; ♦ &nbsp; 
      </footer>
    </div>
  );
}