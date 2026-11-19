
const userProfile = require("../../models/userProfile");
const Post = require("../../models/post");
const upload = require("../../config/multer");


// create-post api
module.exports.createPost = upload.fields([
    {
        name: "images",
        maxCount: 5
    },
    {
        name: "video",
        maxCount: 1
    }
]),

    async (req, res) => {
        try {

            console.log("Caption:", req.body.caption);
            console.log("Files:", req.files);
            console.log("userProfileId", req.body.userProfileId);
            const userProfileId = req.body.userProfileId;
            const media = [];
            //Images

            if (req.files.images) {

                req.files.images.forEach((file) => {
                    media.push({
                        type: "image",
                        url: file.path,
                        public_id: file.filename
                    });

                });
            }
            // Video
            if (req.files.video) {

                req.files.video.forEach((file) => {
                    media.push({
                        type: "video",
                        url: file.path,
                        public_id: file.filename
                    });

                });
            }
            // Save Post
            const newPost = new Post({
                caption: req.body.caption,
                media: media,
                userProfileId: userProfileId
            });
            const savedPost = await newPost.save();
            const userInfo = await userProfile.findById({ _id: userProfileId }).populate('posts');
            userInfo.posts.push(savedPost._id);
            await userInfo.save();
            res.status(201).json({
                success: true,
                message: "Post created successfully",
                post: savedPost

            });

        } catch (error) {
            console.log("Create post error:", error);
            res.status(500).json({
                success: false,
                message: "Failed to create post",
                error: error.message

            });

        }
    }

//show PostData api
module.exports.showPostData = async (req, res, next) => {
    try {
        const { userProfileId } = req.body;
        console.log(userProfileId);
        console.log("yes it is ");
        const userData = await userProfile.findById(userProfileId).populate(['posts']);


        res.status(201).json({
            success: true,
            Data: userData
        });


    } catch (err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Failed to create post",


        });
    }

}

