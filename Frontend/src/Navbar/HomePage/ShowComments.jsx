
import { useState, useEffect } from "react";
import CommentOutlinedIcon from "@mui/icons-material/CommentOutlined";
import SendIcon from "@mui/icons-material/Send";
import "../../Styles/HomePage/commentSection.css"
import { VisitUserProfile } from "../Networks/visitUserProfile";
import EmojiPicker from "emoji-picker-react";
import InsertEmoticonIcon from "@mui/icons-material/InsertEmoticon";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "../../api";

export function ShowComments({ currentUser, PostId }) {
    const [text, setText] = useState("");
    const [showComments, setShowComments] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [comments, setComments] = useState([]);
    const [Data, setData] = useState(null);
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);
    const navigate = useNavigate();


    const handleSubmit = async (e) => {
        e.preventDefault();

        const commentText = text.trim();
        console.log(commentText);

        if (!commentText || submitting) return;

        try {
            setSubmitting(true);
            // write your api 

            const res = await apiFetch("/HomePage/addComment", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    PostId: PostId,
                    currentProfileId: currentUser._id,
                    commentText: commentText
                }),
                credentials: "include",
            });
            const data = res.json();
            commentData();

            setText("");
        } catch (error) {
            console.error("Failed to add comment:", error);
        } finally {
            setSubmitting(false);
        }
    };

    const commentData = async () => {
        try {
            const res = await apiFetch("/HomePage/showUserComment", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    PostId: PostId,
                }),
                credentials: "include",
            });
            const data = await res.json();

            setComments(data.comments);


        } catch (err) {
            console.log(err);

        }
    }

    useEffect(() => {
        commentData();
    }, []);

    // go to the userProfile
    const goToUserProfile = async (userProfileId, username) => {
        navigate("/visitUserProfile", {
            state: {
                userProfileId: userProfileId,
                username: username
            }
        });

    }


    return (
        <div className="comment-section">

            {/* <span>
                <span aria-hidden="true" onClick={() => {
                    setShowComments(!showComments);
                    commentData();
                }}>
                    <CommentOutlinedIcon sx={{ fontSize: 20, color: "#606770" }} />
                </span>{comments.length}
            </span> */}
            <>
                <form
                    className="comment-form"
                    onSubmit={handleSubmit}
                >
                    <img
                        className="comment-avatar"
                        src={
                            currentUser?.profile_image?.url ||
                            "/default-profile.png"
                        }
                        alt="Profile"
                    />

                    <input
                        type="text"
                        placeholder="Write a comment..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        maxLength={1000}
                    />

                    {/* Emoji button */}
                    <button
                        type="button"
                        aria-label="Choose emoji"
                        onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                    >
                        <InsertEmoticonIcon />
                    </button>

                    {/* Emoji picker */}
                    {showEmojiPicker && (
                        <div className="emoji-picker-container">
                            <EmojiPicker
                                onEmojiClick={(emojiData) => {
                                    setText((prev) => prev + emojiData.emoji);
                                    setShowEmojiPicker(false);
                                }}
                                height={350}
                                width={280}
                            />
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={!text.trim() || submitting}
                        aria-label="Post comment"
                    >
                        <SendIcon />
                    </button>
                </form>

                <div className="comments-list">
                    {comments.length === 0 ? (
                        <p className="no-comments">
                            No comments yet. Be the first to comment!
                        </p>
                    ) : (
                        comments.map((comment) => (
                            <div
                                className="comment-item"
                                key={comment._id}
                            >
                                <img
                                    className="comment-avatar"
                                    src={
                                        comment.userProfile?.profile_image?.url ||
                                        "/default-profile.png"
                                    }
                                    alt="Profile"
                                    onClick={() => {
                                        goToUserProfile(comment.userProfile?._id, comment.userProfile?.profileOwner?.username);
                                    }}
                                />

                                <div className="comment-content">
                                    <div className="comment-bubble">
                                        <strong>
                                            {comment.userProfile?.profileOwner?.username ||
                                                "User"}
                                        </strong>

                                        <p>{comment.text}</p>
                                    </div>

                                    <span className="comment-date">
                                        {comment.createdAt
                                            ? new Date(
                                                comment.createdAt
                                            ).toLocaleString()
                                            : ""}
                                    </span>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </>

        </div>
    );
}


