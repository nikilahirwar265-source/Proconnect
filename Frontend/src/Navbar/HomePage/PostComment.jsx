
import { useState, useEffect } from "react";
import CommentOutlinedIcon from "@mui/icons-material/CommentOutlined";
import "../../Styles/HomePage/commentSection.css"
import { apiFetch } from "../../api";

export function PostComment({ currentUser, PostId }) {
    const [showComments, setShowComments] = useState(false);
    const [comments, setComments] = useState([]);

    //comment function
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

    return (
        <div className="comment-section">
            <span>
                <span aria-hidden="true" onClick={() => {


                }}>
                    <CommentOutlinedIcon sx={{ fontSize: 20, color: "#606770" }} />
                </span>{comments.length}
            </span>

        </div>
    );
}