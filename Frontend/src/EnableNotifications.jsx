import { useState } from "react";

import { getMessaging, getToken, onMessage } from "firebase/messaging";
import { getFirebaseMessaging } from "./firebase";

export function EnableNotifications() {
    const [fcmToken, setFcmToken] = useState("");

    const enableNotifications = async () => {
        try {
            if (!("Notification" in window)) {
                alert("This browser does not support notifications.");
                return;
            }

            const permission = await Notification.requestPermission();

            if (permission !== "granted") {
                alert("Notification permission was not granted.");
                return;
            }

            const messaging = await getFirebaseMessaging();

            if (!messaging) {
                alert("Firebase messaging is not supported in this browser.");
                return;
            }

            const registration = await navigator.serviceWorker.register(
                "/firebase-messaging-sw.js"
            );
            await navigator.serviceWorker.ready;

            const token = await getToken(messaging, {
                vapidKey: import.meta.env.VITE_vapidKey,
                serviceWorkerRegistration: registration
            });

            if (token) {
                setFcmToken(token);
                console.log("FCM token:", token);
                // Token ko logged-in user ke account mein save karna
                const response = await fetch(
                    "http://localhost:8080/notifications/register-token",
                    {
                        method: "POST",
                        credentials: "include",
                        headers: {
                            "Content-Type": "application/json"
                        },
                        body: JSON.stringify({
                            token: token
                        })
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.message || "Token registration failed");
                }

                console.log("FCM token saved:", data.message);

                alert("Notifications enabled successfully!");
            } else {
                console.log("FCM token was not generated.");
            }
        } catch (error) {
            console.error("FCM setup error:", error);
            alert("Could not enable notifications. Check the console.");
        }
    };

    const sendTestNotification = async () => {
        try {
            const res = await fetch(
                "http://localhost:8080/notifications/test-push",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        token: fcmToken
                    })
                }
            );

            const data = await res.json();
            console.log("Backend response:", data);

            if (res.ok) {
                alert("Push notification sent successfully!");
            } else {
                alert(data.message || "Failed to send notification.");
            }
        } catch (error) {
            console.error("Test notification error:", error);
            alert("Could not connect to backend.");
        }
    };


    return (
        <>
            <button onClick={enableNotifications}>
                Enable Notifications
            </button><hr />
            <button
                onClick={sendTestNotification}
                disabled={!fcmToken}
            >
                Send Test Notification
            </button>
        </>

    );
}
