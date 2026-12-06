import { useRef, useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';


import { useLocation } from "react-router-dom";
import "../Styles/Authentication/otpForm.css"
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import RefreshIcon from "@mui/icons-material/Refresh";

import { Stack, Alert } from "@mui/material";


export function OtpForm() {
    const navigate = useNavigate();
    const [otp, setOtp] = useState(["", "", "", "", "", ""]);
    const inputRefs = useRef([]);
    const [alert, setAlert] = useState({ alert1: false, alert2: false, alert3: false });
    const [timeLeft, setTimeLeft] = useState(5 * 60);
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    const location = useLocation();
    const { Email } = location.state || {};



    // this is timer
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    return 0;
                }

                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timer);
    });

    async function reSendOtp() {
        setTimeLeft(1 * 60);
        try {
            const res = await fetch("http://localhost:8080/auth/signup",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: Email

                    })
                }
            );
        } catch (err) {
            console.log(err);
        }

    }

    // Handle input
    const handleChange = (value, index) => {
        // Allow only one digit
        if (!/^\d?$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;

        setOtp(newOtp);

        // Move focus to next input
        if (value && index < 5) {
            inputRefs.current[index + 1].focus();
        }
    };

    // Handle backspace
    const handleKeyDown = (e, index) => {

        if (e.key === "Backspace" && !otp[index] && index > 0) {
            inputRefs.current[index - 1].focus();
        }
    };

    // Verify OTP
    const handleSubmit = async (e) => {
        try {
            e.preventDefault();
            const enteredOtp = otp.join("");

            const res = await fetch("http://localhost:8080/auth/getOtp",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: Email,

                    })
                }
            );
            const result = await res.json();

            const userOtp = result.data.otp;


            if (enteredOtp.length !== 6) {

                setAlert({ alert1: true, alert2: false, alert3: false });
                return;
            }

            // Example OTP verification
            if (enteredOtp === userOtp) {
                // write the code next

                navigate("/userSignUp", {
                    state: {
                        Email: Email
                    }
                });

                setAlert({ alert1: false, alert2: true, alert3: false });

            } else {
                setAlert({ alert1: false, alert2: false, alert3: true });
            }

        } catch (err) {
            console.log(err);
        }


    };

    return (
        <div className="otp-verify-page">

            <div className="otp-verify-card">

                {/* Icon */}
                <div className="otp-verify-icon">
                    <EmailOutlinedIcon />
                </div>

                {/* Heading */}
                <h2>OTP Verification</h2>

                <p className="otp-subtitle">
                    We've sent a 6-digit verification code to your email.
                </p>

                <div className="otp-email-info">
                    <EmailOutlinedIcon />
                    <span>Please check your email inbox.</span>
                </div>

                <form onSubmit={handleSubmit}>

                    {/* OTP Inputs */}
                    <label className="otp-input-label">
                        Enter verification code
                    </label>

                    <div className="otp-boxes">
                        {otp.map((digit, index) => (
                            <input
                                key={index}
                                type="text"
                                inputMode="numeric"
                                pattern="[0-9]*"
                                maxLength="1"
                                value={digit}
                                ref={(element) =>
                                    (inputRefs.current[index] = element)
                                }
                                onChange={(e) =>
                                    handleChange(e.target.value, index)
                                }
                                onKeyDown={(e) =>
                                    handleKeyDown(e, index)
                                }
                                aria-label={`OTP digit ${index + 1}`}
                            />
                        ))}
                    </div>

                    {/* Alerts */}
                    {alert.alert1 && (
                        <Stack sx={{ width: "100%", mt: 2 }}>
                            <Alert severity="error">
                                Please enter a 6-digit OTP.
                            </Alert>
                        </Stack>
                    )}

                    {alert.alert2 && (
                        <Stack sx={{ width: "100%", mt: 2 }}>
                            <Alert severity="success">
                                OTP verified successfully!
                            </Alert>
                        </Stack>
                    )}

                    {alert.alert3 && (
                        <Stack sx={{ width: "100%", mt: 2 }}>
                            <Alert severity="error">
                                Invalid OTP. Please try again.
                            </Alert>
                        </Stack>
                    )}

                    {/* Timer */}
                    {timeLeft > 0 ? (
                        <div className="otp-timer">
                            <span>OTP expires in</span>

                            <strong>
                                {minutes}:
                                {seconds.toString().padStart(2, "0")}
                            </strong>
                        </div>
                    ) : (
                        <div className="otp-expired">
                            Your OTP has expired.
                        </div>
                    )}

                    {/* Verify / Resend */}
                    {timeLeft > 0 ? (
                        <button
                            type="submit"
                            className="otp-verify-btn"
                        >
                            Verify OTP
                            <ArrowForwardIcon />
                        </button>
                    ) : (
                        <button
                            type="button"
                            className="otp-resend-btn"
                            onClick={reSendOtp}
                        >
                            <RefreshIcon />
                            Resend OTP
                        </button>
                    )}

                </form>

                <div className="otp-security-note">
                    <LockOutlinedIcon />
                    <span>Secure email verification</span>
                </div>

            </div>

        </div>
    );


}


