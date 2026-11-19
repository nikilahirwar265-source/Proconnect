
import { useEffect, useState } from "react";
import socket from "./socket";

export function Notifications() {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        const handleNotification = (notification) => {
            console.log("New notification:", notification);

            setNotifications((prev) => [
                notification,
                ...prev
            ]);
        };

        const handleConnect = () => {
            console.log("Socket connected:", socket.id);
        };

        const handleError = (err) => {
            console.error("Socket connection error:", err.message);
        };

        socket.on("newNotification", handleNotification);
        socket.on("connect", handleConnect);
        socket.on("connect_error", handleError);

        if (!socket.connected) {
            socket.connect();
        }

        return () => {
            socket.off("newNotification", handleNotification);
            socket.off("connect", handleConnect);
            socket.off("connect_error", handleError);
        };
    }, []);

    return (
        <div>
            <h3>Notifications ({notifications.length})</h3>

            {notifications.length === 0 ? (
                <p>No notifications yet</p>
            ) : (
                notifications.map((notification, index) => (
                    <div key={notification._id || index}>
                        {notification.message}
                    </div>
                ))
            )}
        </div>
    );
}
