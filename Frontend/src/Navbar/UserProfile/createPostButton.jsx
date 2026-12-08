import * as React from "react";
import Button from "@mui/material/Button";
import { styled } from "@mui/material/styles";
import "../../Styles/post.css";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import CloseIcon from "@mui/icons-material/Close";
import ImageIcon from "@mui/icons-material/Image";
import VideoLibraryIcon from "@mui/icons-material/VideoLibrary";
import AddSharpIcon from '@mui/icons-material/AddSharp';
import { apiFetch } from "../../api";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    "& .MuiDialog-paper": {
        width: "750px",
        maxWidth: "90%",
        minHeight: "450px",
    },

    "& .MuiDialogContent-root": {
        padding: theme.spacing(2),
    },

    "& .MuiDialogActions-root": {
        padding: theme.spacing(1),
    },
}));

export function CreatePostButton({ userProfileId }) {

    const [open, setOpen] = React.useState(false);
    // Caption
    const [caption, setCaption] = React.useState("");

    // Multiple images
    const [images, setImages] = React.useState([]);

    // Multiple image previews
    const [imagePreviews, setImagePreviews] = React.useState([]);

    // Only one video
    const [video, setVideo] = React.useState(null);

    // Video preview
    const [videoPreview, setVideoPreview] = React.useState("");

    // loader 
    const [isLoader, setIsLoader] = React.useState(false);

    const imageInputRef = React.useRef(null);
    const videoInputRef = React.useRef(null);

    // OPEN / CLOSE DIALOG

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {

        setOpen(false);

    };
    const clearAll = async () => {
        setImagePreviews([]);
        setVideoPreview[""];
        setCaption([]);
        setVideo("");
        setImages([]);
    }

    // IMAGE SELECT

    const handleImageChange = (e) => {

        const files = Array.from(e.target.files);

        if (files.length > 0) {

            setImages((prevImages) => [
                ...prevImages,
                ...files
            ]);

        }

        // Same image ko dobara select karne ke liye
        e.target.value = "";
    };

    // IMAGE PREVIEW

    React.useEffect(() => {

        const urls = images.map((image) =>
            URL.createObjectURL(image)
        );
        setImagePreviews(urls);
        // Cleanup old URLs
        return () => {

            urls.forEach((url) => {
                URL.revokeObjectURL(url);
            });

        };

    }, [images]);

    // REMOVE IMAGE

    const handleImageRemove = (index) => {

        setImages((prevImages) =>
            prevImages.filter((_, i) => i !== index)
        );

    };

    // VIDEO SELECT

    const MAX_VIDEO_DURATION = 300;

    const handleVideoChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        const videoElement = document.createElement("video");

        videoElement.preload = "metadata";

        videoElement.onloadedmetadata = () => {
            const duration = videoElement.duration;

            URL.revokeObjectURL(videoElement.src);

            if (duration > MAX_VIDEO_DURATION) {
                alert("Video must be 5 minutes or less.");
                return;
            }

            setVideo(file);
        };

        videoElement.src = URL.createObjectURL(file);

        e.target.value = "";
    };

    // VIDEO PREVIEW

    React.useEffect(() => {

        if (!video) {

            setVideoPreview("");

            return;
        }

        const url = URL.createObjectURL(video);

        setVideoPreview(url);


        // Cleanup
        return () => {
            URL.revokeObjectURL(url);
        };

    }, [video]);


    // REMOVE VIDEO

    const handleVideoRemove = () => {

        setVideo(null);

        if (videoInputRef.current) {
            videoInputRef.current.value = "";
        }

    };

    // CREATE POST

    const handlePost = async () => {
        try {

            setIsLoader(true);
            // Baad mein yahan FormData banayeng

            const formData = new FormData();

            formData.append("caption", caption);

            if (images.length > 0) {
                images.forEach((image) => {
                    formData.append("images", image);
                });
            }

            if (video) {
                formData.append("video", video);
            }
            formData.append("userProfileId", userProfileId);

            console.log(formData);

            const response = await apiFetch("/userPost/createPost", {
                method: "POST",
                body: formData,
                credentials: "include"
            });

            const data = await response.json();

            console.log(data);


            handleClose();
            setIsLoader(false);
            clearAll();
        } catch (err) {
            console.log(err);
            handleClose();
            setIsLoader(false);
            clearAll();
        }


    };


    return (
        <React.Fragment>

            {/* CREATE POST BUTTON */}


            <span ><AddSharpIcon className="addButton" sx={{ fontSize: 40 }} onClick={handleClickOpen} /></span>

            {/* DIALOG */}

            <BootstrapDialog
                onClose={handleClose}
                aria-labelledby="customized-dialog-title"
                open={open}
            >

                {/* TITLE */}

                <DialogTitle
                    sx={{
                        m: 0,
                        p: 2
                    }}
                    id="customized-dialog-title"
                >
                    Create Post
                </DialogTitle>

                {/* CLOSE DIALOG */}

                <IconButton
                    aria-label="close"
                    onClick={handleClose}
                    sx={(theme) => ({
                        position: "absolute",
                        right: 8,
                        top: 8,

                    })}
                >
                    <CloseIcon />
                </IconButton>

                <DialogContent dividers>

                    {/* CAPTION */}

                    <TextField
                        fullWidth
                        multiline
                        rows={5}
                        placeholder="Write something..."
                        value={caption}
                        onChange={(e) =>
                            setCaption(e.target.value)
                        }
                        sx={{
                            mb: 2,

                            "& .MuiOutlinedInput-root": {

                                "& fieldset": {
                                    border: "none",
                                },

                                "&:hover fieldset": {
                                    border: "none",
                                },

                                "&.Mui-focused fieldset": {
                                    border: "none",
                                },
                            },

                            "& .MuiInputBase-input": {
                                fontSize: "18px",
                            },
                        }}
                    />

                    {/* IMAGE BUTTON */}

                    <input
                        type="file"
                        accept="image/*"
                        multiple
                        hidden
                        ref={imageInputRef}
                        onChange={handleImageChange}
                    />

                    <IconButton
                        color="primary"
                        onClick={() =>
                            imageInputRef.current.click()
                        }
                    >
                        <ImageIcon fontSize="medium" />
                    </IconButton>

                    {/* VIDEO BUTTON */}


                    <input
                        type="file"
                        accept="video/*"
                        hidden
                        ref={videoInputRef}
                        onChange={handleVideoChange}
                    />

                    <IconButton
                        color="primary"
                        onClick={() =>
                            videoInputRef.current.click()
                        }
                    >
                        <VideoLibraryIcon fontSize="medium" />
                    </IconButton>

                    {/* IMAGE PREVIEWS */}

                    {imagePreviews.length > 0 && (

                        <div
                            className="imagePreviews-container"
                        >

                            {imagePreviews.map((preview, index) => (

                                <div
                                    key={preview}
                                    className="imagePreviews-innerContainer"
                                >
                                    <img
                                        src={preview}
                                        alt={`selected-${index}`}
                                        className="Previews"
                                    />

                                    {/* IMAGE REMOVE BUTTON */}

                                    <IconButton
                                        size="small"
                                        onClick={() =>
                                            handleImageRemove(index)
                                        }

                                        sx={{
                                            position: "absolute",
                                            top: "-8px",
                                            right: "-8px",
                                            width: "26px",
                                            height: "26px",
                                            backgroundColor: "white",
                                            boxShadow: 2,
                                            "&:hover": {
                                                backgroundColor:
                                                    "#f5f5f5",
                                            },
                                        }}
                                    >
                                        <CloseIcon
                                            fontSize="small"
                                        />
                                    </IconButton>

                                </div>

                            ))}

                        </div>
                    )}

                    {/* VIDEO PREVIEW */}

                    {videoPreview && (

                        <div
                            className="videoPreviews-container"
                        >

                            <video
                                src={videoPreview}
                                controls
                                className="Previews"
                            />

                            {/* VIDEO REMOVE BUTTON */}

                            <IconButton
                                size="small"
                                onClick={handleVideoRemove}
                                sx={{
                                    position: "absolute",
                                    top: "-8px",
                                    right: "-8px",
                                    width: "26px",
                                    height: "26px",
                                    backgroundColor: "white",
                                    boxShadow: 2,
                                    "&:hover": {
                                        backgroundColor:
                                            "#f5f5f5",
                                    },
                                }}
                            >
                                <CloseIcon
                                    fontSize="small"
                                />
                            </IconButton>

                        </div>
                    )}

                </DialogContent>

                {/* POST BUTTON */}

                <DialogActions>
                    {
                        (isLoader) ? <button class="btn btn-primary" type="button" style={{ borderRadius: "20px" }} disabled>
                            <span class="spinner-grow spinner-grow-sm" role="status" aria-hidden="true"></span>
                            Post...
                        </button> :
                            <Button
                                variant="contained"
                                onClick={handlePost}
                                style={{ borderRadius: "20px" }}
                            >
                                Post
                            </Button>
                    }

                </DialogActions>

            </BootstrapDialog>

        </React.Fragment>
    );
}