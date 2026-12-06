import React from "react";
import Skeleton from "@mui/material/Skeleton";
import Box from "@mui/material/Box";

export function UserConversationsSkeleton() {
    return (
        <Box
            sx={{
                width: "100%",
                padding: "12px 15px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                boxSizing: "border-box",
            }}
        >
            {/* User Profile Image */}
            <Skeleton
                variant="circular"
                width={50}
                height={50}
                animation="wave"
                sx={{
                    flexShrink: 0,
                }}
            />

            {/* Username + Last Message */}
            <Box
                sx={{
                    flex: 1,
                    minWidth: 0,
                }}
            >
                {/* Username */}
                <Skeleton
                    variant="text"
                    width="55%"
                    height={25}
                    animation="wave"
                />

                {/* Last Message */}
                <Skeleton
                    variant="text"
                    width="80%"
                    height={20}
                    animation="wave"
                />
            </Box>
        </Box>
    );
};

