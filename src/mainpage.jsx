import Quote from "./components/quote.jsx";
import "./App.css";
import { useState, useEffect } from "react";
import Quot from "./components/assets/quotes.js";
import Popup from "./components/popup.jsx";
import "./mainpage.css";
import { useNavigate, useLocation } from "react-router-dom";

function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const [pop, setpop] = useState(false);

  // ---------------- OPEN POPUP WHEN COMING FROM TODO PAGE ----------------
  useEffect(() => {
    if (location.state?.openPopup) {
      setpop(true);
    }
  }, [location.state]);

  // ---------------- LOGOUT (COOKIE BASED) ----------------
  const handleLogout = async () => {
    try {
      await fetch("http://localhost:3000/logout", {
        method: "POST",
        credentials: "include", // 🍪 REQUIRED
      });
    } catch (err) {
      console.error("Logout error:", err);
    }

    navigate("/login");
  };

  return (
    <div className="maincont">
      <Quote quote={Quot.quote} person={Quot.person} />

      {pop && <Popup closePopup={() => setpop(false)} />}

      <div className="ender">
        <button
          onClick={() => {
            setpop(true);
          }}
          role="button"
          className="golden-button"
        >
          <span className="golden-text">Get Started</span>
        </button>

        <button
          className="logout-btn golden-button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default App;
