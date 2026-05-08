import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home     from "./pages/Home";
import Play     from "./pages/Play";
import Scores   from "./pages/Scores";
import Profile  from "./pages/Profile";
import Settings from "./pages/Settings";
import Login    from "./pages/Login";
import Register from "./pages/Register";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div style={{
      minHeight: "100vh",
      background: darkMode ? "#0f172a" : "var(--bg)",
      color: darkMode ? "#f1f5f9" : "var(--text-primary)",
      transition: "background 0.3s, color 0.3s"
    }}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/"         element={<Home />}                                    />
          <Route path="/play"     element={<Play />}                                    />
          <Route path="/scores"   element={<Scores />}                                  />
          <Route path="/profile"  element={<Profile />}                                 />
          <Route path="/settings" element={<Settings darkMode={darkMode} setDarkMode={setDarkMode} />} />
          <Route path="/login"    element={<Login />}                                   />
          <Route path="/register" element={<Register />}                                />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;