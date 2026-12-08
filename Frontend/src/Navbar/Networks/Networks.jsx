import { useState, useEffect } from "react";
import '../../Styles/Networks/Networks.css';
import { useNavigate } from "react-router-dom";
import { FollowButton } from "./FollowButton";
import { UserInvitations } from "./userInvitations";
import Button from '@mui/material/Button';
import DeleteIcon from '@mui/icons-material/Delete';
import SendIcon from '@mui/icons-material/Send';
import Stack from '@mui/material/Stack';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { UserProfileCardSkeleton } from "./UserProfileCardSkeleton";
import Box from "@mui/material/Box";
import { apiFetch } from "../../api";


export function Networks() {
    const [usersData, setUsersData] = useState([]);
    const [logInUser, setLogInUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();


    useEffect(() => {
        const userData = async () => {
            try {
                setLoading(true);
                const res = await apiFetch("/Networks/", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",

                    },
                    credentials: "include",
                });
                const data = await res.json();

                setUsersData(data.usersData);
                setLogInUser(data.currentProfile);


            } catch (err) {
                console.log(err);
            } finally {
                setLoading(false);
            }

        }

        userData();
    }, []);





    const goToUserProfile = async (userProfileId, username) => {

        console.log(userProfileId, username);

        navigate("/visitUserProfile", {
            state: {
                userProfileId: userProfileId,
                username: username
            }
        });

    }
    if (loading) {
        return (
            <Box
                sx={{
                    width: "100%",
                    maxWidth: "1200px",
                    margin: "20px auto",
                    padding: "15px",
                    boxSizing: "border-box",
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(2, 1fr)",
                        md: "repeat(3, 1fr)",
                        lg: "repeat(4, 1fr)",
                    },
                    gap: "20px",
                }}
            >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                    <UserProfileCardSkeleton key={item} />
                ))}
            </Box>
        );
    }

    return (<>
        <UserInvitations />
        <div className="users-container">
            {usersData && usersData.map((user) => {
                return (
                    <div className="user-card" key={user._id} >

                        <div onClick={() => {
                            goToUserProfile(user._id, user.profileOwner?.username);

                        }}>
                            {/* Background Image */}
                            <div className="user-card-bg" >
                                <img
                                    src={user.bg_image?.url || "https://placehold.co/600x200/e8eef5/64748b?text=Cover+Image"}
                                    alt="Background"
                                />
                            </div>

                            {/* Profile Image */}
                            <div className="user-card-profile" >
                                <img
                                    src={user.profile_image?.url || "https://placehold.co/120x120/e8eef5/64748b?text=User"}
                                    alt="Profile"
                                />
                            </div>

                            {/* User Details */}
                            <div className="user-card-content" >
                                <h3>
                                    {user.profileOwner?.username || "Unknown User"}
                                </h3>

                                <p className="user-headline">
                                    {(user?.headline?.length > 40) ?
                                        user.headline.slice(0, 40) + "..." :
                                        user.headline || "No headline added"

                                    }


                                </p>

                            </div>
                        </div>
                        {(logInUser && logInUser.following &&
                            logInUser.following.some(following => following._id.toString() === user?._id)) ?
                            <button className="following-btn" style={{ marginBottom: "20px" }} disabled>
                                Following <span className="following-check">✓</span>
                            </button> :
                            <div>
                                {(logInUser._id === user?._id) ? <span className="own-post-label">You</span> :
                                    <div style={{ marginBottom: "20px" }}>
                                        <FollowButton targetProfileId={user.profileOwner?._id} userName={user.profileOwner?.username} />
                                    </div>
                                }
                            </div>

                        }
                    </div>
                );

            })}
        </div>


    </>);
}