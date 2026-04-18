import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();

  const handleSuccess = async (res) => {
    const googleToken = res.credential;

    try {
      const response = await fetch("http://localhost:3000/auth/google", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include", // 🍪 IMPORTANT
        body: JSON.stringify({ token: googleToken }),
      });

      const data = await response.json();

      if (data.success) {

        navigate("/");
      }
    } catch (err) {
      console.error("Login error:", err);
    }
  };

  return (
    <div className="page">
      <div className="loginmini">
        <h2>Continue with Google</h2>
        <div className="gg">
          <GoogleLogin
            onSuccess={handleSuccess}
            onError={() => console.log("Login Failed")}
          />
        </div>
      </div>
    </div>
  );
}

export default Login;
