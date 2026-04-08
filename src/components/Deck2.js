

export const createDeck2 = () => {
  const suits = ["♠", "♥", "♦", "♣"];
  const values = [
    { name: "A", val: 14 },
    { name: "2", val: 2 },
    { name: "3", val: 3 },
    { name: "4", val: 4 },
    { name: "5", val: 5 },
    { name: "6", val: 6 },
    { name: "7", val: 7 },
    { name: "8", val: 8 },
    { name: "9", val: 9 },
    { name: "10", val: 10 },
    { name: "J", val: 11 },
    { name: "Q", val: 12 },
    { name: "K", val: 13 }
  ];

  let deck = [];
  suits.forEach(suit => {
    values.forEach(v => {
      deck.push({ suit, ...v });
    });
  });

  return shuffle(deck);
};

export const shuffle = (deck) => {
  return [...deck].sort(() => Math.random() - 0.5);
};