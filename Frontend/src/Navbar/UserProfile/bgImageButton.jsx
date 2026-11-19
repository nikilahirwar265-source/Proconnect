
import * as React from "react";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import ImageIcon from "@mui/icons-material/Image";
import DeleteIcon from '@mui/icons-material/Delete';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import { SnackbarProvider, useSnackbar } from 'notistack';
import AddSharpIcon from '@mui/icons-material/AddSharp';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    "& .MuiDialog-paper": {
        width: "800px",
        maxWidth: "90%",
        minHeight: "400px",
    },
    "& .MuiDialogContent-root": {
        padding: theme.spacing(2),
    },
    "& .MuiDialogActions-root": {
        padding: theme.spacing(1),
    },
}));

export function BackgroundImage({ userProfileId, userProfileUrl }) {
    const [open, setOpen] = React.useState(false);

    const { enqueueSnackbar } = useSnackbar();
    const [defaultImage, setDefaultImage] = React.useState(null);
    const [updateProfile, setUpdateProfile] = React.useState(false);


    // Actual selected file
    const [selectedFile, setSelectedFile] = React.useState(null);

    // Image preview URL
    const [previewUrl, setPreviewUrl] = React.useState("");

    // loader 
    const [isLoader, setIsLoader] = React.useState(false);
    // alert
    const [alert, setAlert] = React.useState(false);

    const imageInputRef = React.useRef(null);
    // show snackbar
    const handleClickVariant = (variant) => () => {
        // variant could be success, error, warning, info, or default
        enqueueSnackbar('This is a success message!', { variant });
    };

    const updatatedData = async (req, res, next) => {
        try {
            if (!userProfileId) return;
            const res = await fetch("http://localhost:8080/profileImage/backgroundImage", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    userProfileId: userProfileId,

                })
            });
            const data = await res.json();
            const profileUrl = data.profileUrl;
            setDefaultImage(profileUrl);

        } catch (err) {
            console.log(err);
        }
    }

    // call api 
    const handleClickOpen = async () => {
        setOpen(true);
        updatatedData();

    };

    const handleClose = () => {
        setOpen(false);
        setSelectedFile(null);
    };

    // Open the hidden file input
    const handleChooseImage = () => {
        imageInputRef.current?.click();
    };

    // Handle image selection
    const handleImageChange = (e) => {
        const file = e.target.files?.[0];

        if (!file) return;

        // Allow only image files
        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            e.target.value = "";
            return;
        }

        // Optional: limit image size to 5 MB
        if (file.size > 5 * 1024 * 1024) {
            alert("Image size must be less than 5 MB.");
            e.target.value = "";
            return;
        }
        if ("image/jpg" === file.type || "image/jpeg" === file.type
            || "image/png" === file.type || "image/webp" === file.type
            || "image/mp4" === file.type || "image/mov" === file.type || "image/webm" === file.type) {
            setAlert(false);
            setSelectedFile(file);
        } else {
            setAlert(true);
        }

    };

    // Create and clean up the preview URL
    React.useEffect(() => {
        if (!selectedFile) {
            setPreviewUrl("");


            return;
        }

        const objectUrl = URL.createObjectURL(selectedFile);

        setPreviewUrl(objectUrl);

        return () => {
            URL.revokeObjectURL(objectUrl);
        };
    }, [selectedFile]);

    // Handle form submission
    const handlePost = async (e) => {
        try {
            e.preventDefault();

            if (!selectedFile) {
                alert("Please select an image first.");
                return;
            }
            const formData = new FormData();
            formData.append("userProfileId", userProfileId);
            formData.append("selectedFile", selectedFile);
            setIsLoader(true);
            // API upload can be implemented here.
            const response = await fetch("http://localhost:8080/profileImage/addBackgroundImage", {
                method: "POST",
                body: formData,
                credentials: "include"
            });

            const data = await response.json();
            console.log(data);
            setSelectedFile(null);
            handleClose();
            updatatedData();
            setIsLoader(false);
            setUpdateProfile(true);



        } catch (err) {

            console.log(err);
        }


    };

    return (
        <>



            <img
                src={userProfileUrl || defaultImage}
                alt="Profile background"
                className="profile-background-image"
            />

            <IconButton
                className="background-edit-button"
                onClick={handleClickOpen}
                aria-label="Edit background image"
                size="large"
            >
                <AddSharpIcon />
            </IconButton>


            <BootstrapDialog
                onClose={handleClose}
                aria-labelledby="customized-dialog-title"
                open={open}
            >
                <DialogTitle
                    id="customized-dialog-title"
                    sx={{ m: 0, p: 2 }}
                >
                    choose Profile Photo
                </DialogTitle>

                <IconButton
                    aria-label="close"
                    onClick={handleClose}
                    sx={{
                        position: "absolute",
                        right: 8,
                        top: 8,
                        color: "grey.500",
                    }}
                >
                    <CloseIcon />
                </IconButton>

                <form onSubmit={handlePost}>
                    <DialogContent dividers>
                        <input
                            type="file"
                            accept="image/*"
                            hidden
                            ref={imageInputRef}
                            onChange={handleImageChange}
                        />

                        <Button
                            variant="outlined"
                            startIcon={<ImageIcon />}
                            onClick={handleChooseImage}
                            type="button"
                        >
                            Choose Photo
                        </Button>

                        {(previewUrl) ?
                            <div
                                style={{
                                    marginTop: "16px",
                                    textAlign: "center",
                                }}
                            >
                                <img
                                    src={previewUrl}
                                    alt="Selected preview"
                                    style={{
                                        width: "100%", height: "200px"
                                    }}

                                />


                                <div style={{ marginTop: "8px" }}>

                                </div>

                                <Button
                                    style={{ color: "black" }}
                                    size="small"
                                    type="button"
                                    onClick={() => {
                                        setSelectedFile(null);

                                        if (imageInputRef.current) {
                                            imageInputRef.current.value = "";
                                        }
                                    }}
                                >
                                    <DeleteIcon />
                                </Button>
                            </div> :
                            <div
                                style={{
                                    marginTop: "16px",
                                    textAlign: "center",
                                }}
                            >
                                <img
                                    src={defaultImage}
                                    alt="Selected preview"
                                    style={{
                                        width: "100%", height: "200px"
                                    }}

                                />
                            </div>

                        }
                    </DialogContent>
                    {(alert) ? <Stack sx={{ width: '100%' }} spacing={2}>

                        <Alert severity="error">Only PNG, JPEG, WEBP, MP4, WEBM, and MOV file formats are allowed.”</Alert>
                    </Stack> : null}

                    <DialogActions>
                        <Button
                            onClick={handleClose}
                            type="button"
                        >
                            Cancel
                        </Button>
                        {
                            (isLoader) ? <button class="btn btn-primary" type="button" disabled>
                                <span class="spinner-grow spinner-grow-sm" role="status" aria-hidden="true"></span>
                                uploading...</button> :
                                <Button
                                    variant="contained"
                                    size="small"
                                    type="submit"
                                    disabled={!selectedFile}
                                    onClick={handleClickVariant('success')}
                                >
                                    Upload Photo
                                </Button>
                        }

                    </DialogActions>
                </form>
            </BootstrapDialog>
        </>
    );
}
