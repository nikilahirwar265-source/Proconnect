import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../../Styles/userProfile.css";
import * as React from "react";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Draggable from "react-draggable";
import EditSharpIcon from '@mui/icons-material/EditSharp';
import AddSharpIcon from '@mui/icons-material/AddSharp';
import { apiFetch } from "../../api";

function PaperComponent(props) {
    const nodeRef = React.useRef(null);

    return (
        <Draggable
            nodeRef={nodeRef}
            handle="#draggable-dialog-title"
            cancel={'[class*="MuiDialogContent-root"]'}
        >
            <Paper {...props} ref={nodeRef} />
        </Draggable>
    );
}





export function UserAbout({ About, userProfileId }) {
    const [about, setAbout] = useState("");
    const [userAbout, setUserAbout] = useState("");
    const [open, setOpen] = React.useState(false);



    useEffect(() => {
        setAbout(About);
        setUserAbout(About);
    }, [About])


    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleSave = async () => {
        try {
            console.log("Updated Headline:");
            // Yahan backend API call kar sakte hain
            const res = await apiFetch("/userProfile/About", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    userProfileId: userProfileId,
                    About: about,


                })
            });
            const response = await res.json();

            setUserAbout(response.Data.About);
            setAbout(response.Data.About);




            // importent line
            setOpen(false);
        } catch (err) {
            console.log(err);
        }
    };




    return (<>
        {
            (About) ? <div >
                <div className="user-container">
                    <div className="about-header">
                        <h3>About</h3>

                        <EditSharpIcon
                            className="edit-icon"
                            sx={{ fontSize: 38 }}
                            onClick={handleClickOpen}
                        />
                    </div>

                    <div className="about-content">
                        {userAbout ? (
                            <p>{userAbout}</p>
                        ) : (
                            <p className="about-empty">
                                Add a summary to tell others about yourself.
                            </p>
                        )}
                    </div>
                </div>

                <>
                    <Dialog
                        open={open}
                        onClose={handleClose}
                        PaperComponent={PaperComponent}
                        aria-labelledby="draggable-dialog-title"
                        sx={{
                            "& .MuiDialog-paper": {
                                width: "800px",
                                maxWidth: "90vw",
                            }
                        }}
                    >

                        <DialogTitle
                            style={{ cursor: "move" }}
                            id="draggable-dialog-title"
                        >
                            Edit About
                        </DialogTitle>

                        <DialogContent>

                            <form action="">
                                <TextField
                                    label="Headline"
                                    multiline
                                    rows={5}
                                    fullWidth
                                    value={about}
                                    onChange={(e) => setAbout(e.target.value)}
                                    margin="dense"
                                    placeholder="add the headline "
                                />
                                <DialogActions>

                                    <Button onClick={handleClose}>
                                        Cancel
                                    </Button>

                                    <Button
                                        variant="contained"
                                        onClick={handleSave}
                                    >
                                        Save
                                    </Button>

                                </DialogActions>

                            </form>

                        </DialogContent>



                    </Dialog>
                </>

            </div> :
                <div className="user-container">About: {userAbout}
                    <>

                        <AddSharpIcon className="addButton" sx={{ fontSize: 38 }} onClick={handleClickOpen} />

                        <Dialog
                            open={open}
                            onClose={handleClose}
                            PaperComponent={PaperComponent}
                            aria-labelledby="draggable-dialog-title"
                            sx={{
                                "& .MuiDialog-paper": {
                                    width: "800px",
                                    maxWidth: "90vw",
                                }
                            }}
                        >

                            <DialogTitle
                                style={{ cursor: "move" }}
                                id="draggable-dialog-title"
                            >
                                Add About
                            </DialogTitle>

                            <DialogContent>

                                <form action="">
                                    <TextField
                                        label="Headline"
                                        multiline
                                        rows={5}
                                        fullWidth
                                        value={about}
                                        onChange={(e) => setAbout(e.target.value)}
                                        margin="dense"
                                        placeholder="add the headline "
                                    />
                                    <DialogActions>

                                        <Button onClick={handleClose}>
                                            Cancel
                                        </Button>

                                        <Button
                                            variant="contained"
                                            onClick={handleSave}
                                        >
                                            Save
                                        </Button>

                                    </DialogActions>

                                </form>

                            </DialogContent>



                        </Dialog>
                    </>

                </div>
        }

    </>);
}