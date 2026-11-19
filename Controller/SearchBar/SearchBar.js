const UserProfile = require('../../models/userProfile');
const User = require("../../models/User");


// users Search api
module.exports.usersSearch = async (req, res, next) => {
    try {
        const { SearchText } = req.body;

        const userData = await UserProfile.aggregate([
            {
                $lookup: {
                    from: "users",
                    localField: "profileOwner",
                    foreignField: "_id",
                    as: "profileOwner"
                }
            },
            {
                $unwind: "$profileOwner"
            },
            {
                $match: {
                    "profileOwner.username": {
                        $regex: "^" + SearchText,
                        $options: "i"
                    }
                }
            }
        ]);

        return res.status(200).json({
            success: true,
            userData: userData
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "internal server Error "
        });
    }
}