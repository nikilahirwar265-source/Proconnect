const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require('./cloudinary');

const storage = new CloudinaryStorage({
    cloudinary: cloudinary,

    params: async (req, file) => {

        const isVideo = file.mimetype.startsWith("video/");

        return {
            folder: "posts",

            resource_type: isVideo ? "video" : "image",

            allowed_formats: [
                "jpg",
                "jpeg",
                "png",
                "webp",
                "mp4",
                "mov",
                "webm"
            ]
        };
    }
});

const upload = multer({
    storage: storage,

    limits: {
        files: 6
    }

});

module.exports = upload;