import { useState } from "react";
import '../../Styles/Networks/userInvitations.css';

export function IgnoreInvitationButton() {

    const ignoreInvitations = async () => {
        try {
            const res = await fetch("http://localhost:8080/Networks/userInvitations/Ignore", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",

                },
                credentials: "include",
            });

        } catch (err) {
            console.log(err);
        }
    }

    return (
        <>
            <button className="ignore-btn" onClick={ignoreInvitations}>
                Ignore
            </button>
        </>
    );
}