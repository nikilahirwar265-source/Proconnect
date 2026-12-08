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

export function Headline({ Headline, userProfileId }) {
    const [headline, setHeadline] = useState("");
    const [userHeadline, setUserHeadline] = useState("");
    const [open, setOpen] = React.useState(false);

    useEffect(() => {
        setHeadline(Headline);
        setUserHeadline(Headline);
    }, [Headline])
    const [about, setAbout] = React.useState("");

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
            const res = await apiFetch("/userProfile/headline", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    userProfileId: userProfileId,
                    headline: headline


                })
            });
            const response = await res.json();

            setUserHeadline(response.Data.headline);
            setHeadline(response.Data.headline);




            // importent line
            setOpen(false);
        } catch (err) {
            console.log(err);
        }
    };




    return (<>
        {
            (Headline) ? <div > {userHeadline}

                <>

                    <EditSharpIcon className="edit-icon" sx={{ fontSize: 38 }} onClick={handleClickOpen} />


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
                            Edit Headline
                        </DialogTitle>

                        <DialogContent>

                            <form>
                                <TextField
                                    label="Headline"
                                    multiline
                                    required
                                    rows={5}
                                    fullWidth
                                    value={headline}
                                    onChange={(e) => setHeadline(e.target.value)}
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
                <div className="profile-headline"> {userHeadline}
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
                                Add Headline
                            </DialogTitle>

                            <DialogContent>

                                <form action="">
                                    <TextField
                                        label="Headline"
                                        multiline
                                        rows={5}
                                        fullWidth
                                        value={headline}
                                        onChange={(e) => setHeadline(e.target.value)}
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