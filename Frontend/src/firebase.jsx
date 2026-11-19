
import { initializeApp } from "firebase/app";
import { getMessaging, isSupported, onMessage } from "firebase/messaging";

const firebaseConfig = {
    apiKey: import.meta.env.VITE_apiKey,
    authDomain: import.meta.env.VITE_authDomain,
    projectId: import.meta.env.VITE_projectId,
    storageBucket: import.meta.env.VITE_storageBucket,
    messagingSenderId: import.meta.env.VITE_messagingSenderId,
    appId: import.meta.env.VITE_appId,
};

export const app = initializeApp(firebaseConfig);
console.log("Firebase connected:", app.name);
console.log("Firebase Project ID:", app.options.projectId);

export const getFirebaseMessaging = async () => {
    const supported = await isSupported();

    if (!supported) {
        return null;
    }


    return getMessaging(app);
};


export const listenForMessages = async () => {
    const supported = await isSupported();

    if (!supported) return () => { };

    const messaging = getMessaging(app);

    return onMessage(messaging, async (payload) => {
        console.log("FCM message received:", payload);

        const title = payload.notification?.title || "New notification";
        const body = payload.notification?.body || "You have a new notification";

        if (Notification.permission === "granted") {
            const registration = await navigator.serviceWorker.ready;

            await registration.showNotification(title, {
                body,
                icon: "/favicon.ico",
                tag: `notification-${Date.now()}`
            });
        }
    });
};


