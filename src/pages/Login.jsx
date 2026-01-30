import { useState } from "react";
import users from "../data/users.json";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        const user = users.find(
            (u) => u.email === email && u.password === password
        );

        if (user) {
            localStorage.setItem("isLoggedIn", "true");
            navigate("/movies");
        } else {
            setError("Invalid email or password");
        }
    };

    return (
        <div className="login-page">
            <video autoPlay loop muted playsInline className="video-background">
                <source src="https://www.pexels.com/download/video/857251/" type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            <div className="login-card">
                <h3 className="text-center mb-4">🔐 Login</h3>

                <form onSubmit={handleLogin}>
                    <input
                        className="form-control mb-3"
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        className="form-control mb-4"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button className="btn btn-primary w-100">Login</button>
                </form>

                {error && (
                    <p className="text-danger mt-3 text-center">{error}</p>
                )}
            </div>
        </div>
    );
}

export default Login;
