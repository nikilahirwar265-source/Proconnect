import { useEffect, useState } from "react";
import { CreatePostButton } from "./createPostButton";
import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import ThumbUpIcon from '@mui/icons-material/ThumbUp';
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
export function Post({ userProfileId }) {
    const [posts, setPosts] = useState([]);

    // Component ke andar:
    const [currentPost, setCurrentPost] = useState(0);

    const getPosData = async () => {
        try {
            if (!userProfileId) return;
            const res = await fetch("http://localhost:8080/userPost/showPost", {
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
                <div className="posts-grid">
                    {posts.map((post, index) => (
                        <article
                            className="gallery-post-card"
                            key={post._id || index}
                        >
                            {/* Caption */}
                            {post.caption && (
                                <p className="gallery-post-caption">
                                    {post.caption}
                                </p>
                            )}

                            {/* Media */}
                            {post.media?.length > 0 && (
                                <div className="gallery-post-media">
                                    {post.media.map((media, idx) => (
                                        <div
                                            className="gallery-media-item"
                                            key={idx}
                                        >
                                            {media.type === "image" ? (
                                                <img
                                                    src={media.url}
                                                    alt={`Post ${index + 1}, image ${idx + 1}`}
                                                    loading="lazy"
                                                />
                                            ) : media.type === "video" ? (
                                                <video
                                                    src={media.url}
                                                    controls
                                                    preload="metadata"
                                                />
                                            ) : null}
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* Like Button */}
                            <div className="gallery-post-actions">
                                <button
                                    type="button"
                                    className="like-button"
                                    aria-label="Like post"
                                >
                                    <ThumbUpAltIcon />
                                    <span>Like</span>
                                </button>
                            </div>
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