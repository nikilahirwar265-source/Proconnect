import { useState, useEffect } from "react";
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { apiFetch } from "../../api";

export function LikeButton({ Post, currentProfileId }) {
    const [userPost, setUserPost] = useState(null);

    useEffect(() => {
        setUserPost(Post);

    }, []);


    // this is like function
    const Like = async (currentProfileId, PostId) => {
        try {

            const res = await apiFetch("/HomePage/likePost", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    PostId: PostId,
                    currentProfileId: currentProfileId
                }),
                credentials: "include",
            });
            const data = await res.json();
            setUserPost(data.userPostData);

        } catch (err) {
            console.log(err);
        }

    }

    // this is unlike function
    const UnLike = async (currentProfileId, PostId) => {
        try {

            const res = await apiFetch("/HomePage/UnlikePost", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    PostId: PostId,
                    currentProfileId: currentProfileId
                }),
                credentials: "include",
            });
            const data = await res.json();
            setUserPost(data.userPostData);

        } catch (err) {
            console.log(err);
        }

    }

    return (
        <>
            {(userPost && userPost.likes && userPost.likes.some(like => like === currentProfileId.toString())) ?
                <span>
                    <span aria-hidden="true" onClick={() => {
                        UnLike(currentProfileId, userPost._id);
                    }} > <FavoriteIcon sx={{ color: "red", fontSize: 25 }} /></span>
                    {userPost.likes.length}
                </span> :
                <span>
                    <span aria-hidden="true" onClick={() => {
                        Like(currentProfileId, userPost._id);
                    }}> < FavoriteBorderIcon sx={{ fontSize: 25 }} /></span> {(userPost && userPost.likes) ? <>{userPost.likes.length} </> : null}

                </span>
            }
        </>
    );
}