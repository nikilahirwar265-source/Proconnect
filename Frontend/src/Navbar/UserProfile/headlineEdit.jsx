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

export function EditDialog() {

    const [open, setOpen] = React.useState(false);

    const [about, setAbout] = React.useState("");

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleSave = () => {
        console.log("Updated About:", about);

        // Yahan backend API call kar sakte hain

        setOpen(false);
    };


    return (
        <>
            <Button variant="outlined" onClick={handleClickOpen} >
                Edit
            </Button>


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

                    <form action="">
                        <TextField
                            label="Headline"
                            multiline
                            rows={5}
                            fullWidth
                            defaultValue="java with DSA"
                            onChange={(e) => setAbout(e.target.value)}
                            margin="dense"
                            placeholder="add the headline "

                        />
                    </form>

                </DialogContent>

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

            </Dialog>
        </>
    );
}

