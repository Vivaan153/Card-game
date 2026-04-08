import { useState, useRef, useEffect, useContext } from "react";
import { createDeck2 } from "./Deck2";
import Card from "./Card";
import { ScoreContext } from "../context/scoreContext";

export default function HigherLower() {
  const { score, addPoints } = useContext(ScoreContext);
  
  const [deck, setDeck] = useState(() => {
    const d = createDeck2();
    return d.slice(1);
  });
  const [current, setCurrent] = useState(() => createDeck2()[0]);
  const [previous, setPrevious] = useState(null);
  const [result, setResult] = useState(null);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [cardKey, setCardKey] = useState(0);
  const [streakClass, setStreakClass] = useState("");
  

  const [currentBet, setCurrentBet] = useState("");

  const guess = (type) => {
    const betAmount = Number(currentBet);


    if (!currentBet || betAmount <= 0) {
      alert("Please enter a bet amount.");
      return;
    }
    if (betAmount > score) {
      alert("You don't have enough points!");
      return;
    }
    if (deck.length === 0) return;

   
    addPoints(-betAmount);

    const nextIdx = Math.floor(Math.random() * deck.length);
    const nextCard = deck[nextIdx];
    const newDeck = deck.filter((_, i) => i !== nextIdx);

    const correct =
      (type === "higher" && nextCard.val >= current.val) ||
      (type === "lower" && nextCard.val <= current.val);

    const newStreak = correct ? streak + 1 : 0;
    setStreak(newStreak);
    if (newStreak > bestStreak) setBestStreak(newStreak);

    if (correct) {
      
      const payout = betAmount * newStreak * 0.5;

      addPoints(betAmount + payout);
      
      setStreakClass("bouncing");
      setTimeout(() => setStreakClass(""), 500);
      setResult({ type: "win", emoji: "✅", text: `Correct! Won ${payout} extra!` });
    } else {
      setResult({ type: "lose", emoji: "❌", text: "Wrong! Bet lost." });
    }

    setPrevious(current);
    setCurrent(nextCard);
    setDeck(newDeck);
    setCardKey(k => k + 1);
  };

  const reset = () => {
    const d = createDeck2();
    setCurrent(d[0]);
    setDeck(d.slice(1));
    setPrevious(null);
    setResult(null);
    setStreak(0);
    setCardKey(0);
  };

  const deckEmpty = deck.length === 0;
  const streakEmoji = streak >= 10 ? "🔥🔥🔥" : streak >= 5 ? "🔥🔥" : streak >= 2 ? "🔥" : "🎯";

  return (
    <div className="game-wrapper">
      <div>
        <h2 className="game-title">Higher or Lower</h2>
        <p className="game-subtitle">Guess the next card's value</p>
      </div>

      <div className="stat-strip">
        <div className="stat-item">
          <span className="stat-value">{streak}</span>
          <span className="stat-label">Streak</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{bestStreak}</span>
          <span className="stat-label">Best</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{deck.length}</span>
          <span className="stat-label">Remaining</span>
        </div>
      </div>

      {/* Betting UI */}
      <div className="betting-ui" style={{ marginBottom: "20px", textAlign: "center" }}>
        <label style={{ marginRight: "10px", color: "var(--gold)" }}>Bet for this guess:</label>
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
        <div className="hl-center">
          <div className="hl-cards-display">
            <div className="hl-card-section">
              <span className="hl-card-label">Previous</span>
              {previous
                ? <Card key={`prev-${cardKey}`} card={previous} size="large" />
                : <div style={{ width: 100, height: 145, border: "2px dashed rgba(201,168,76,0.2)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ color: "rgba(201,168,76,0.2)", fontSize: 28 }}>?</span>
                  </div>
              }
            </div>

            <div className="hl-arrow">→</div>

            <div className="hl-card-section">
              <span className="hl-card-label">Current</span>
              <Card key={`curr-${cardKey}`} card={current} size="large" />
            </div>
          </div>

          <div className="streak-display">
            <span className="streak-flames">{streakEmoji}</span>
            <div>
              <div className={`streak-number ${streakClass}`}>{streak}</div>
              <div className="streak-label">streak</div>
            </div>
          </div>

          {result && (
            <div className={`game-result ${result.type}`} style={{ width: "100%", maxWidth: 320 }}>
              <span className="game-result-emoji">{result.emoji}</span>
              <span className="game-result-text">{result.text}</span>
            </div>
          )}

          <div className="guess-btns">
            <button className="btn btn-higher" onClick={() => guess("higher")} disabled={deckEmpty}>
              ↑ Higher
            </button>
            <button className="btn btn-lower" onClick={() => guess("lower")} disabled={deckEmpty}>
              ↓ Lower
            </button>
          </div>
        </div>
      </div>

      <div className="btn-row">
        <button className="btn btn-secondary" onClick={reset}>
          ↩ New Game
        </button>
      </div>
    </div>
  );
}