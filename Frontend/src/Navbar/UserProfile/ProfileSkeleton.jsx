import React from "react";
import Skeleton from "@mui/material/Skeleton";
import Box from "@mui/material/Box";

export function ProfileSkeleton() {

    return (
        <Box
            sx={{
                width: "100%",
                maxWidth: "900px",
                margin: "20px auto",
                padding: "20px",
            }}
        >
            {/* Cover Image */}
            <Skeleton
                variant="rectangular"
                width="100%"
                height={220}
                animation="wave"
                sx={{
                    borderRadius: "10px",
                }}
            />

            {/* Profile Image */}
            <Box
                sx={{
                    marginTop: "-60px",
                    marginLeft: "30px",
                    position: "relative",
                }}
            >
                <Skeleton
                    variant="circular"
                    width={120}
                    height={120}
                    animation="wave"
                    sx={{
                        border: "5px solid white",
                    }}
                />
            </Box>

            {/* Name */}
            <Skeleton
                variant="text"
                width="40%"
                height={45}
                animation="wave"
                sx={{ marginTop: "10px" }}
            />

            {/* Headline */}
            <Skeleton
                variant="text"
                width="65%"
                height={30}
                animation="wave"
            />

            {/* Location */}
            <Skeleton
                variant="text"
                width="35%"
                height={25}
                animation="wave"
            />

            {/* Buttons */}
            <Box
                sx={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "15px",
                }}
            >
                <Skeleton
                    variant="rounded"
                    width={100}
                    height={40}
                    animation="wave"
                />

                <Skeleton
                    variant="rounded"
                    width={100}
                    height={40}
                    animation="wave"
                />
            </Box>

            {/* About Section */}
            <Box sx={{ marginTop: "30px" }}>
                <Skeleton
                    variant="text"
                    width="20%"
                    height={35}
                    animation="wave"
                />

                <Skeleton
                    variant="text"
                    width="100%"
                    height={25}
                    animation="wave"
                />

                <Skeleton
                    variant="text"
                    width="90%"
                    height={25}
                    animation="wave"
                />

                <Skeleton
                    variant="text"
                    width="75%"
                    height={25}
                    animation="wave"
                />
            </Box>

            {/* Skills Section */}
            <Box sx={{ marginTop: "30px" }}>
                <Skeleton
                    variant="text"
                    width="20%"
                    height={35}
                    animation="wave"
                />

                <Box
                    sx={{
                        display: "flex",
                        gap: "10px",
                        flexWrap: "wrap",
                        marginTop: "10px",
                    }}
                >
                    <Skeleton variant="rounded" width={90} height={35} />
                    <Skeleton variant="rounded" width={110} height={35} />
                    <Skeleton variant="rounded" width={80} height={35} />
                    <Skeleton variant="rounded" width={100} height={35} />
                </Box>
            </Box>
        </Box>
    );
};
