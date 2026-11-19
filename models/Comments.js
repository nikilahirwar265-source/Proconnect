
const mongoose = require("mongoose");
const { Schema } = mongoose;
const userProfiles = require("./userProfile");
const post = require('./post.js');

const commentSchema = new Schema(
    {
        post: {
            type: Schema.Types.ObjectId,
            ref: "post",
            required: true
        },

        userProfile: {
            type: Schema.Types.ObjectId,
            ref: "userProfiles",
            required: true
        },

        text: {
            type: String,
            required: true,
            trim: true
        },

        likes: [
            {
                type: Schema.Types.ObjectId,
                ref: "userProfiles"
            }
        ],

        parentComment: {
            type: Schema.Types.ObjectId,
            ref: "Comment",
            default: null
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model("Comment", commentSchema);
