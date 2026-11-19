const mongoose = require("mongoose");
const Message = require("../../models/Message");
const Conversation = require("../../models/Conversations");
const UserProfile = require("../../models/userProfile");

// message send api
module.exports.send = async (req, res) => {

    try {
        // 1. Logged-in user check
        if (!req.user?._id) {
            return res.status(401).json({
                success: false,
                message: "Please login first"
            });
        }

        const { receiverProfileId, text } = req.body;

        // 2. Validate receiver ID
        if (!mongoose.isValidObjectId(receiverProfileId)) {
            return res.status(400).json({
                success: false,
                message: "Invalid receiver ID"
            });
        }

        // 3. Find sender's profile
        const senderProfile = await UserProfile.findOne({
            profileOwner: req.user._id
        });

        if (!senderProfile) {
            return res.status(404).json({
                success: false,
                message: "Sender profile not found"
            });
        }

        // 4. Find receiver's profile
        const receiverProfile = await UserProfile.findById(
            receiverProfileId
        );

        if (!receiverProfile) {
            return res.status(404).json({
                success: false,
                message: "Receiver profile not found"
            });
        }

        // 5. Prevent sending message to yourself
        if (senderProfile._id.equals(receiverProfile._id)) {
            return res.status(400).json({
                success: false,
                message: "You cannot message yourself"
            });
        }

        // 6. Validate message text
        if (!text || !text.trim()) {
            return res.status(400).json({
                success: false,
                message: "Message cannot be empty"
            });
        }

        // 7. Find existing conversation
        let conversation = await Conversation.findOne({
            participants: {
                $all: [senderProfile._id, receiverProfile._id],
                $size: 2
            }
        });

        // 8. Create a new conversation if it doesn't exist
        if (!conversation) {
            conversation = new Conversation({
                participants: [
                    senderProfile._id,
                    receiverProfile._id
                ]
            });
        }

        // 9. Create a new message
        const newMessage = new Message({
            sender: senderProfile._id,
            receiver: receiverProfile._id,
            text: text.trim()
        });

        await newMessage.save();


        // 10. Update conversation's latest message
        conversation.lastMessage = newMessage._id;
        conversation.lastMessageAt = newMessage.createdAt;

        await conversation.save();


        // 11. Send response
        return res.status(201).json({
            success: true,
            message: "Message sent successfully",
            data: newMessage,
            conversationId: conversation._id
        });

    } catch (error) {
        console.error("Send Message Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

// userChats api
module.exports.userChats = async (req, res, next) => {
    try {
        const { userProfileId, currentProfileId } = req.body;
        const messages = await Message.find({
            $or: [
                { sender: currentProfileId, receiver: userProfileId },
                { sender: userProfileId, receiver: currentProfileId }
            ]
        }).sort({ createdAt: 1 });

        return res.status(200).json({
            success: true,
            userChats: messages
        })

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

// show all Conversations api
module.exports.showUserConversations = async (req, res, next) => {
    try {

        // 1. Logged-in user check
        if (!req.user?._id) {
            return res.status(401).json({
                success: false,
                message: "Please login first"
            });
        }

        // 2 Find loginUserProfile
        const loginUserProfile = await UserProfile.findOne({
            profileOwner: req.user._id
        });

        // 3 find all user Conversations
        const UserConversations = await Conversation.find({ participants: loginUserProfile._id })
            .populate({
                path: "participants",
                populate: ({
                    path: "profileOwner"
                })

            })
            .populate("lastMessage")
            .sort({ lastMessageAt: -1 });



        return res.status(200).json({
            success: true,
            UserConversations: UserConversations,
            loginUserProfileId: loginUserProfile._id
        });


    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "internal server error"

        });
    }
}