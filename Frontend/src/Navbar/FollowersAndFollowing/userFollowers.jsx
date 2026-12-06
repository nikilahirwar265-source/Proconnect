import { useState } from "react";
import { jsxDEV as _jsxDEV } from "react/jsx-dev-runtime";
import { FollowButton } from "../Networks/FollowButton";
import "../../Styles/FollowersAndFollowing/FollowersAndFollowing.css";
import "../../Styles/FollowersAndFollowing/FollowandFollowingButton.css";
import { useNavigate } from "react-router-dom";
import { UserConversationsSkeleton } from "../Message/UserConversationsSkeleton";


export function UserFollowers({ userFollowers, currentProfile }) {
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
    if (!userFollowers) {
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
                <h3>Followers</h3>
                <span className="connection-count">
                    {userFollowers?.length || 0}
                </span>
            </div>

            {userFollowers && userFollowers.length > 0 ? (

                <div className="connection-list">

                    {userFollowers.map((Follower) => {

                        const isFollowing = currentProfile?.following?.some(
                            (following) =>
                                String(following?._id || following) ===
                                String(Follower?._id)
                        );

                        const isOwnProfile =
                            String(currentProfile?._id) ===
                            String(Follower?._id);

                        return (

                            <div className="connection-card" key={Follower._id}>

                                <div className="connection-user" onClick={() => {
                                    goToUserProfile(Follower._id, Follower?.profileOwner?.username);

                                }} >

                                    <img
                                        className="connection-avatar"
                                        src={
                                            Follower?.profile_image?.url ||
                                            "/default-profile.png"
                                        }
                                        alt="Profile"
                                    />

                                    <div className="connection-info">

                                        <h4>
                                            {Follower?.profileOwner?.username}
                                        </h4>

                                        <p>

                                            {Follower?.headline?.length > 60
                                                ? Follower?.headline.slice(0, 60) + "..."
                                                : Follower?.headline}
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
                                            targetProfileId={Follower?.profileOwner?._id}
                                            userName={Follower?.profileOwner?.username}
                                        />

                                    )}

                                </div>

                            </div>

                        );

                    })}

                </div>

            ) : (

                <div className="connection-empty">
                    <p> no followers anyone yet.</p>
                </div>

            )}

        </div>
    );
}