
const mongoose = require("mongoose");
const { Schema } = mongoose;
const userProfiles = require("./userProfile");

const notificationSchema = Schema(
    {
        recipient: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "userProfiles",
            required: true
        },

        sender: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "userProfiles",
            required: true
        },
        senderName: {
            type: String,
            required: true
        },
        type: {
            type: String,
            enum: ["follow", "followBack"],
            required: true
        },

        message: {
            type: String,
            required: true
        },

        isRead: {
            type: Boolean,
            default: false
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Notification", notificationSchema);
