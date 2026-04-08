import { useState, useContext } from "react";
import { createDeck2 } from "./Deck2";
import Card from "./Card";
import { ScoreContext } from "../context/scoreContext";

export default function War() {
  const { score, addPoints } = useContext(ScoreContext);
  
  const [deck, setDeck] = useState(createDeck2());
  const [playerCard, setPlayerCard] = useState(null);
  const [cpuCard, setCpuCard] = useState(null);
  const [result, setResult] = useState(null);
  const [playerScore, setPlayerScore] = useState(0);
  const [cpuScore, setCpuScore] = useState(0);
  const [drawKey, setDrawKey] = useState(0);

  // Betting States
  const [currentBet, setCurrentBet] = useState("");
  const [activeBet, setActiveBet] = useState(0);

  const draw = () => {
    const betAmount = Number(currentBet);


    if (betAmount <= 0 || isNaN(betAmount)) {
      alert("Please enter a bet amount.");
      return;
    }
    if (betAmount > score) {
      alert("You don't have enough points!");
      return;
    }

    if (deck.length < 2) {
      setResult({ type: "tie", emoji: "🃏", text: "Deck exhausted!" });
      return;
    }

    addPoints(-betAmount);
    setActiveBet(betAmount);

    const pc = deck[0];
    const cc = deck[1];
    setPlayerCard(pc);
    setCpuCard(cc);
    setDeck(deck.slice(2));
    setDrawKey(k => k + 1);

    if (pc.val > cc.val) {
      setResult({ type: "win", emoji: "🏆", text: "Player wins this round!" });
      setPlayerScore(s => s + 1);
      addPoints(betAmount * 2); // Return bet + win
    } else if (cc.val > pc.val) {
      setResult({ type: "lose", emoji: "🤖", text: "CPU wins this round!" });
      setCpuScore(s => s + 1);
      // Points already gone
    } else {
      setResult({ type: "tie", emoji: "⚡", text: "War! It's a tie!" });
      addPoints(betAmount); // Return bet
    }
    
    setActiveBet(0);
  };

  const reset = () => {
    setDeck(createDeck2());
    setPlayerCard(null);
    setCpuCard(null);
    setResult(null);
    setPlayerScore(0);
    setCpuScore(0);
    setDrawKey(0);
    setActiveBet(0);
  };

  const deckEmpty = deck.length < 2;

  return (
    <div className="game-wrapper">
      <div>
        <h2 className="game-title">War</h2>
        <p className="game-subtitle">Highest card takes the round</p>
      </div>

      <div className="stat-strip">
        <div className="stat-item">
          <span className="stat-value" style={{ color: "#2ecc71" }}>{playerScore}</span>
          <span className="stat-label">Player</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{deck.length}</span>
          <span className="stat-label">Cards Left</span>
        </div>
        <div className="stat-item">
          <span className="stat-value" style={{ color: "#e74c3c" }}>{cpuScore}</span>
          <span className="stat-label">CPU</span>
        </div>
      </div>

      {/* Betting UI */}
      <div className="betting-ui" style={{ marginBottom: "20px", textAlign: "center" }}>
        <label style={{ marginRight: "10px", color: "var(--gold)" }}>Bet Per Round:</label>
        <input 
          type="number" 
          placeholder="Min 1"
          value={currentBet} 
          onChange={(e) => setCurrentBet(e.target.value)}
          onBlur={() => {
            if (currentBet !== "") {
              const val = Math.min(score, Number(currentBet));
              setCurrentBet(val > 0 ? val : ""); 
            }
          }}
          style={{ width: "80px", background: "#1a1a1a", color: "white", border: "1px solid var(--gold)", padding: "5px" }}
        />
      </div>

      <div className="card-table">
        <div className="war-arena">
          <div className="war-player">
            <span className="war-player-label">Player</span>
            <div className={`war-card-slot ${playerCard ? "has-card" : ""}`}>
              {playerCard
                ? <Card key={`p-${drawKey}`} card={playerCard} />
                : <span style={{ color: "rgba(201,168,76,0.2)", fontSize: 32 }}>?</span>
              }
            </div>
          </div>

          <div className="war-vs">VS</div>

          <div className="war-player">
            <span className="war-player-label">CPU</span>
            <div className={`war-card-slot ${cpuCard ? "has-card" : ""}`}>
              {cpuCard
                ? <Card key={`c-${drawKey}`} card={cpuCard} />
                : <span style={{ color: "rgba(201,168,76,0.2)", fontSize: 32 }}>?</span>
              }
            </div>
          </div>
        </div>

        {result && (
          <div className={`game-result ${result.type}`}>
            <span className="game-result-emoji">{result.emoji}</span>
            <span className="game-result-text">{result.text}</span>
          </div>
        )}
      </div>

      <div className="btn-row">
        <button className="btn btn-primary" onClick={draw} disabled={deckEmpty}>
          {playerCard ? "Draw Again" : "Draw Cards"}
        </button>
        <button className="btn btn-secondary" onClick={reset}>
          ↩ Reset
        </button>
      </div>

      {deckEmpty && (
        <p style={{ textAlign: "center", color: "rgba(201,168,76,0.6)", fontSize: 13, fontFamily: "var(--font-display)", letterSpacing: 1 }}>
          Deck exhausted — reset to play again
        </p>
      )}
    </div>
  );
}