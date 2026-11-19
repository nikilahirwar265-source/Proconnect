
const { Server } = require("socket.io");
const userProfile = require('../models/userProfile');
const { findById } = require("../models/post");

let io;

function initializeSocket(server, sessionMiddleware, passport) {
    io = new Server(server, {
        cors: {
            origin: "http://localhost:5173",
            credentials: true
        }
    });

    const wrap = (middleware) => (socket, next) => {
        middleware(socket.request, {}, next);
    };

    // Existing session aur Passport middleware reuse karein
    io.use(wrap(sessionMiddleware));
    io.use(wrap(passport.initialize()));
    io.use(wrap(passport.session()));

    // Authentication check
    io.use(async (socket, next) => {
        const req = socket.request;

        if (
            typeof req.isAuthenticated !== "function" ||
            !req.isAuthenticated()
        ) {
            return next(new Error("Unauthorized"));
        }
        const userProfileId = await userProfile.findOne({ profileOwner: req.user._id });

        socket.userId = userProfileId._id.toString();
        next();
    });

    io.on("connection", (socket) => {
        console.log("Authenticated user:", socket.userId);
        console.log("conected socket.io");

        socket.join(`user:${socket.userId}`);

        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.userId);
        });
    });

    return io;
}

function getIO() {
    if (!io) {
        throw new Error("Socket.IO has not been initialized");
    }

    return io;
}

module.exports = { initializeSocket, getIO };
