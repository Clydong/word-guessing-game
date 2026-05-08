import { useEffect, useState } from "react";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

function Scores() {
  const [scores, setScores]   = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchScores = async () => {
      try {
        const q = query(collection(db, "scores"), orderBy("score", "desc"));
        const snapshot = await getDocs(q);
        setScores(snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
      } catch (e) {
        console.error("Error fetching scores:", e);
      } finally {
        setLoading(false);
      }
    };
    fetchScores();
  }, []);

  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div className="container">
      <h1>Leaderboard</h1>
      <p style={{ textAlign: "center", maxWidth: "100%" }}>
        Top players ranked by score.
      </p>

      <hr className="divider" />

      {loading && (
        <p style={{ textAlign: "center" }} aria-live="polite">
          Loading scores…
        </p>
      )}

      {!loading && scores.length === 0 && (
        <div className="game-box" style={{ textAlign: "center" }}>
          <p>No scores yet. <a href="/play" style={{ color: "var(--accent)", fontWeight: 600 }}>Be the first!</a></p>
        </div>
      )}

      {scores.map((score, index) => (
        <div
          key={score.id}
          className="score-card"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <span style={{ fontSize: "1.25rem", minWidth: "28px" }}>
            {medals[index] ?? `#${index + 1}`}
          </span>
          <span style={{ flex: 1, color: "var(--text-secondary)", fontSize: "0.9rem" }}>
            {score.userEmail ?? score.username ?? "Anonymous"}
          </span>
          <strong style={{ color: "var(--accent)", fontSize: "1.1rem" }}>
            {score.score} pts
          </strong>
        </div>
      ))}
    </div>
  );
}

export default Scores;