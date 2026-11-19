import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../Styles/Messages/userConversations.css";

export function UserConversations() {
    const [userConversations, setUserConversations] = useState(null);
    const [loginUserProfileId, setLoginUserProfileId] = useState(null);
    const navigate = useNavigate();

    const usersConversations = async () => {
        try {
            const res = await fetch("http://localhost:8080/messages/showUsersConversations", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",

            });
            const data = await res.json();
            console.log(data.UserConversations);
            setUserConversations(data.UserConversations);
            setLoginUserProfileId(data.loginUserProfileId);

        } catch (err) {
            console.log(err);
        }

    }

    useEffect(() => {

        usersConversations();
    }, []);

    // userchats functions
    const userChats = async (userProfileId, username, profileImage, headline, currentProfileId) => {
        console.log("hello i am useMessge");
        console.log(profileImage, headline, userProfileId, username);
        navigate("/usersChats", {
            state: {
                userProfileId: userProfileId,
                username: username,
                profileImage: profileImage,
                headline: headline,
                currentProfileId: currentProfileId

            }
        });

    }


    return (
        <div className="conversations-panel">
            <div className="conversations-header">
                <div>
                    <h2>Messages</h2>
                    <p>Your conversations</p>
                </div>

                <span className="conversation-count">
                    {userConversations?.length || 0}
                </span>
            </div>

            <div className="conversations-list">
                {userConversations?.length > 0 ? (
                    userConversations.map((userConversation) => {
                        const participants = userConversation.participants || [];

                        const otherUser = participants.find(
                            (participant) =>
                                String(participant?._id) !==
                                String(loginUserProfileId)
                        );

                        if (!otherUser) return null;

                        const username =
                            otherUser.profileOwner?.username || "Unknown user";

                        const profileImage =
                            otherUser.profile_image?.url;

                        const headline =
                            otherUser.headline || "No headline available";

                        const lastMessageTime = userConversation.lastMessageAt
                            ? new Date(
                                userConversation.lastMessageAt
                            ).toLocaleTimeString([], {
                                hour: "2-digit",
                                minute: "2-digit"
                            })
                            : "";

                        return (
                            <div key={userConversation._id}>
                                <button
                                    type="button"
                                    className="conversation-item"
                                    onClick={() => {
                                        userChats(
                                            otherUser._id,
                                            username,
                                            profileImage,
                                            headline,
                                            loginUserProfileId
                                        );
                                    }}
                                >
                                    <div className="conversation-avatar">
                                        {profileImage ? (
                                            <img
                                                src={profileImage}
                                                alt={`${username}'s profile`}
                                            />
                                        ) : (
                                            <div className="avatar-fallback">
                                                {username.charAt(0).toUpperCase()}
                                            </div>
                                        )}
                                    </div>

                                    <div className="conversation-details">
                                        <div className="conversation-top-row">
                                            <h3 className="conversation-username">
                                                {username}
                                            </h3>

                                            <span className="conversation-time">
                                                {lastMessageTime}
                                            </span>
                                        </div>

                                        <p
                                            className="conversation-headline"
                                            title={headline}
                                        >
                                            {headline}
                                        </p>

                                        <p className="conversation-preview">
                                            {userConversation.lastMessage?.text ||
                                                "Start a conversation"}
                                        </p>
                                    </div>
                                </button>

                                <div className="conversation-divider" />
                            </div>
                        );
                    })
                ) : (
                    <div className="conversations-empty">
                        <div className="empty-message-icon">💬</div>
                        <h3>No conversations yet</h3>
                        <p>Your messages will appear here.</p>
                    </div>
                )}
            </div>
        </div>
    );

}