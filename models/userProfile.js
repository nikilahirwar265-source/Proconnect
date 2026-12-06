const mongoose = require('mongoose');
const { Schema } = mongoose;
const skill = require('./Skills');
const post = require('./post.js');
const education = require('./Education.js');
const User = require('./User.js');

const userProfileSchema = new Schema({
    bg_image: {
        url: {
            type: String,
            default: "https://placehold.co/1200x300/E8EEF3/E8EEF3",
            set: (v) =>
                v === ""
                    ? "https://placehold.co/1200x300/E8EEF3/E8EEF3"
                    : v,
        },
        public_id: {
            type: String
        }
    },
    profile_image: {
        url: {
            type: String,
            default: "https://tse4.mm.bing.net/th/id/OIP.dDKYQqVBsG1tIt2uJzEJHwHaHa?r=0&pid=Api&h=220&P=0",
            set: (v) =>
                v === ""
                    ? "https://tse4.mm.bing.net/th/id/OIP.dDKYQqVBsG1tIt2uJzEJHwHaHa?r=0&pid=Api&h=220&P=0"
                    : v,
        },
        public_id: {
            type: String
        }
    },
    About: {
        type: String,
        required: true,
    },
    headline: {
        type: String,

    },
    posts: [{
        type: Schema.Types.ObjectId,
        ref: 'post'
    }],
    educations: [{
        type: Schema.Types.ObjectId,
        ref: 'education'
    }],
    Skills: [{
        type: Schema.Types.ObjectId,
        ref: "skill"
    }],
    following: [{
        type: Schema.Types.ObjectId,
        ref: 'userProfiles'
    }],
    followers: [{
        type: Schema.Types.ObjectId,
        ref: 'userProfiles'
    }],
    profileOwner: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    }

});


const userProfiles = mongoose.model("userProfiles", userProfileSchema);

module.exports = userProfiles;