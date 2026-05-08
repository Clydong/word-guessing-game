import { useEffect, useState } from "react";
import { auth, db } from "../firebase/firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";

function Profile() {
  const [user, setUser]           = useState(null);
  const [userScores, setUserScores] = useState([]);
  const [loading, setLoading]     = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        const q = query(
          collection(db, "scores"),
          where("userEmail", "==", currentUser.email)
        );
        const snapshot = await getDocs(q);
        setUserScores(snapshot.docs.map((doc) => doc.data()));
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const totalScore = userScores.reduce((sum, s) => sum + (s.score || 0), 0);

  if (loading) {
    return (
      <div className="container" style={{ textAlign: "center" }}>
        <p>Loading profile…</p>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Profile</h1>

      {user ? (
        <>
          <div className="profile-card">
            <h3>Account Info</h3>
            <p>
              <strong>Email:</strong> {user.email}
            </p>
            <p>
              <strong>User ID:</strong>{" "}
              <span className="text-muted" style={{ fontSize: "0.8rem" }}>
                {user.uid}
              </span>
            </p>
          </div>

          <div className="score-card" style={{ marginTop: "16px" }}>
            <h3>Score Summary</h3>
            <p>
              <strong>Total Score:</strong> {totalScore} pts
            </p>
            <p>
              <strong>Games Played:</strong> {userScores.length}
            </p>
          </div>

          {userScores.length > 0 && (
            <div style={{ marginTop: "16px" }}>
              <h2>Game History</h2>
              {userScores.map((s, index) => (
                <div
                  key={index}
                  className="score-card"
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}
                >
                  <span className="text-muted">Game {index + 1}</span>
                  <strong style={{ color: "var(--accent)" }}>{s.score} pts</strong>
                </div>
              ))}
            </div>
          )}

          {userScores.length === 0 && (
            <div className="game-box" style={{ textAlign: "center", marginTop: "16px" }}>
              <p>No scores yet. <a href="/play" style={{ color: "var(--accent)", fontWeight: 600 }}>Start playing!</a></p>
            </div>
          )}
        </>
      ) : (
        <div className="settings-box" style={{ textAlign: "center" }}>
          <p>Please <a href="/login" style={{ color: "var(--accent)", fontWeight: 600 }}>log in</a> to view your profile.</p>
        </div>
      )}
    </div>
  );
}

export default Profile;