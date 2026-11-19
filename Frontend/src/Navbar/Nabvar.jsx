import { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import { UserProfile } from "./UserProfile/userProfile";
import { Networks } from "./Networks/Networks";
import { HomePage } from "./HomePage/homePage";

import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import HomeIcon from '@mui/icons-material/Home';
import PeopleIcon from '@mui/icons-material/People';
import AddIcon from '@mui/icons-material/Add';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonPinIcon from '@mui/icons-material/PersonPin';
import PhoneIcon from '@mui/icons-material/Phone';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';


function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            tabIndex={0}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
        </div>
    );
}

CustomTabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
};

function a11yProps(index) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    };
}

export function Nabvar() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const [value, setValue] = React.useState(0);
    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    const goLoginpage = async (req, res) => {
        navigate("/loginForm");
    }
    const goSignupPage = async (req, res) => {
        navigate("/signup");
    }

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
                setUser(null);
            }

        } catch (err) {
            console.log(err);
        }
    }

    useEffect(() => {
        const checkLogin = async () => {
            try {
                const response = await fetch(
                    "http://localhost:8080/auth/checkLogin", {
                    credentials: "include"
                }

                );

                const data = await response.json();

                if (response.ok) {
                    console.log(data.user.username);
                    setUser(data.user);
                } else {
                    setUser(null);
                }
            } catch (error) {
                console.log(error);
                setUser(null);
            } finally {
                setLoading(false);
            }
        };

        checkLogin();
    }, []);

    if (loading) {
        return <h2>Loading...</h2>;
    }

    return (
        <nav>
            <h2>Linkedin</h2>

            {user ? (
                <>
                    <div>
                        <div>Welcome, {user.username}
                            <button onClick={logOut}>Logout</button>
                        </div>


                        <Box sx={{ width: '100%' }}>
                            <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                                <Tabs value={value} onChange={handleChange} aria-label="icon label tabs example">
                                    <Tab icon={<HomeIcon />} label="Home" {...a11yProps(0)} />
                                    <Tab icon={<PeopleIcon />} label="Networks" {...a11yProps(1)} />
                                    <Tab icon={<AddIcon />} label="Post" {...a11yProps(2)} />
                                    <Tab icon={<  AccountCircleIcon />} label="Me" {...a11yProps(3)} />
                                </Tabs>
                            </Box>
                            <CustomTabPanel value={value} index={0}>
                                <HomePage />
                            </CustomTabPanel>
                            <CustomTabPanel value={value} index={1}>
                                <Networks />
                            </CustomTabPanel>
                            <CustomTabPanel value={value} index={2}>
                                three
                            </CustomTabPanel>
                            <CustomTabPanel value={value} index={3}>
                                <UserProfile userId={user._id} email={user.email} userName={user.username} />
                            </CustomTabPanel>
                        </Box>
                    </div>
                </>
            ) : (
                <>
                    <span onClick={goLoginpage}>Login</span> &nbsp;
                    <span onClick={goSignupPage}>SignUp</span>
                </>
            )}

        </nav>
    );
}

