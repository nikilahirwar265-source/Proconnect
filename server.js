
const express = require('express');
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const { initializeSocket, getIO } = require("./Socket.io/socket.js");
const firebaseAdmin = require("./utils/firebaseAdmin.js");


// Express app ke liye HTTP server banata hai.
const server = http.createServer(app);
const PORT = process.env.PORT || 8080;

const mongoose = require('mongoose');

const cors = require('cors');
// Adds headers: Access-Control-Allow-Origin: *
const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    credentials: true
}));

app.use(express.json());



// main().then((data) => {
//     console.log("connected Successfully");
// }).catch((err) => {
//     console.log("connections failed");
// });

// async function main() {
//     await mongoose.connect('mongodb://127.0.0.1:27017/Linkedin');

// }

// serve data from .env file
require('dotenv').config();



const MONGO_URL_ATLAS = process.env.ATLASDB_URL;

main()
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((err) => {
        console.log(err);
    });

async function main() {
    await mongoose.connect(MONGO_URL_ATLAS);
}


const { v4: uuidv4 } = require("uuid");
const methodOverride = require('method-override');



// fetch the Models
const user = require('./models/User.js');

// const path = require('path');

// app.use(express.static('public'));
// const ejs = require('ejs');

// const engine = require('ejs-mate');

// // use ejs-locals for all ejs templates:
// app.engine('ejs', engine);
// app.set('view engine', 'ejs'); // so you can render('index')

// app.set('views', [
//     path.join(__dirname, "views/Users"),
//     path.join(__dirname, "views/Authentication")
// ]);

// read the url encoded data
app.use(express.urlencoded({ extended: true }));

// override with POST having ?_method=DELETE
app.use(methodOverride('_method'));

// express-session 
const session = require('express-session');
const { MongoStore } = require('connect-mongo');
const passport = require('passport');
const LocalStrategy = require('passport-local');
const passportLocalMongoose = require('passport-local-mongoose');

const { createWebCryptoAdapter } = require('connect-mongo');

const store = MongoStore.create({
    mongoUrl: process.env.ATLASDB_URL,
    cryptoAdapter: createWebCryptoAdapter({
        secret: process.env.SESSION_SECRET,
    }),

    touchAfter: 24 * 3600 // time period in seconds
});

const sessionMiddleware = session({
    secret: process.env.SESSION_SECRET,
    store: store,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 10 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
    }
});


app.set("trust proxy", 1);
app.use(sessionMiddleware);
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(user.authenticate()));
passport.serializeUser(user.serializeUser());
passport.deserializeUser(user.deserializeUser());
app.use((req, res, next) => {
    res.locals.isLoggedIn = req.isAuthenticated();
    res.locals.CurrentUser = req.user;
    next();
});


initializeSocket(server, sessionMiddleware, passport);

// check 
app.get("/api/message", async (req, res) => {
    console.log("connected successfully in frontend");
    // Notification recipient ki ID
    const recipientId = "RECIPIENT_USER_ID";

    getIO().to(`user:${recipientId}`).emit("newNotification", {
        message: "Someone started following you!"
    });
    res.json({
        message: "this data was send from the backend"
    })

});

//  routes 
const signup = require('./routes/Authentications/Signup.js');
const userProfile = require('./routes/userProfile/userProfile.js');
const userPost = require('./routes/userProfile/userPost.js');
const profileImage = require('./routes/userProfile/profileImage.js');
const Networks = require('./routes/Networks/Networks.js');
const visitUserProfile = require('./routes/Networks/visitUserProfile.js');
const Notifications = require('./routes/Notifications/Notifications.js');
const userInvitations = require('./routes/Networks/UserInvitations.js');
const HomePage = require('./routes/HomePage/homePage');
const messageRouter = require("./routes/Messages/Messages.js");
const SearchBar = require("./routes/SearchBar/SearchBar.js");

app.use('/auth', signup);
app.use("/userProfile", userProfile);
app.use("/userPost", userPost);
app.use("/profileImage", profileImage);
app.use("/Networks", Networks);
app.use("/visitUserProfile", visitUserProfile);
app.use("/notifications", Notifications);
app.use("/Networks/userInvitations", userInvitations);
app.use("/HomePage", HomePage);
app.use("/messages", messageRouter);
app.use("/Search", SearchBar);



app.use((err, req, res, next) => {

    console.log(err, "error occred in this code");
});


server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});

