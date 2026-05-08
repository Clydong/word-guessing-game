import { useState } from "react";
import { db } from "../firebase/firebaseConfig";
import { collection, addDoc } from "firebase/firestore";

const WORDS = ["react", "firebase", "javascript"];

function Play() {
  const [randomWord] = useState(
    () => WORDS[Math.floor(Math.random() * WORDS.length)]
  );
  const [guess, setGuess]       = useState("");
  const [message, setMessage]   = useState("");
  const [correct, setCorrect]   = useState(false);
  const [saving, setSaving]     = useState(false);
  const [attempts, setAttempts] = useState(0);

  const checkGuess = async () => {
    if (!guess.trim()) return;

    const trimmed = guess.trim().toLowerCase();
    setAttempts((a) => a + 1);

    if (trimmed === randomWord) {
      setCorrect(true);
      setMessage("🎉 Correct! Well done!");
      setSaving(true);
      try {
        await addDoc(collection(db, "scores"), {
          username: "Player1",
          score: 10,
          date: new Date(),
        });
      } catch (e) {
        console.error("Error saving score:", e);
      } finally {
        setSaving(false);
      }
    } else {
      setMessage("Not quite — try again!");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") checkGuess();
  };

  return (
    <div className="container">
      <h1>Play Game</h1>
      <p style={{ textAlign: "center", maxWidth: "100%" }}>
        A word has been chosen. Can you guess it?
      </p>

      <div className="game-box">
        <h3>Hint</h3>
        <p>
          The word is <strong>{randomWord.length} letters</strong> long and
          relates to web development.
        </p>
        <p className="text-muted">Attempts so far: {attempts}</p>
      </div>

      <div style={{ marginTop: "24px" }}>
        <label htmlFor="guess-input">Your Guess</label>
        <input
          id="guess-input"
          type="text"
          placeholder="Type your guess here…"
          value={guess}
          onChange={(e) => setGuess(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={correct}
          aria-label="Word guess input"
        />
      </div>

      <button
        type="button"
        onClick={checkGuess}
        disabled={correct || !guess.trim() || saving}
        aria-busy={saving}
      >
        {saving ? "Saving score…" : correct ? "Correct! ✓" : "Submit Guess"}
      </button>

      {message && (
        <h2
          role="status"
          aria-live="polite"
          style={{
            color: correct ? "var(--success)" : "var(--warning)",
            marginTop: "16px",
          }}
        >
          {message}
        </h2>
      )}

      {correct && (
        <div style={{ marginTop: "16px" }}>
          <a href="/scores">
            <button type="button" className="btn-secondary" style={{ width: "100%" }}>
              View Leaderboard
            </button>
          </a>
        </div>
      )}
    </div>
  );
}

export default Play;