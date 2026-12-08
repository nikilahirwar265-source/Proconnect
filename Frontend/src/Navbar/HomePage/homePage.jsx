import { useState, useEffect } from "react";
import { VisitUserProfile } from "../Networks/visitUserProfile";
import CommentOutlinedIcon from "@mui/icons-material/CommentOutlined";
import "../../Styles/FollowersAndFollowing/FollowandFollowingButton.css";
import { LikeButton } from "./likeButton";

import { ShowComments } from "./ShowComments.jsx";
import CommentIcon from '@mui/icons-material/Comment';
import { useNavigate } from "react-router-dom";
import { FollowButton } from "../Networks/FollowButton";
import "../../Styles/HomePage/HomePage.css"
import { PostComment } from "./PostComment";
import { HomeSkeleton } from "./HomeSkeleton";
import { apiFetch } from "../../api";

export function HomePage() {
    const [usersData, setUsersData] = useState([]);
    const [logInUser, setLogInUser] = useState(null);
    const [expandedPosts, setExpandedPosts] = useState({});
    const [userComments_id, setUserComments_id] = useState("");
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);


    // Render data one time
    useEffect(() => {
        const userData = async () => {
            try {

                setLoading(true);
                const res = await apiFetch("/HomePage/", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",

                    },
                    credentials: "include",
                });
                const data = await res.json();
                setUsersData(data.posts);
                setLogInUser(data.currentProfile);
                console.log(data.posts);

                // console.log(data.posts);
                // console.log(data.currentProfile);


            } catch (err) {
                console.log(err);
            } finally {
                setLoading(false);
            }
        }
        userData();
    }, []);

    // VisitUser Profile
    const goToUserProfile = async (userProfileId, username) => {
        navigate("/visitUserProfile", {
            state: {
                userProfileId: userProfileId,
                username: username
            }
        });

    }

    if (loading) {
        return <HomeSkeleton />;
    }

    return (
        <>
            <div className="home-feed">
                <h2 className="home-feed-title">Your Feed</h2>


                {usersData?.map((post) => (
                    <article className="feed-post" key={post._id}>

                        {/* Post Header */}
                        <div className="feed-post-header">
                            <img
                                className="feed-profile-image"
                                src={
                                    post.userProfileId?.profile_image?.url ||
                                    "/default-profile.png"
                                }
                                alt="Profile"
                                onClick={() => {
                                    goToUserProfile(post.userProfileId?._id, post.userProfileId?.profileOwner?.username);


                                }}
                            />

                            <div className="feed-user-info" onClick={() => {
                                goToUserProfile(post.userProfileId?._id, post.userProfileId?.profileOwner?.username);


                            }}>
                                <h3>
                                    {post.userProfileId?.profileOwner?.username ||
                                        "Unknown User"}
                                </h3>

                                <p className="feed-headline">
                                    {post.userProfileId?.headline?.length > 50
                                        ? post.userProfileId.headline.slice(0, 50) + "..."
                                        : post.userProfileId?.headline}
                                </p>
                                <span className="feed-post-date">
                                    {post.createdAt
                                        ? new Date(post.createdAt).toLocaleDateString(
                                            "en-IN",
                                            {
                                                day: "numeric",
                                                month: "short",
                                                year: "numeric"
                                            }
                                        )
                                        : ""}
                                </span>
                            </div>
                            {(logInUser && logInUser.following &&
                                logInUser.following.some(following => following._id.toString() === post.userProfileId?._id)) ?
                                <button
                                    className="following-btn"
                                    disabled
                                >
                                    Following
                                </button> :
                                <div>
                                    {(logInUser._id === post.userProfileId?._id) ? <span className="own-post-label">You</span> :
                                        <FollowButton targetProfileId={post.userProfileId?.profileOwner?._id}
                                            userName={post.userProfileId?.profileOwner?.username} />
                                    }
                                </div>

                            }

                        </div>


                        {/* Post Caption */}
                        {post.caption && (
                            <div className="feed-post-caption">
                                <p className={`caption-text ${expandedPosts[post._id] ? "expanded" : ""
                                    }`}>
                                    {post.caption}
                                </p>

                                {post.caption.split("\n").join(" ").length > 80 && (
                                    <button
                                        className="caption-toggle"
                                        onClick={() => {
                                            setExpandedPosts((prev) => ({
                                                ...prev,
                                                [post._id]: !prev[post._id]
                                            }));
                                        }}
                                    >
                                        {expandedPosts[post._id] ? "Show less" : "learn More"}
                                    </button>
                                )}
                            </div>
                        )}

                        {/* Post Media */}
                        {post.media?.length > 0 && (
                            <div className={`feed-media-grid ${post.media.length === 1 ? "single-media" : ""
                                }`}>
                                {post.media.map((media) => (
                                    <div
                                        className="feed-media-item"
                                        key={media._id || media.public_id || media.url}
                                    >
                                        {media.type === "video" ? (
                                            <video
                                                src={media.url}
                                                controls
                                                playsInline
                                                preload="metadata"
                                            />
                                        ) : (
                                            <img
                                                src={media.url}
                                                alt="Post media"
                                                loading="lazy"
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Post Footer */}
                        <div className="feed-post-footer">

                            <LikeButton Post={post} currentProfileId={logInUser._id} />

                            <span onClick={() => {
                                setUserComments_id(post._id);
                                console.log(userComments_id);
                                console.log(post._id);
                            }}>
                                <PostComment currentUser={logInUser} PostId={post._id} />
                            </span>

                            {/* <span>
                                <span aria-hidden="true">↗</span> Share
                            </span> */}
                        </div>
                        {(userComments_id === post._id) ? <ShowComments currentUser={logInUser} PostId={post._id} /> : null}

                    </article>
                ))}
            </div>


        </>
    );


}