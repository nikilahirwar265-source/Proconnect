import React from "react";
import Skeleton from "@mui/material/Skeleton";
import Box from "@mui/material/Box";

export function HomeSkeleton() {
    return (
        <Box
            sx={{
                width: "100%",
                maxWidth: "1000px",
                margin: "20px auto",
                padding: { xs: "10px", sm: "15px", md: "20px" },
            }}
        >
            {/* ================= PROFILE CARD ================= */}
            <Box
                sx={{
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    padding: "15px",
                    backgroundColor: "#fff",
                }}
            >
                {/* Profile Header */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                        }}
                    >
                        {/* Profile Image */}
                        <Skeleton
                            variant="circular"
                            width={55}
                            height={55}
                            animation="wave"
                        />

                        {/* Name + Headline */}
                        <Box>
                            <Skeleton
                                variant="text"
                                width={140}
                                height={25}
                                animation="wave"
                            />

                            <Skeleton
                                variant="text"
                                width={200}
                                height={20}
                                animation="wave"
                            />
                        </Box>
                    </Box>

                    {/* Follow Button */}
                    <Skeleton
                        variant="rounded"
                        width={85}
                        height={36}
                        animation="wave"
                    />
                </Box>

                {/* ================= POST ================= */}

                {/* Caption */}
                <Box sx={{ marginTop: "15px" }}>
                    <Skeleton
                        variant="text"
                        width="95%"
                        height={25}
                        animation="wave"
                    />

                    <Skeleton
                        variant="text"
                        width="70%"
                        height={25}
                        animation="wave"
                    />
                </Box>

                {/* Post Image */}
                <Skeleton
                    variant="rectangular"
                    width="100%"
                    height={400}
                    animation="wave"
                    sx={{
                        marginTop: "10px",
                        borderRadius: "8px",
                    }}
                />

                {/* Like / Comment / Share */}
                <Box
                    sx={{
                        display: "flex",
                        gap: "20px",
                        marginTop: "15px",
                    }}
                >
                    <Skeleton
                        variant="rounded"
                        width={70}
                        height={30}
                    />

                    <Skeleton
                        variant="rounded"
                        width={90}
                        height={30}
                    />

                    <Skeleton
                        variant="rounded"
                        width={70}
                        height={30}
                    />
                </Box>
            </Box>

            {/* ================= SECOND POST ================= */}

            <Box
                sx={{
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    padding: "15px",
                    marginTop: "20px",
                    backgroundColor: "#fff",
                }}
            >
                {/* User */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                        }}
                    >
                        <Skeleton
                            variant="circular"
                            width={55}
                            height={55}
                        />

                        <Box>
                            <Skeleton
                                variant="text"
                                width={150}
                                height={25}
                            />

                            <Skeleton
                                variant="text"
                                width={180}
                                height={20}
                            />
                        </Box>
                    </Box>

                    {/* Follow */}
                    <Skeleton
                        variant="rounded"
                        width={85}
                        height={36}
                    />
                </Box>

                {/* Caption */}
                <Box sx={{ marginTop: "15px" }}>
                    <Skeleton
                        variant="text"
                        width="90%"
                        height={25}
                    />

                    <Skeleton
                        variant="text"
                        width="60%"
                        height={25}
                    />
                </Box>

                {/* Post Image */}
                <Skeleton
                    variant="rectangular"
                    width="100%"
                    height={400}
                    sx={{
                        marginTop: "10px",
                        borderRadius: "8px",
                    }}
                />

                {/* Actions */}
                <Box
                    sx={{
                        display: "flex",
                        gap: "20px",
                        marginTop: "15px",
                    }}
                >
                    <Skeleton
                        variant="rounded"
                        width={70}
                        height={30}
                    />

                    <Skeleton
                        variant="rounded"
                        width={90}
                        height={30}
                    />

                    <Skeleton
                        variant="rounded"
                        width={70}
                        height={30}
                    />
                </Box>
            </Box>

            {/* ================= Third POST ================= */}

            <Box
                sx={{
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    padding: "15px",
                    marginTop: "20px",
                    backgroundColor: "#fff",
                }}
            >
                {/* User */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: "12px",
                        }}
                    >
                        <Skeleton
                            variant="circular"
                            width={55}
                            height={55}
                        />

                        <Box>
                            <Skeleton
                                variant="text"
                                width={150}
                                height={25}
                            />

                            <Skeleton
                                variant="text"
                                width={180}
                                height={20}
                            />
                        </Box>
                    </Box>

                    {/* Follow */}
                    <Skeleton
                        variant="rounded"
                        width={85}
                        height={36}
                    />
                </Box>

                {/* Caption */}
                <Box sx={{ marginTop: "15px" }}>
                    <Skeleton
                        variant="text"
                        width="90%"
                        height={25}
                    />

                    <Skeleton
                        variant="text"
                        width="60%"
                        height={25}
                    />
                </Box>

                {/* Post Image */}
                <Skeleton
                    variant="rectangular"
                    width="100%"
                    height={400}
                    sx={{
                        marginTop: "10px",
                        borderRadius: "8px",
                    }}
                />

                {/* Actions */}
                <Box
                    sx={{
                        display: "flex",
                        gap: "20px",
                        marginTop: "15px",
                    }}
                >
                    <Skeleton
                        variant="rounded"
                        width={70}
                        height={30}
                    />

                    <Skeleton
                        variant="rounded"
                        width={90}
                        height={30}
                    />

                    <Skeleton
                        variant="rounded"
                        width={70}
                        height={30}
                    />
                </Box>
            </Box>
        </Box>
    );
};

