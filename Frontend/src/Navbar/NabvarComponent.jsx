import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { SearchDrawer } from "./SearchBar/SearchDrawer";
import { Link } from "react-router-dom";
import { SignUp } from "../Authentication/signupForm";
import "../Styles/Nabvar/Nabvar.css";
import HomeIcon from '@mui/icons-material/Home';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import PeopleIcon from '@mui/icons-material/People';
import AddIcon from '@mui/icons-material/Add';
import ForumOutlinedIcon from '@mui/icons-material/ForumOutlined';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';



const navItems = [
    { label: "Home", path: "/home", icon: <HomeIcon /> },
    { label: "Networks", path: "/networks", icon: <PeopleIcon /> },
    { label: "Post", path: "/create-post", icon: <AddIcon /> },
    { label: "Messages", path: "/userConversations", icon: <ForumOutlinedIcon /> },
    { label: "profile", path: "/profile", icon: <AccountCircleIcon /> }

];

export function NabvarComponent() {
    const navigate = useNavigate();
    const [searchText, setSearchText] = useState("");
    const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
    const [user, setUser] = useState(null);




    const handleSearch = (e) => {
        e.preventDefault();

        const query = searchText.trim();

        if (!query) return;

        navigate(`/search?q=${encodeURIComponent(query)}`);
        setMobileSearchOpen(false);
    };




    // logout Api
    const logOut = async (req, res) => {
        try {
            const res = await fetch("http://localhost:8080/auth/logout", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include"
            });
            const response = await res.json();
            if (response.message === "User logout successfully") {
                navigate("/loginForm");
                setUser(null);

            }

        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        const checkLogin = async () => {
            try {
                const response = await fetch("http://localhost:8080/auth/checkLogin", {
                    credentials: "include"
                });

                const data = await response.json();

                if (data.loggedIn) {

                    setUser(data.user);
                    navigate("/home");
                    setUser(data.user);


                }
                if (!data.loggedIn) {
                    navigate("/signup");
                }

            } catch (error) {
                console.log(error);
                setUser(null);
            }
        };

        checkLogin();
    }, []);



    return (<>
        {(user) ?

            <nav className="main-navbar">

                <div className="navbar-inner">

                    <NavLink to="/" className="navbar-logo">
                        <img src="https://tse2.mm.bing.net/th/id/OIP.blj43yiwfpvhpru5NWM97gHaHa?r=0&pid=Api&h=220&P=0" alt="logo" width={60} height={60} style={{ borderRadius: "50%" }} />
                    </NavLink>



                    <div className="Search"><SearchDrawer /></div>

                    <div className="navbar-links">
                        <NavLink
                            key="Home"
                            to="/home"
                            end={"/home" === "/"}
                            className={({ isActive }) =>
                                `navbar-link ${isActive ? "active" : ""}`
                            }
                        >
                            <span className="navbar-icon"><HomeIcon /></span>
                            <span className="navbar-label">Home</span>
                        </NavLink>
                        <NavLink
                            key="Networks"
                            to="/networks"
                            end={"/networks" === "/"}
                            className={({ isActive }) =>
                                `navbar-link ${isActive ? "active" : ""}`
                            }
                        >
                            <span className="navbar-icon"><PeopleIcon /></span>
                            <span className="navbar-label">Networks</span>
                        </NavLink>

                        <NavLink
                            id="Search-icon"
                            key="Search"
                            to="/SearchBar"
                            end={"/SearchBar" === "/"}
                            className={({ isActive }) =>
                                `navbar-link ${isActive ? "active" : ""}`
                            }
                        >
                            <span className="navbar-icon"><SearchIcon /></span>
                            <span className="navbar-label">Search</span>
                        </NavLink>
                        {/* <NavLink
                            key="Post"
                            to="/create-post"
                            end={"/create-post" === "/"}
                            className={({ isActive }) =>
                                `navbar-link ${isActive ? "active" : ""}`
                            }
                        >
                            <span className="navbar-icon"><AddIcon /></span>
                            <span className="navbar-label">Post</span>
                        </NavLink> */}
                        <NavLink
                            key="Messages"
                            to="/userConversations"
                            end={"/userConversations" === "/"}
                            className={({ isActive }) =>
                                `navbar-link ${isActive ? "active" : ""}`
                            }
                        >
                            <span className="navbar-icon"><ForumOutlinedIcon /></span>
                            <span className="navbar-label">Messages</span>
                        </NavLink>
                        <NavLink
                            key="Profile"
                            to="/profile"
                            state={{ userId: user._id, Email: user.Email, userName: user.username }}
                            end={"/profile" === "/"}
                            className={({ isActive }) =>
                                `navbar-link ${isActive ? "active" : ""}`
                            }
                        >
                            <span className="navbar-icon"><AccountCircleIcon /></span>
                            <span className="navbar-label">Profile</span>
                        </NavLink>
                        {/* <div>
                            <button onClick={logOut}>logout</button>
                        </div> */}
                    </div>


                    {/* Mobile search panel */}
                    {mobileSearchOpen && (
                        <form
                            className="mobile-search-panel"
                            onSubmit={handleSearch}
                        >
                            <SearchIcon />

                            <input
                                type="search"
                                placeholder="Search people, posts..."
                                value={searchText}
                                onChange={(e) => setSearchText(e.target.value)}
                                autoFocus
                            />

                            <button type="submit" aria-label="Submit search">
                                Search
                            </button>
                        </form>
                    )}


                </div>
            </nav> : <div></div>
        }

    </>);
}