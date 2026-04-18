import "./popup.css";
import cancelIcon from "./assets/cancel-svgrepo-com.svg";
import { useState, useEffect } from "react";
import Rightside from "./sideshift.jsx";
import Leftside from "./leftside.jsx";

const Popup = ({ closePopup }) => {
  const [user, setUser] = useState(null);
  const [left, setleft] = useState(true);
  const [right, setright] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3000/me", {
      credentials: "include",
    })
      .then((res) => {
        if (!res.ok) throw new Error("Not authenticated");
        return res.json();
      })
      .then((data) => setUser(data.user))
      .catch(() => setUser(null));
  }, []);

  return (
    <div id="pop" className="popup">
      <div className="Top">
        <span className="name">
          Welcome {user?.name || "User"}!
        </span>

        <img
          src={cancelIcon}
          alt="Close"
          onClick={closePopup}
          style={{ height: "16px", cursor: "pointer" }}
        />
      </div>

      <div className="bottom">
        <div className="head">
          <div
            className="one"
            style={{
              borderBottom: left ? "3px solid black" : "none",
            }}
            onClick={() => {
              setleft(true);
              setright(false);
            }}
          >
            Revision Todo
          </div>

          <div
            className="two"
            style={{
              borderBottom: right ? "3px solid black" : "none",
            }}
            onClick={() => {
              setright(true);
              setleft(false);
            }}
          >
            Your TodoList
          </div>
        </div>

        {right && <Rightside />}
        {left && <Leftside />}
      </div>
    </div>
  );
};

export default Popup;
