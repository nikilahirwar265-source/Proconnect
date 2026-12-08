import React, { useState } from "react";
import { apiFetch } from "../../api";

import DeleteIcon from '@mui/icons-material/Delete';
import {
    Box,
    Button,
    Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    TextField,
    Typography,
    IconButton,
    Divider,
} from "@mui/material";

import AddIcon from "@mui/icons-material/Add";
import CloseIcon from "@mui/icons-material/Close";
import { useEffect } from "react";
import { SkillDeleteButton } from "./skillDeleteButton";
import "../../Styles/showUserSkills.css";

export function ShowSkills({ userProfileId }) {
    const [open, setOpen] = useState(false);
    const [skillInput, setSkillInput] = useState("");

    const [skills, setSkills] = useState(null);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setSkillInput("");
    };
    const showUserSkills = async () => {
        try {
            const res = await apiFetch("/userProfile/showUserSkills", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    userProfileId: userProfileId,
                })
            });
            const Data = await res.json();
            setSkills(Data.userSkills);


        } catch (err) {
            console.log(err);
        }
    }
    useEffect(() => {
        showUserSkills();
    }, []);

    // add User skills function
    const handleSave = async (event) => {
        try {
            event.preventDefault();

            if (!skillInput.trim()) return;
            const res = await apiFetch("/userProfile/addSkills", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    userProfileId: userProfileId,
                    skill: skillInput,

                })
            });
            const Data = await res.json();
            setSkills(Data.userSkills);

            handleClose();

        } catch (err) {
            console.log(err);
            handleClose();
        }
    };

    return (
        <Box
            sx={{
                width: "100%",

                margin: "20px auto",
                backgroundColor: "#fff",
                border: "1px solid #e0e0e0",
                borderRadius: "12px",
                padding: {
                    xs: "16px",
                    sm: "20px",
                    md: "24px",
                },
                boxSizing: "border-box",
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2,
                    marginBottom: 2,
                }}
            >
                <Typography
                    variant="h6"
                    sx={{
                        fontWeight: 600,
                        fontSize: {
                            xs: "18px",
                            sm: "20px",
                        },
                    }}
                >
                    Skills
                </Typography>

                <Button
                    variant="outlined"
                    startIcon={<AddIcon />}
                    onClick={handleClickOpen}
                    sx={{
                        borderRadius: "20px",
                        textTransform: "none",
                        fontWeight: 600,
                        minWidth: "auto",
                        px: 2,
                    }}
                >
                    Add skill
                </Button>
            </Box>

            <Divider sx={{ mb: 2 }} />


            {/* Skills */}
            {skills && skills.length > 0 ? (
                <div className="skills-list">
                    {skills.map((skill) => {
                        return (
                            <div className="skill-item" key={skill._id}>

                                {/* Skill Name */}
                                <span className="skill-name">
                                    {skill.skill}
                                </span>

                                {/* Delete Button */}
                                <div
                                    className="skill-delete"
                                    onClick={showUserSkills}
                                >
                                    <SkillDeleteButton
                                        userProfileId={userProfileId}
                                        Skill_Id={skill._id}
                                    />
                                </div>

                            </div>
                        );
                    })}
                </div>
            ) : (
                <div>
                    No Skills details added yet.
                </div>
            )}
            <Dialog
                open={open}
                onClose={handleClose}
                fullWidth
                maxWidth="sm"
                PaperProps={{
                    sx: {
                        borderRadius: "14px",
                        margin: {
                            xs: "12px",
                            sm: "32px",
                        },
                    },
                }}
            >
                <DialogTitle
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        fontWeight: 600,
                    }}
                >
                    Add Skills

                    <IconButton onClick={handleClose}>
                        <CloseIcon />
                    </IconButton>
                </DialogTitle>

                <DialogContent>
                    <Typography
                        sx={{
                            color: "text.secondary",
                            fontSize: "14px",
                            mb: 2,
                        }}
                    >
                        Add one or more skills. Separate multiple skills with
                        commas.
                    </Typography>

                    <TextField
                        autoFocus
                        fullWidth
                        multiline
                        minRows={3}
                        label="Skills"
                        placeholder="Java, React.js, Node.js, MongoDB"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                    />
                </DialogContent>

                <DialogActions
                    sx={{
                        px: 3,
                        pb: 2.5,
                        gap: 1,
                    }}
                >
                    <Button
                        onClick={handleClose}
                        sx={{
                            borderRadius: "20px",
                            textTransform: "none",
                        }}
                    >
                        Cancel
                    </Button>

                    <Button
                        variant="contained"
                        onClick={handleSave}
                        disabled={!skillInput.trim()}
                        sx={{
                            borderRadius: "20px",
                            textTransform: "none",
                            px: 3,
                        }}
                    >
                        Add
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}