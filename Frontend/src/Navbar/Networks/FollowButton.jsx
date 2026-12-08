import { useState, useEffect } from "react";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Button from '@mui/material/Button';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import "../../Styles/FollowersAndFollowing/FollowandFollowingButton.css";
import { apiFetch } from "../../api";


export function FollowButton({ targetProfileId, userName }) {
    const [open, setOpen] = useState(false);
    const [followed, setFollwed] = useState(true);



    const handleClick = () => {
        setOpen(true);
        setFollwed(false);
    };

    const handleClose = (event, reason) => {
        if (reason === "clickaway") return;
        setOpen(false);

    };


    const follow = async (req, res, next) => {
        try {
            const res = await apiFetch("/Networks/follow", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",

                },
                credentials: "include",
                body: JSON.stringify({
                    targetProfileId: targetProfileId
                })
            });

            const data = await res.json();
            if (data.success) {
                handleClick();


            }
        } catch (err) {
            console.log(err);
        }

    }


    return (
        <>
            {(open) ? <div>
                <Snackbar
                    open={open}
                    autoHideDuration={3000}
                    onClose={handleClose}
                    anchorOrigin={{
                        vertical: "button",
                        horizontal: "left"
                    }}
                >
                    <Alert
                        onClose={handleClose}
                        severity="success"
                        variant="filled"
                        sx={{ width: "100%" }}
                    >
                        You started following {userName}
                    </Alert>
                </Snackbar>
            </div> : null
            }
            {(followed) ?

                <button className="follow-btn" onClick={follow}>
                    Follow
                </button> :
                <button className="following-btn" disabled>
                    Following
                </button>

            }


        </>
    );
}