import { useState, useEffect } from "react";
import '../../Styles/Networks/userInvitations.css';
import { IgnoreInvitationButton } from "./ignoreInvitationsButton";
import { VisitUserProfile } from "./visitUserProfile";
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate } from "react-router-dom";


export function UserInvitations() {
    const [usersData, setUsersData] = useState([]);
    const [visitUserProfile, setVisitUserProfile] = useState(false);
    const [Data, setData] = useState(null);
    const navigate = useNavigate();



    const userData = async () => {
        try {
            console.log("userData is work");
            const res = await fetch("http://localhost:8080/Networks/userInvitations/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",

                },
                credentials: "include",
            });
            const data = await res.json();
            setUsersData(data.userData);

        } catch (err) {
            console.log(err);
        }
    }
    // Render data one time
    useEffect(() => {
        userData();
    }, []);


    // ignore user function
    const ignoreInvitations = async (userId) => {
        try {
            const res = await fetch("http://localhost:8080/Networks/userInvitations/Ignore", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",

                },
                body: JSON.stringify({
                    userId: userId
                }),
                credentials: "include",
            });
            const data = await res.json();
            userData();

        } catch (err) {
            console.log(err);
        }
    }

    // ignore user function
    const acceptInvitations = async (senderId, userId) => {
        try {
            console.log(senderId);
            console.log(userId)
            console.log("accept functions");
            const res = await fetch("http://localhost:8080/Networks/followBack", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",

                },
                body: JSON.stringify({
                    senderId: senderId,
                    userId: userId
                }),
                credentials: "include",
            });
            const data = await res.json();
            userData();

        } catch (err) {
            console.log(err);
        }
    }

    const goToUserProfile = async (userProfileId, username) => {
        console.log("hi i am goToUserProfile");
        console.log(userProfileId, username);

        navigate("/visitUserProfile", {
            state: {
                userProfileId: userProfileId,
                username: username
            }
        });

    }

    return (<>

        <div className="connection-requests">
            <h2 className="requests-title">Connection Requests({usersData?.length})</h2>

            {usersData && usersData.map((user) => (
                <div className="request-card" key={user._id}>
                    <img
                        className="request-profile-image"
                        src={user.sender?.profile_image?.url || "/default-profile.png"}
                        alt="Profile"
                    />

                    <div className="request-user-info" onClick={() => {
                        goToUserProfile(user.sender?._id, user.senderName);

                    }}>
                        <h3>{user.senderName}</h3>
                        <p>{user.sender?.headline}</p>
                    </div>

                    {(user.type === 'followBack') ?
                        <div style={{ cursor: "pointer" }}
                            onClick={() => {
                                ignoreInvitations(user._id);
                            }}
                        >
                            <CloseIcon />
                        </div> :
                        <div className="request-actions">
                            <button type="submit" className="ignore-btn" onClick={() => {
                                ignoreInvitations(user._id);
                            }}>
                                Ignore
                            </button>
                            <button className="accept-btn" onClick={() => {
                                acceptInvitations(user.sender?._id, user._id);
                            }}>
                                Accept
                            </button>
                        </div>
                    }
                </div>
            ))}
        </div>
    </>);
}