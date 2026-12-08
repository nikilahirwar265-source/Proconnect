import { MissingUsernameError } from "passport-local-mongoose/dist/lib/errors";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "../Styles/Authentication/loginForm.css";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { apiFetch } from "../api";

export function LoginForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);


    const handleClose = (event, reason) => {
        if (reason === "clickaway") return;
        setOpen(false);
    };

    const handleSubmit = async (event) => {
        try {
            event.preventDefault();
            console.log(username);
            console.log(password);
            const response = await apiFetch("/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",

                },

                credentials: "include",
                body: JSON.stringify({
                    username: username,
                    password: password
                })
            });

            const data = await response.json();
            console.log(data.message);
            if (data.message === "Invalid username or password") {
                setOpen(true);
            }

            if (data.success) {

                navigate("/profile");

            }

        } catch (err) {
            console.log(err);
        }
    }

    return (
        <div>
            {(open) ? <div>
                <Snackbar
                    open={open}
                    autoHideDuration={5000}
                    onClose={handleClose}
                    anchorOrigin={{
                        vertical: "top",
                        horizontal: "right"
                    }}
                >
                    <Alert
                        onClose={handleClose}
                        severity="error"
                        variant="filled"
                        sx={{ width: "100%" }}
                    >
                        Invalid username or password Please try again.
                    </Alert>
                </Snackbar>
            </div> : null
            }
            <div className="login-page">
                <div className="login-card">

                    <div className="login-icon">
                        <LockOutlinedIcon />
                    </div>

                    <h2>Welcome Back!</h2>

                    <p className="login-subtitle">
                        Login to continue your account.
                    </p>

                    <form onSubmit={handleSubmit}>

                        {/* Username */}
                        <label htmlFor="username">Username</label>

                        <div className="login-input-wrapper">


                            <input
                                id="username"
                                type="text"
                                placeholder="Enter your username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                            />
                        </div>

                        {/* Password */}
                        <label htmlFor="loginPassword">Password</label>

                        <div className="login-input-wrapper">
                            <LockOutlinedIcon className="login-input-icon" />

                            <input
                                id="loginPassword"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="login-password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <VisibilityOff /> : <Visibility />}
                            </button>
                        </div>

                        {/* Login Button */}
                        <button type="submit" className="login-submit-btn">
                            Login
                        </button>

                    </form>

                    {/* Register Link */}
                    <div className="login-register-link">
                        Not registered yet?
                        <Link to="/signup"> Create Account</Link>
                    </div>

                </div>
            </div>
        </div>


    );

}