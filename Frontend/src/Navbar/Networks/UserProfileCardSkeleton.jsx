import React from "react";
import Skeleton from "@mui/material/Skeleton";
import Box from "@mui/material/Box";

export function UserProfileCardSkeleton() {
    return (
        <Box
            sx={{
                width: "100%",
                padding: "20px",
                border: "1px solid #e0e0e0",
                borderRadius: "12px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                boxSizing: "border-box",
                backgroundColor: "#fff",
            }}
        >
            {/* User Profile Image */}
            <Skeleton
                variant="circular"
                width={85}
                height={85}
                animation="wave"
            />

            {/* Username */}
            <Skeleton
                variant="text"
                width="65%"
                height={30}
                animation="wave"
                sx={{ mt: 1 }}
            />

            {/* Headline */}
            <Skeleton
                variant="text"
                width="90%"
                height={22}
                animation="wave"
            />

            <Skeleton
                variant="text"
                width="70%"
                height={22}
                animation="wave"
            />

            {/* Follow Button */}
            <Skeleton
                variant="rounded"
                width="80%"
                height={38}
                animation="wave"
                sx={{ mt: 2, borderRadius: "20px" }}
            />
        </Box>
    );
};

