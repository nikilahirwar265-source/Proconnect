import { useState } from "react";
import '../../Styles/Networks/userInvitations.css';
import { apiFetch } from "../../api";

export function IgnoreInvitationButton() {

    const ignoreInvitations = async () => {
        try {
            const res = await apiFetch("/Networks/userInvitations/Ignore", {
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