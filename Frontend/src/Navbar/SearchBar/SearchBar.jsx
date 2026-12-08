import { useState } from "react";
import "../../Styles/SearchBar/SearchBar.css";
import { useNavigate } from "react-router-dom";
import { UserConversationsSkeleton } from "../Message/UserConversationsSkeleton";
import { apiFetch } from "../../api";

export function SearchBar() {
    const [searchText, setSearchText] = useState("");
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    const [users, setUsers] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const handleOnChange = async (e) => {
        try {
            setLoading(true);
            setSearchText(e.target.value);
            if (searchText === "") return;
            const res = await apiFetch("/Search/User", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    SearchText: searchText
                })

            });
            const Data = await res.json();
            setUsers(Data.userData);

        } catch (err) {
            console.log(err);
        } finally {
            setLoading(false);
        }

    }
    // VisitUser Profile
    const goToUserProfile = async (userProfileId, username) => {
        navigate("/visitUserProfile", {
            state: {
                userProfileId: userProfileId,
                username: username
            }
        });

    }





    return (
        <div className="search-page">

            {/* Search Bar */}
            <div className="search-box">
                <input
                    type="search"
                    placeholder="Search people"
                    value={searchText}
                    onChange={handleOnChange}
                    aria-label="Search people and posts"
                />
            </div>


            {/* Users */}
            {users && users.length > 0 && !loading ? (

                <div className="search-users">

                    {users.map((user) => {

                        return (
                            <div
                                className="search-user-card"
                                key={user._id}
                                onClick={() => { goToUserProfile(user?._id, user?.profileOwner?.username); }}
                            >

                                <img
                                    src={user?.profile_image?.url}
                                    alt="profileImage"
                                    className="search-user-image"
                                />

                                <div className="search-user-info">

                                    <span className="search-username">
                                        {user?.profileOwner?.username}
                                    </span>

                                    <span className="search-headline">
                                        {user?.headline || "No headline"}
                                    </span>

                                </div>

                            </div>
                        );

                    })}

                </div>

            ) : (

                searchText.length > 0 && (
                    <div className="search-not-found">
                        {(searchText.length > 1 && !loading) ?
                            <div>Users not found!</div> :
                            <div><UserConversationsSkeleton />
                                <UserConversationsSkeleton />
                                <UserConversationsSkeleton />
                            </div>
                        }
                    </div>
                )

            )}

        </div>
    );

}