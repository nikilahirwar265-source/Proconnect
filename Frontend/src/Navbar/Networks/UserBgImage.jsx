import { useState } from "react";

export function UserBgImage({ BgImage }) {
    return (
        <>
            <img src={BgImage} alt="bg-image" />
        </>
    );
}