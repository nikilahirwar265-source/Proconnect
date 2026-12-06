import { useState } from "react";
import { jsxDEV as _jsxDEV } from "react/jsx-dev-runtime";
import { FollowButton } from "../Networks/FollowButton";
import "../../Styles/FollowersAndFollowing/FollowersAndFollowing.css";
import "../../Styles/FollowersAndFollowing/FollowandFollowingButton.css";
import { useNavigate } from "react-router-dom";
import { UserConversationsSkeleton } from "../Message/UserConversationsSkeleton";


export function UserFollowing({ userFollowing, currentProfile }) {
    const navigate = useNavigate();

    const goToUserProfile = async (userProfileId, username) => {

        console.log(userProfileId, username);

        navigate("/visitUserProfile", {
            state: {
                userProfileId: userProfileId,
                username: username
            }
        });

    }
    if (!userFollowing) {
        return <div className="connection-container">
            <UserConversationsSkeleton />
            <UserConversationsSkeleton />
            <UserConversationsSkeleton />
            <UserConversationsSkeleton />
            <UserConversationsSkeleton />
            <UserConversationsSkeleton />
            <UserConversationsSkeleton />
            <UserConversationsSkeleton />
            <UserConversationsSkeleton />
        </div>
    }
    return (
        <div className="connection-container">

            <div className="connection-header">
                <h3>Following</h3>
                <span className="connection-count">
                    {userFollowing?.length || 0}
                </span>
            </div>

            {userFollowing && userFollowing.length > 0 ? (

                <div className="connection-list">

                    {userFollowing.map((Following) => {

                        const isFollowing = currentProfile?.following?.some(
                            (following) =>
                                String(following?._id || following) ===
                                String(Following?._id)
                        );

                        const isOwnProfile =
                            String(currentProfile?._id) ===
                            String(Following?._id);

                        return (

                            <div className="connection-card" key={Following._id}>

                                <div className="connection-user" onClick={() => {
                                    goToUserProfile(Following._id, Following?.profileOwner?.username);
                                }}>

                                    <img
                                        className="connection-avatar"
                                        src={
                                            Following?.profile_image?.url ||
                                            "/default-profile.png"
                                        }
                                        alt="Profile"
                                    />

                                    <div className="connection-info">

                                        <h4>
                                            {Following?.profileOwner?.username}
                                        </h4>

                                        <p>

                                            {Following?.headline?.length > 60
                                                ? Following?.headline.slice(0, 60) + "..."
                                                : Following?.headline}
                                        </p>

                                    </div>

                                </div>

                                <div className="connection-action">

                                    {isOwnProfile ? (

                                        <span className="own-post-label">
                                            You
                                        </span>

                                    ) : isFollowing ? (

                                        <button
                                            className="following-btn"
                                            disabled
                                        >
                                            Following

                                        </button>

                                    ) : (

                                        <FollowButton
                                            targetProfileId={Following?.profileOwner?._id}
                                            userName={Following?.profileOwner?.username}
                                        />

                                    )}
                                </div>

                            </div>

                        );

                    })}

                </div>

            ) : (

                <div className="connection-empty">
                    <p> no following anyone yet.</p>
                </div>

            )}

        </div>
    );
}