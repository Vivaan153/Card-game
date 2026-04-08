import { useState, useContext } from "react";
import { createDeck } from "./Deck";
import Card from "./Card";
import { ScoreContext } from "../context/scoreContext";

const drawCard = (deck) => ({ card: deck[0], newDeck: deck.slice(1) });

const getTotal = (hand) => {
  let total = 0, aces = 0;
  hand.forEach(card => {
    if (card.name === "A") { aces++; total += 11; }
    else total += card.val;
  });
  while (total > 21 && aces > 0) { total -= 10; aces--; }
  return total;
};

const getResult = (playerTotal, dealerTotal) => {
  if (playerTotal > 21) return { type: "lose", emoji: "💸", text: "Busted! Dealer wins." };
  if (dealerTotal > 21) return { type: "win", emoji: "🎉", text: "Dealer busted! You win!" };
  if (playerTotal > dealerTotal) return { type: "win", emoji: "🏆", text: "You win!" };
  if (dealerTotal > playerTotal) return { type: "lose", emoji: "😞", text: "Dealer wins!" };
  return { type: "tie", emoji: "🤝", text: "Push — It's a tie!" };
};

export default function Blackjack() {
  const { score, addPoints, deductPoints } = useContext(ScoreContext);
  
  const [deck, setDeck] = useState([]);
  const [player, setPlayer] = useState([]);
  const [dealer, setDealer] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [result, setResult] = useState(null);
  const [started, setStarted] = useState(false);
  const [dealKey, setDealKey] = useState(0);
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);

  const [currentBet, setCurrentBet] = useState(10);
  const [activeBet, setActiveBet] = useState(0);

  const startGame = () => {
  const betAmount = Number(currentBet);
  

  if (!currentBet || betAmount <= 0) {
    alert("Please enter a bet amount.");
    return;
  }

  if (betAmount > score) {
    alert(`You only have ${score} points!`);
    return;
  }



    addPoints(-betAmount);
    setActiveBet(betAmount);
    setGameOver(false); 
    setResult(null);

    let d = createDeck();
    const d1 = drawCard(d); d = d1.newDeck;
    const d2 = drawCard(d); d = d2.newDeck;
    const d3 = drawCard(d); d = d3.newDeck;
    
    setPlayer([d1.card, d2.card]);
    setDealer([d3.card]);
    setDeck(d);
    setStarted(true);
    setDealKey(k => k + 1);

};  

  const handleGameOver = (res) => {
    setResult(res);
    setGameOver(true);
    
    if (res.type === "win") {
      setWins(w => w + 1);
      addPoints(activeBet * 2);
    } else if (res.type === "lose") {
      setLosses(l => l + 1);
    } else if (res.type === "tie") {
      addPoints(activeBet); 
    }
    setActiveBet(0);
  };

  const hit = () => {
    const draw = drawCard(deck);
    const newHand = [...player, draw.card];
    setPlayer(newHand);
    setDeck(draw.newDeck);
    
    if (getTotal(newHand) > 21) {
      handleGameOver(getResult(getTotal(newHand), 0));
    }
  };

  const stand = () => {
    let d = [...dealer];
    let currentDeck = [...deck];
    while (getTotal(d) < 16) {
      const draw = drawCard(currentDeck);
      d.push(draw.card);
      currentDeck = draw.newDeck;
    }
    setDealer(d);
    setDeck(currentDeck);
    handleGameOver(getResult(getTotal(player), getTotal(d)));
  };

  const playerTotal = getTotal(player);
  const dealerTotal = getTotal(dealer);

  return (
    <div className="game-wrapper">
      <h2 className="game-title">Blackjack</h2>
      <p className="game-subtitle">Beat the dealer — get to 21</p>

      <div className="stat-strip">
        <div className="stat-item">
          <span className="stat-value">{wins}</span>
          <span className="stat-label">Wins</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{losses}</span>
          <span className="stat-label">Losses</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{activeBet > 0 ? activeBet : "-"}</span>
          <span className="stat-label">Active Bet</span>
        </div>
      </div>

      {(!started || gameOver) && (
        <div className="betting-ui" style={{ marginBottom: "20px", textAlign: "center" }}>
          <label style={{ marginRight: "10px", color: "var(--gold)" }}>Bet Amount:</label>
          <input 
            type="number" 
            value={currentBet} 
            onChange={(e) => setCurrentBet(e.target.value)}
            onBlur={() => {
                // Ensure bet is within valid range when user finishes typing
                const val = Math.max(1, Math.min(score, Number(currentBet)));
                setCurrentBet(val);
            }}
            style={{ width: "80px", background: "#1a1a1a", color: "white", border: "1px solid var(--gold)", padding: "5px" }}
          />
        </div>
      )}

      <div className="card-table">
        <div className="hand-section">
          <div className="hand-label">
            <span className="hand-label-text">Dealer</span>
            {started && <span className="hand-total">{gameOver ? dealerTotal : "?"}</span>}
          </div>
          <div className={`cards-row ${!started ? "empty" : ""}`}>
            {!started && <span className="empty-hand-text">No cards dealt</span>}
            {dealer.map((card, i) => (
              <Card key={`${dealKey}-d-${i}`} card={card} faceDown={i !== 0 && !gameOver} />
            ))}
          </div>
        </div>

        <div className="hand-section">
          <div className="hand-label">
            <span className="hand-label-text">Player</span>
            {started && <span className={`hand-total ${playerTotal > 21 ? "bust" : ""}`}>{playerTotal}</span>}
          </div>
          <div className={`cards-row ${!started ? "empty" : ""}`}>
            {!started && <span className="empty-hand-text">No cards dealt</span>}
            {player.map((card, i) => (
              <Card key={`${dealKey}-p-${i}`} card={card} />
            ))}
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
        <button 
          className="btn btn-primary" 
          onClick={startGame} 
          disabled={started && !gameOver}
        >
          {gameOver || !started ? "Deal Cards" : "Playing..."}
        </button>
        <button className="btn btn-secondary" onClick={hit} disabled={!started || gameOver}>Hit</button>
        <button className="btn btn-danger" onClick={stand} disabled={!started || gameOver}>Stand</button>
      </div>
    </div>
  );
}