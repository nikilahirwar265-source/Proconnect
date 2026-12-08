import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import '../../Styles/Networks/visitUserProfile.css';
import { UserImage } from "./userImage";
import { UserBgImage } from "./UserBgImage";
import { UserEducations } from "./userEducations";
import { UserPosts } from "./userPosts";
import { Nabvar } from "../Nabvar";
import { useNavigate } from "react-router-dom";
import { FollowButton } from "./FollowButton";
import { ProfileSkeleton } from "../UserProfile/ProfileSkeleton";
import { apiFetch } from "../../api";

export function VisitUserProfile() {
    const [Data, setData] = useState(null);
    const [currentProfile, setCurrentProfile] = useState(null);
    const location = useLocation();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);


    const { userProfileId, username } = location.state || {};
    useEffect(() => {
        const userData = async () => {
            try {
                setLoading(true);
                const res = await apiFetch("/visitUserProfile/", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",

                    },
                    credentials: "include",
                    body: JSON.stringify({
                        userProfileId: userProfileId
                    })
                });
                const data = await res.json();
                console.log(data);
                setData(data.userData);
                setCurrentProfile(data.currentProfile);



            } catch (err) {
                console.log(err);
            } finally {
                setLoading(false);
            }

        }

        userData();
    }, []);

    // userChats Route
    const userChats = async (profileImage, headline) => {
        navigate("/usersChats", {
            state: {
                userProfileId: userProfileId,
                username: username,
                profileImage: profileImage,
                headline: headline,
                currentProfileId: currentProfile._id

            }
        });

    }
    // View Followers and Following
    const viewFollowersAndFollowing = () => {

        navigate("/viewFollowersAndFollowing", {
            state: {
                userFollowers: Data.followers,
                userFollowing: Data.following,
                currentProfile: currentProfile
            }
        });
    }

    if (loading) {
        return <ProfileSkeleton />
    }


    return (
        <>

            {(Data) ? <div className="profile-page">

                <div className="profile-card">

                    <div className="profile-cover">
                        <UserBgImage BgImage={Data.bg_image?.url} />
                    </div>

                    <div className="profile-info">

                        <div className="profile-avatar">
                            <UserImage Image={Data.profile_image?.url} />
                        </div>

                        <div className="profile-details">
                            <div className="profile-name">{username}</div>
                            <div className="profile-headline">{Data.headline}</div>
                        </div>

                        <div className="profile-buttons">
                            {(currentProfile && currentProfile._id !== Data?._id) ?
                                <button className="profile-message-btn"
                                    onClick={() => {
                                        userChats(Data.profile_image?.url, Data.headline);
                                    }}
                                >Message</button> : null

                            }

                            {(currentProfile && currentProfile.following && currentProfile.following.some(following => following._id === Data._id)) ?
                                <button className=" profile-message-btn" disabled>
                                    Following
                                </button> :
                                <div>
                                    {(currentProfile._id === Data?._id) ? <span className="own-post-label">You</span> :
                                        <FollowButton targetProfileId={Data?.profileOwner?._id}
                                            userName={Data?.profileOwner?.username} />
                                    }
                                </div>

                            }
                        </div>

                    </div>

                    <div style={{ paddingBottom: "2%" }}>
                        {(currentProfile && currentProfile.following &&
                            currentProfile.following.some(following => following._id === Data._id)
                            || currentProfile.followers.some(followers => followers._id === Data._id)) ?
                            <div style={{ marginLeft: "3%", color: "blue", textDecoration: "underline" }} onClick={viewFollowersAndFollowing}>

                                {(Data.followers?.length >= 1000) ? <div>&nbsp;{Data.followers?.length} Followers</div>
                                    : <div>&nbsp;{Data.followers?.length} Followers</div>

                                }
                            </div> :

                            <div style={{ marginLeft: "3%" }}> &nbsp;{Data.followers?.length} Follwers</div>

                        }

                    </div>

                </div>
                <div className="profile-sections">
                    <div className="profile-section">
                        <h2 className="about-headline">About</h2>
                        {Data.About}
                    </div>

                    <div className="profile-section">
                        <UserEducations Educations={Data.educations} />
                    </div>

                    <div className="profile-section">
                        <UserPosts Posts={Data.posts} />
                    </div>

                </div>

            </div> : null
            }



        </>
    );
}