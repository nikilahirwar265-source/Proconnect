const { initializeApp, cert } = require("firebase-admin/app");
const { getMessaging } = require("firebase-admin/messaging");

const serviceAccount = require("../config/serviceAccountKey.json");

const app = initializeApp({
    credential: cert(serviceAccount)
});

const messaging = getMessaging(app);

console.log("Firebase Admin connected successfully!");

module.exports = { app, messaging };