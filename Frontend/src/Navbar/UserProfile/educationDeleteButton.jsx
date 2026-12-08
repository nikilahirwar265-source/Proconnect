import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import DeleteIcon from '@mui/icons-material/Delete';
import { apiFetch } from "../../api";


const Transition = React.forwardRef(function Transition(props, ref) {
    return <Slide direction="up" ref={ref} {...props} />;
});

export function EducationDeleteButton({ userProfileId, EducationId }) {
    const [open, setOpen] = React.useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    const handleDelete = async () => {
        // Yahan apni delete API call kar sakte hain
        try {
            console.log("Item deleted");
            setOpen(false);

            const res = await apiFetch("/userProfile/deleteEducation", {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    userProfileId: userProfileId,
                    EducationId: EducationId

                })
            });
            const response = await res.json();
            if (res.ok) {
                console.log("data was deleted Successfully");
            }

        } catch (err) {
            console.log(err);
        }

    };

    return (
        <React.Fragment>

            {/* Delete Button */}

            <DeleteIcon className="delete-icon" sx={{ fontSize: 38 }} onClick={handleClickOpen} />

            {/* Confirmation Dialog */}
            <Dialog
                open={open}
                slots={{
                    transition: Transition,
                }}
                keepMounted
                onClose={handleClose}
                aria-describedby="delete-dialog-description"
            >

                <DialogTitle>
                    Delete Confirmation
                </DialogTitle>

                <DialogContent>
                    <DialogContentText id="delete-dialog-description">
                        Are you sure you want to delete this item?
                        This action cannot be undone.
                    </DialogContentText>
                </DialogContent>

                <DialogActions>

                    {/* Cancel */}
                    <Button onClick={handleClose}>
                        Cancel
                    </Button>

                    {/* Delete */}
                    <Button
                        onClick={handleDelete}
                        color="error"
                        variant="contained"
                        autoFocus

                    >
                        Delete
                    </Button>

                </DialogActions>

            </Dialog>

        </React.Fragment>
    );
}
