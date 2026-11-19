import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Link } from "react-router-dom";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useLocation } from "react-router-dom";
import "../Styles/Authentication/userSignup.css";

export function UserSignupForm() {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const location = useLocation();
    const { Email } = location.state || {};


    const handleSubmit = async (e) => {
        console.log(userName);
        console.log(Email);
        console.log(password);
        try {
            e.preventDefault();

            const res = await fetch("http://localhost:8080/auth/userSignup",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    credentials: "include",
                    body: JSON.stringify({
                        email: Email,
                        password: password,
                        username: userName

                    })
                }
            );
            const data = await res.json();

            if (data.success) {
                navigate("/profile", {
                    state: {
                        userId: data.user._id,
                        Email: Email,
                        userName: userName

                    }
                });

            }


        } catch (err) {
            console.log(err);
        }
    }
    return (
        <div className="create-account-page">
            <div className="create-account-card">

                <div className="create-account-icon">

                </div>

                <h2>Create Your Account</h2>
                <p className="create-account-subtitle">
                    Enter your details to complete your registration.
                </p>

                <form onSubmit={handleSubmit}>

                    <label htmlFor="userName">Full Name</label>
                    <div className="account-input-wrapper">

                        <input
                            id="userName"
                            type="text"
                            placeholder="Enter your full name"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            required
                        />
                    </div>

                    <label htmlFor="password">Create Password</label>
                    <div className="account-input-wrapper">
                        <LockOutlinedIcon className="account-input-icon" />
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Create a strong password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            minLength={8}
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                        >
                            {showPassword ? <VisibilityOff /> : <Visibility />}
                        </button>
                    </div>

                    <p className="password-hint">
                        Password must contain at least 8 characters.
                    </p>

                    <button type="submit" className="create-account-btn">
                        Submit
                    </button>
                </form>

                <div className="account-login-link">
                    Already registered? <Link to="/loginForm">Login</Link>
                </div>

            </div>
        </div>
    );
}