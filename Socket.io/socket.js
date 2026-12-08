

const { Server } = require("socket.io");
const userProfile = require("../models/userProfile");
const { findById } = require("../models/post");

let io;

function initializeSocket(server, sessionMiddleware, passport) {

    const allowedOrigins = [
        "http://localhost:5173",
        process.env.FRONTEND_URL
    ].filter(Boolean);

    io = new Server(server, {
        cors: {
            origin: allowedOrigins,
            credentials: true
        }
    });

    const wrap = (middleware) => (socket, next) => {
        middleware(socket.request, {}, next);
    };

    io.use(wrap(sessionMiddleware));
    io.use(wrap(passport.initialize()));
    io.use(wrap(passport.session()));

    io.use(async (socket, next) => {
        try {
            const req = socket.request;

            if (
                typeof req.isAuthenticated !== "function" ||
                !req.isAuthenticated()
            ) {
                return next(new Error("Unauthorized"));
            }

            const profile = await userProfile.findOne({
                profileOwner: req.user._id
            });

            if (!profile) {
                return next(new Error("User profile not found"));
            }

            socket.userId = profile._id.toString();
            next();

        } catch (error) {
            console.error("Socket authentication error:", error);
            next(new Error("Socket authentication failed"));
        }
    });

    io.on("connection", (socket) => {
        console.log("Authenticated user:", socket.userId);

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

