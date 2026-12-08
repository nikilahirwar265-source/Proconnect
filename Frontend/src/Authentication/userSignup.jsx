import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Link } from "react-router-dom";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useLocation } from "react-router-dom";
import "../Styles/Authentication/userSignup.css";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import { apiFetch } from "../api";

export function UserSignupForm() {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [status, setStatus] = useState({ severity: "", text: "" });
    const [spinner, setSpinner] = useState(false);
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const [showPassword, setShowPassword] = useState(false);
    const location = useLocation();
    const { Email } = location.state || {};

    const handleClick = (message) => {
        setStatus({ ...status, severity: "warning", text: message });
        setOpen(true);



    };
    const handleClose = (event, reason) => {
        if (reason === "clickaway") return;
        setOpen(false);
    };


    const handleSubmit = async (e) => {
        console.log(userName);
        console.log(Email);
        console.log(password);
        try {
            e.preventDefault();
            setSpinner(true);

            const res = await apiFetch("/auth/userSignup",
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

            setSpinner(false);
            if (data.success) {
                navigate("/profile", {
                    state: {
                        userId: data.user._id,
                        Email: Email,
                        userName: userName

                    }
                });

            }
            if (!data.success) {
                console.log(data.message);
                handleClick(data.message);
            }



        } catch (err) {
            console.log(err);
            setSpinner(false);

        }
    }
    return (
        <div className="create-account-page">
            {(open) ? <div>
                <Snackbar
                    open={open}
                    autoHideDuration={3000}
                    onClose={handleClose}
                    anchorOrigin={{
                        vertical: "top",
                        horizontal: "right"
                    }}
                >
                    <Alert
                        onClose={handleClose}
                        severity={status.severity}
                        variant="filled"
                        sx={{ width: "100%" }}
                    >
                        {status.text}
                    </Alert>
                </Snackbar>
            </div> : null
            }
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
                    {(spinner) ?
                        <button class="btn btn-primary" type="button" disabled>
                            <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                            Submiting...
                        </button> :
                        <button type="submit" className="create-account-btn">
                            Submit
                        </button>
                    }
                </form>

                <div className="account-login-link">
                    Already registered? <Link to="/loginForm">Login</Link>
                </div>

            </div>
        </div>
    );
}