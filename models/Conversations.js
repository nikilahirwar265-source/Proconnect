const mongoose = require("mongoose");
const { Schema } = mongoose;
const userProfiles = require("./userProfile");
const Message = require("./Message");

const conversationSchema = new Schema(
    {
        participants: [
            {
                type: Schema.Types.ObjectId,
                ref: "userProfiles",
                required: true,
            },
        ],

        lastMessage: {
            type: Schema.Types.ObjectId,
            ref: "Message",
            default: null,
        },

        lastMessageAt: {
            type: Date,
            default: Date.now,
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model(
    "Conversation",
    conversationSchema
);