import { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { useLocation } from "react-router-dom";
import "../Styles/Authentication/signUpForm.css";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { Link } from "react-router-dom";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Button from "@mui/material/Button";
import { apiFetch } from "../api";

export function SignUp() {
    const [email, setEmail] = useState("");
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const [status, setStatus] = useState({ severity: "", text: "" });
    const [spinner, setSpinner] = useState(false);
    const location = useLocation();

    const handleClick = (message) => {
        if (message === "email already registered") {
            setStatus({ ...status, severity: "warning", text: message })
        }
        if (message === "Failed to send OTP") {
            setStatus({ ...status, severity: "error", text: message })
        }
        setOpen(true);

    };

    const handleClose = (event, reason) => {
        if (reason === "clickaway") return;
        setOpen(false);
    };



    const goToOtpForm = async () => {
        navigate("/otpForm", {
            state: {
                Email: email
            }
        });
    }
    //submit form
    async function handleSubmit(event) {
        try {
            event.preventDefault();
            setSpinner(true);

            const res = await apiFetch("/auth/signup",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: email,

                    })
                }
            );
            const response = await res.json();
            console.log(response.message);
            setSpinner(false);
            if (response.message === "email already registered" || response.message === "Failed to send OTP") {
                handleClick(response.message);
            }
            if (response.message == "OTP send successfully") {
                goToOtpForm();

            }
            setEmail("");



        } catch (err) {
            console.log(err);
        }
    }


    return (
        <div>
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

            <div className="otp-page">

                <div className="otp-card">
                    <div className="otp-icon">
                        <EmailOutlinedIcon />
                    </div>

                    <h2 className="otp-title">Verify your email</h2>

                    <p className="otp-description">
                        Enter your email address and we'll send you
                        a one-time password to verify your account.
                    </p>

                    <form onSubmit={handleSubmit} className="otp-form">
                        <label htmlFor="email" className="otp-label">
                            Email address
                        </label>

                        <div className="otp-input-wrapper">
                            <EmailOutlinedIcon className="otp-input-icon" />

                            <input
                                type="email"
                                id="email"
                                placeholder="you@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                autoComplete="email"
                            />
                        </div>
                        {(spinner) ?
                            <button class="btn btn-primary" type="button" disabled>
                                <span class="spinner-grow spinner-grow-sm" role="status" aria-hidden="true"></span>
                                <span class="spinner-grow spinner-grow-sm" role="status" aria-hidden="true"></span>
                                <span class="spinner-grow spinner-grow-sm" role="status" aria-hidden="true"></span>

                            </button> :
                            <button type="submit" className="otp-submit-btn">
                                Get OTP
                                <ArrowForwardIcon />
                            </button>
                        }

                    </form>

                    <div className="otp-login-link">
                        Already registered?{" "}
                        <Link to="/loginForm">Login</Link>
                    </div>


                    <div className="otp-footer">
                        <LockOutlinedIcon />
                        <span>Your email is used for secure verification.</span>
                    </div>

                </div>
            </div>
        </div>
    );

}