import React, { useState, useEffect } from "react";
import "./App.css";

const emojis = ["😀", "🎉", "🚀", "🍕", "🐶", "🌈", "❤️", "⚽"];

function shuffleCards() {
  const cards = [...emojis, ...emojis]
    .map((emoji, index) => ({
      id: index,
      emoji,
      flipped: false,
      matched: false,
    }))
    .sort(() => Math.random() - 0.5);

  return cards;
}

export default function App() {
  const [cards, setCards] = useState(shuffleCards());
  const [selected, setSelected] = useState([]);
  const [moves, setMoves] = useState(0);

  useEffect(() => {
    if (selected.length === 2) {
      setMoves((m) => m + 1);

      const [first, second] = selected;

      if (cards[first].emoji === cards[second].emoji) {
        setCards((prev) =>
          prev.map((card, index) =>
            index === first || index === second
              ? { ...card, matched: true }
              : card
          )
        );
        setSelected([]);
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card, index) =>
              index === first || index === second
                ? { ...card, flipped: false }
                : card
            )
          );
          setSelected([]);
        }, 800);
      }
    }
  }, [selected]);

  const flipCard = (index) => {
    if (
      cards[index].flipped ||
      cards[index].matched ||
      selected.length === 2
    )
      return;

    const updated = [...cards];
    updated[index].flipped = true;
    setCards(updated);
    setSelected([...selected, index]);
  };

  const restartGame = () => {
    setCards(shuffleCards());
    setSelected([]);
    setMoves(0);
  };

  const won = cards.every((card) => card.matched);

  return (
    <div className="container">
      <h1>🎮 Emoji Memory Game</h1>

      <h3>Moves: {moves}</h3>

      {won && (
        <div className="win">
          🎉 Congratulations! You Won!
        </div>
      )}

      <button onClick={restartGame}>Restart Game</button>

      <div className="grid">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className={`card ${
              card.flipped || card.matched ? "flip" : ""
            }`}
            onClick={() => flipCard(index)}
          >
            <div className="front">❓</div>
            <div className="back">{card.emoji}</div>
          </div>
        ))}
      </div>
    </div>
  );
}