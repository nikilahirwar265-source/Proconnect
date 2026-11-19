const mongoose = require('mongoose');
const { Schema } = mongoose;
const userProfiles = require('./userProfile');

const postSchema = new mongoose.Schema({

    caption: {
        type: String,
        default: ""
    },

    userProfileId: {
        type: Schema.Types.ObjectId,
        ref: 'userProfiles'
    },

    media: [
        {
            type: {
                type: String,
                enum: ["image", "video"]
            },

            url: {
                type: String
            },

            public_id: {
                type: String
            }
        }
    ],
    likes: [{
        type: Schema.Types.ObjectId,
        ref: 'userProfiles'
    }],

    createdAt: {
        type: Date,
        default: Date.now
    }
});

const post = mongoose.model('post', postSchema);

module.exports = post;