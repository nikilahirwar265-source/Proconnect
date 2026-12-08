import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../Styles/SearchBar/SearchDrawer.css";
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import "../../Styles/Nabvar/Nabvar.css";
import { UserConversationsSkeleton } from "../Message/UserConversationsSkeleton";
import { apiFetch } from "../../api";

export function SearchDrawer() {
    const [showDrawer, setShowDrawer] = useState(false);
    const [searchText, setSearchText] = useState("");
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
        <div className="search-container">

            {/* Search Input */}
            <div className="search-input-wrapper">
                <input
                    type="text"
                    placeholder="Search..."
                    className="search-input"
                    value={searchText}
                    onChange={handleOnChange}
                    onFocus={() => setShowDrawer(true)}
                />

                {searchText.length > 0 && (
                    <button
                        type="button"
                        className="search-clear"
                        onClick={() => setSearchText("")}
                        aria-label="Clear search"
                    >
                        <CloseIcon fontSize="small" />
                    </button>
                )}
            </div>

            {/* Search Drawer */}
            {searchText.length > 0 && (
                <div className="search-drawer">

                    {users && users.length > 0 ? (
                        <div className="search-results">

                            {users.map((user) => (
                                <div
                                    key={user._id}
                                    className="search-user"
                                    onClick={() => {
                                        goToUserProfile(user?._id, user?.profileOwner?.username);
                                        setSearchText("");
                                    }}
                                >
                                    {/* Profile Image */}
                                    <img
                                        src={user?.profile_image?.url}
                                        alt="profile"
                                        className="search-user-image"
                                    />

                                    {/* User Information */}
                                    <div className="search-user-info">
                                        <span className="search-user-name">
                                            {user?.profileOwner?.username}
                                        </span>

                                        <span className="search-user-headline">
                                            {user?.headline || "No headline"}
                                        </span>
                                    </div>
                                </div>
                            ))}

                        </div>
                    ) : (
                        <div className="no-users">

                            {(searchText.length > 1 && !loading) ?
                                <div>Users not found!</div> :
                                <div><UserConversationsSkeleton />
                                    <UserConversationsSkeleton />
                                    <UserConversationsSkeleton />
                                </div>
                            }
                        </div>
                    )}


                </div>
            )}

        </div>
    );
}

