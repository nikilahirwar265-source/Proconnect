import { useEffect, useState } from "react";
import { CreatePostButton } from "./createPostButton";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { LikeButton } from "../HomePage/likeButton";
import { PostComment } from "../HomePage/PostComment";
import { ShowComments } from "../HomePage/ShowComments.jsx";
import { apiFetch } from "../../api";
import "../../Styles/HomePage/HomePage.css"
export function Post({ userProfileId }) {
    const [posts, setPosts] = useState([]);
    const [userComments_id, setUserComments_id] = useState("");
    const [expandedPosts, setExpandedPosts] = useState({});

    // Component ke andar:
    const [currentPost, setCurrentPost] = useState(0);

    const getPosData = async () => {
        try {
            if (!userProfileId) return;
            const res = await apiFetch("/userPost/showPost", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    userProfileId: userProfileId,

                })
            });
            const response = await res.json();
            console.log(response.Data.posts);
            setPosts(response.Data.posts);


        } catch (err) {
            console.log(err);
        }


    }

    useEffect(() => {
        getPosData();
    }, [userProfileId]);




    return (
        <div className="posts-gallery">

            {/* Create Post */}
            <div className="post-header"><h4>POST & Activity</h4>
                <span onClick={getPosData}>
                    <CreatePostButton userProfileId={userProfileId} />
                </span>
            </div>

            {/* Posts Grid */}
            {posts.length > 0 ? (
                <div >
                    {posts.map((post, index) => (
                        <article
                            className="gallery-post-card"
                            key={post._id || index}
                        >
                            {/* Post Caption */}
                            {post.caption && (
                                <div className="feed-post-caption">
                                    <p className={`caption-text ${expandedPosts[post._id] ? "expanded" : ""
                                        }`}>
                                        {post.caption}
                                    </p>

                                    {/*{Caption} */}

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

                                <LikeButton Post={post} currentProfileId={userProfileId} />

                                <span onClick={() => {
                                    setUserComments_id(post._id);
                                    console.log(userComments_id);
                                    console.log(post._id);
                                }}>
                                    <PostComment currentUser={userProfileId} PostId={post._id} />
                                </span>

                                {/* <span>
                                <span aria-hidden="true">↗</span> Share
                            </span> */}
                            </div>
                            {(userComments_id === post._id) ? <ShowComments currentUser={userProfileId} PostId={post._id} /> : null}
                        </article>
                    ))}
                </div>
            ) : (
                <div className="no-posts-card">

                    <p>Share something to get started!</p>
                </div>
            )}

        </div>
    );

}