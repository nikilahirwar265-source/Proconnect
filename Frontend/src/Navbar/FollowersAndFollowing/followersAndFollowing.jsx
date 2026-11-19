import { dividerClasses } from "@mui/material";
import { useState } from "react";
import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { useLocation } from "react-router-dom";
import { FollowButton } from "../Networks/FollowButton";
import { UserFollowers } from "./userFollowers";
import { UserFollowing } from "./userFollowing";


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

export function ViewFollowersAndFollowing() {
    const location = useLocation();
    const { userFollowers, userFollowing, currentProfile } = location.state || {};
    const [value, setValue] = React.useState(0);

    const handleChange = (event, newValue) => {
        setValue(newValue);
    };


    return (
        <>
            <div  >
                <Box sx={{ width: '100%', padding: "0px" }}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <Tabs value={value} onChange={handleChange} aria-label="icon label tabs example">
                            <Tab label="Followers" {...a11yProps(0)} />
                            <Tab label="Following" {...a11yProps(1)} />

                        </Tabs>
                    </Box>
                    <CustomTabPanel value={value} index={0}>
                        <UserFollowers userFollowers={userFollowers} currentProfile={currentProfile} />
                    </CustomTabPanel>

                    <CustomTabPanel value={value} index={1} >
                        <UserFollowing userFollowing={userFollowing} currentProfile={currentProfile} />
                    </CustomTabPanel>

                </Box>
            </div>



        </>
    );
}