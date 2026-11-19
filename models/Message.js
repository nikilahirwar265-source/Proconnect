
const mongoose = require("mongoose");
const { Schema } = mongoose;
const userProfiles = require("./userProfile");

const messageSchema = new Schema(
    {
        sender: {
            type: Schema.Types.ObjectId,
            ref: "userProfiles",
            required: true,
        },

        receiver: {
            type: Schema.Types.ObjectId,
            ref: "userProfiles",
            required: true,
        },

        text: {
            type: String,
            trim: true,
            maxlength: 5000,
            default: "",
        },

        media: [
            {
                type: {
                    type: String,
                    enum: ["image", "video", "file"],
                },
                url: {
                    type: String,
                },
                public_id: {
                    type: String,
                },
            },
        ],

        isRead: {
            type: Boolean,
            default: false,
        },

        readAt: {
            type: Date,
            default: null,
        },
    },
    { timestamps: true }
);

// Conversation fetch karne ke liye index
messageSchema.index({ sender: 1, receiver: 1, createdAt: -1 });

module.exports = mongoose.model("Message", messageSchema);
