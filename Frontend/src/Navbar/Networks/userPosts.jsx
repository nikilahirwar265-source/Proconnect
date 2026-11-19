import { useState } from "react";
import '../../Styles/Networks/userPost.css';

import ThumbUpAltIcon from "@mui/icons-material/ThumbUpAlt";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
export function UserPosts({ Posts }) {
    const [like, setLike] = useState(500);
    const { comment, setComment } = useState(24);
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!Posts || Posts.length === 0) {
        return (
            <div className="user-posts-container">
                <h2 className="user-posts-heading">Posts</h2>
                <p className="user-posts-empty">No posts available yet.</p>
            </div>
        );
    }

    const prevPost = () => {
        setCurrentIndex((prev) =>
            prev === 0 ? Posts.length - 1 : prev - 1
        );
    };

    const nextPost = () => {
        setCurrentIndex((prev) =>
            prev === Posts.length - 1 ? 0 : prev + 1
        );
    };

    const post = Posts[currentIndex];

    return (
        <div className="user-posts-container">

            <h2 className="user-posts-heading">Posts</h2>

            <div className="post-carousel">

                {/* Left Button */}
                {Posts.length > 1 && (
                    <button
                        className="post-carousel-btn post-prev-btn"
                        onClick={prevPost}
                        aria-label="Previous post"
                    >
                        <ChevronLeftIcon />
                    </button>
                )}

                {/* Current Post */}
                <div className="user-post-card" key={post._id}>

                    <div className="post-counter">
                        {currentIndex + 1} / {Posts.length}
                    </div>

                    {post.caption && (
                        <div className="user-post-caption">
                            {post.caption}
                        </div>
                    )}

                    {post.media && post.media.length > 0 && (
                        <div className="user-post-media">
                            {post.media.map((media, idx) => (
                                <div
                                    className="user-post-media-item"
                                    key={media._id || idx}
                                >
                                    {media.type === "image" ? (
                                        <img
                                            className="user-post-image"
                                            src={media.url}
                                            alt="Post media"
                                            loading="lazy"
                                        />
                                    ) : media.type === "video" ? (
                                        <video
                                            className="user-post-video"
                                            src={media.url}
                                            controls
                                            preload="metadata"
                                        />
                                    ) : null}
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="user-post-footer">

                        <div className="user-post-like">
                            <ThumbUpAltIcon />
                            <span>{post.likeCount ?? like}</span>
                        </div>

                        <div className="user-post-comment">
                            {post.commentCount ?? comment} comments
                        </div>

                    </div>

                </div>

                {/* Right Button */}
                {Posts.length > 1 && (
                    <button
                        className="post-carousel-btn post-next-btn"
                        onClick={nextPost}
                        aria-label="Next post"
                    >
                        <ChevronRightIcon />
                    </button>
                )}

            </div>

        </div>
    );

}