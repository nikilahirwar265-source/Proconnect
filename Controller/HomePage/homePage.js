const Post = require('../../models/post');
const UserProfile = require('../../models/userProfile');
const Comment = require('../../models/Comments');


// Show homePage 
module.exports.homePage = async (req, res, next) => {
    try {
        // Logged-in user ki User ID
        const loggedInUserId = req.user?._id;

        if (!loggedInUserId) {
            return res.status(401).json({
                success: false,
                message: "Please login first"
            });
        }
        // Logged-in user ki profile find karein
        const currentProfile = await UserProfile.findOne({ profileOwner: loggedInUserId }).populate(["following"]);

        const posts = await Post.find()
            .populate({
                path: "userProfileId",
                populate: {
                    path: "profileOwner",
                    model: "User"
                }
            })
            .sort({ _id: -1 });

        res.status(200).json({
            success: true,
            posts: posts,
            currentProfile: currentProfile
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"

        });

    }
}

// like-Post api
module.exports.likePost = async (req, res, next) => {
    try {
        const { currentProfileId, PostId } = req.body;
        await Post.findByIdAndUpdate({ _id: PostId }, { $addToSet: { likes: currentProfileId } });
        const Data = await Post.findById({ _id: PostId });

        res.status(200).json({
            success: true,
            userPostData: Data

        });


    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"

        });

    }
}

// unLikePost api
module.exports.unLikePost = async (req, res, next) => {
    try {
        const { currentProfileId, PostId } = req.body;

        await Post.findByIdAndUpdate({ _id: PostId }, { $pull: { likes: currentProfileId } });

        const Data = await Post.findById({ _id: PostId });


        res.status(200).json({
            success: true,
            userPostData: Data

        });


    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"

        });

    }
}

// addComments api
module.exports.addComment = async (req, res, next) => {
    try {
        const { PostId, currentProfileId, commentText } = req.body;
        const comment = await Comment.create({
            post: PostId,
            userProfile: currentProfileId,
            text: commentText
        });
        await comment.save();



        res.status(200).json({
            success: true
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"

        });
    }
}

// show User-Comments api
module.exports.showUserComments = async (req, res, next) => {
    try {

        const { PostId } = req.body;
        const comments = await Comment.find({ post: PostId })
            .populate({
                path: "userProfile",
                populate: {
                    path: "profileOwner"
                }
            })
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            comments: comments
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"

        });
    }

}
