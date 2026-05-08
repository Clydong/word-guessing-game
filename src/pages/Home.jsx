function Home() {
  return (
    <>
      <main id="main-content">
        <div className="container">
          <h1>Word Guessing Game</h1>
          <p style={{ textAlign: "center", maxWidth: "100%" }}>
            Guess the hidden word and earn points!
          </p>
          <div className="game-box" style={{ textAlign: "center", marginTop: "24px" }}>
            <h3>How to Play</h3>
            <p>Navigate to <strong>Play</strong> to start guessing words.</p>
            <p>Every correct guess earns you <strong>10 points</strong>.</p>
            <p>Check the <strong>Leaderboard</strong> to see top scores.</p>
          </div>
          <div style={{ marginTop: "24px" }}>
            <a href="/play">
              <button type="button">Start Playing</button>
            </a>
          </div>
        </div>
      </main>
    </>
  );
}

export default Home;