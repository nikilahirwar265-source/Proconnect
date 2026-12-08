import { useEffect, useState } from "react";
import "../../Styles/userProfile.css"
import "../../Styles/Networks/visitUserProfile.css";
import { Headline } from "./headline";
import { UserAbout } from "./userAbout";
import { Post } from "./post";
import { Educations } from "./education";
import { ProfileImage } from "./profileImage";
import { BackgroundImage } from "./bgImageButton";
import { SnackbarProvider, useSnackbar } from 'notistack';
import { useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { ShowSkills } from "./showSkills";
import { ProfileSkeleton } from "./ProfileSkeleton";
import { apiFetch } from "../../api";

export function UserProfile() {
    const { enqueueSnackbar } = useSnackbar();
    const navigate = useNavigate();
    const location = useLocation();
    const { userId, Email, userName } = location.state || {};

    const [userData, setUserData] = useState(null);


    useEffect(() => {

        const userData = async () => {
            try {
                console.log("userData is work");
                const res = await apiFetch("/userProfile/", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",

                    },
                    credentials: "include",
                    body: JSON.stringify({
                        userId: userId
                    })
                });
                const response = await res.json();
                const Data = response.Data;
                setUserData(Data);
                console.log(Data);

            } catch (err) {
                console.log(err);
            }

        }

        if (userId) userData();
    }, []);

    // View Followers and Following
    const viewFollowersAndFollowing = () => {

        navigate("/viewFollowersAndFollowing", {
            state: {
                userFollowers: userData?.followers,
                userFollowing: userData?.following,
                currentProfile: userData
            }
        });
    }



    return (<>
        {(userData) ?
            <div className="profile-page">
                <SnackbarProvider maxSnack={3}>

                    <div className="profile-card">
                        <div className="profile-cover">
                            <BackgroundImage userProfileId={userData?._id} userProfileUrl={userData.bg_image.url} />
                        </div>
                        <div className="profile-info">
                            <div className="profile-avatar">
                                <ProfileImage userProfileId={userData._id} userProfileUrl={userData.profile_image.url} />
                            </div>
                            <div className="profile-details">
                                <div className="profile-name">{userName}</div>
                                <Headline Headline={userData.headline} userProfileId={userData._id} />
                            </div>

                        </div>
                        <div style={{ marginLeft: "3%", color: "blue", textDecoration: "underline", paddingBottom: "2%" }}
                            onClick={viewFollowersAndFollowing}

                        >
                            {userData.followers.length} &nbsp;Followers
                        </div>


                    </div>
                    <UserAbout About={userData.About} userProfileId={userData._id} />
                    <Educations userProfileId={userData._id} />
                    <div><ShowSkills userProfileId={userData._id} /></div>

                    <div><Post userProfileId={userData._id} /></div>



                </SnackbarProvider>
            </div> :
            <div><ProfileSkeleton /></div>
        }

    </>);

}

