const { initializeApp, cert } = require("firebase-admin/app");
const { getMessaging } = require("firebase-admin/messaging");
require('dotenv').config();

const serviceAccount = JSON.parse(
    process.env.FIREBASE_SERVICE_ACCOUNT
);

const app = initializeApp({
    credential: cert(serviceAccount)
});

const messaging = getMessaging(app);

console.log("Firebase Admin connected successfully!");

module.exports = { app, messaging };