
const userProfile = require("../../models/userProfile");
const Educations = require("../../models/Education");
const Skill = require("../../models/Skills");

// show UserProfileData api
module.exports.showUserProfileData = async (req, res, next) => {
    const { userId } = req.body;

    try {

        const userData = await userProfile.findOneAndUpdate({ profileOwner: userId }, { profileOwner: userId }, { upsert: true });
        const Data = await userProfile.findById({ _id: userData?._id })
            .populate(['educations', 'posts'])
            .populate({ path: "followers", populate: ({ path: "profileOwner" }) })
            .populate({ path: "following", populate: ({ path: "profileOwner" }) });



        return res.status(200).json({
            success: true,
            Data: Data
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            Data: Data
        });
    }
}

// Headline api
module.exports.Headline = async (req, res, next) => {
    const { userProfileId, headline } = req.body;
    try {
        const userData = await userProfile.findByIdAndUpdate({ _id: userProfileId }, { headline: headline });
        const Data = await userProfile.findById({ _id: userProfileId });
        return res.json({
            success: true,
            Data: Data,
            message: "headline updated successfully"
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "headline not updeted"
        })
    }

}
// About edit api
module.exports.About = async (req, res, next) => {
    const { userProfileId, About } = req.body;
    try {

        const userData = await userProfile.findByIdAndUpdate({ _id: userProfileId }, { About: About });
        const Data = await userProfile.findById({ _id: userProfileId });
        return res.json({
            success: true,
            Data: Data,
            message: "headline updated successfully"
        });


    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "headline not updeted"
        })
    }
}

// add User api
module.exports.addUserEducation = async (req, res, next) => {

    try {
        const { Education, userProfileId } = req.body;
        const userEdu = new Educations({ ...Education });
        await userEdu.save();
        const userInfo = await userProfile.findById(userProfileId).populate(['educations', 'posts']);
        userInfo.educations.push(userEdu.id);
        await userInfo.save();
        const userData = await userProfile.findById(userProfileId).populate(['educations', 'posts']);
        return res.status(200).json({
            success: true,
            Data: userData
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "internal server Error"
        });
    }

}

// edit usereducation api
module.exports.editUserEducation = async (req, res, next) => {
    try {
        const { Education_id, Education } = req.body;
        const educationData = await Educations.findOneAndUpdate({ _id: Education_id }, { ...Education });
        console.log(educationData);
        return res.status(200).json({
            success: true,
            Data: educationData
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            Data: err
        });
    }
}

// show education data api
module.exports.showUserEducations = async (req, res, next) => {
    try {
        const { userProfileId } = req.body;
        const userData = await userProfile.findById(userProfileId).populate(['educations']);
        return res.status(200).json({
            success: true,
            Data: userData
        });

    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            Data: err
        });

    }
}

// delete education data api
module.exports.deleteUserEducation = async (req, res, next) => {
    try {
        const { EducationId, userProfileId } = req.body;
        const educationData = await Educations.findByIdAndDelete({ _id: EducationId });
        const userInfo = await userProfile.findByIdAndUpdate({ _id: userProfileId }, { $pull: { educations: { id: EducationId } } })
            .populate('educations');
        return res.status(200).json({
            success: true,
            message: "Data was deleted Successfully"
        });


    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            Data: err,
            message: "Data was not deleted"
        });
    }

}

// add user Skills api
module.exports.addSkills = async (req, res, next) => {
    try {
        const { userProfileId, skill } = req.body;

        const userSkill = new Skill({ skill: skill });
        await userSkill.save();

        const userInfo = await userProfile.findById({ _id: userProfileId }).populate(["Skills"]);
        userInfo.Skills.push(userSkill.id);
        await userInfo.save();
        const userData = await userProfile.findById({ _id: userProfileId }).populate(["Skills"]);

        return res.status(200).json({
            success: true,
            userSkills: userData.Skills
        });


    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "internal server Error"
        });
    }
}

// show user Skills api
module.exports.showUserSkills = async (req, res, next) => {
    try {
        const { userProfileId } = req.body;

        const userData = await userProfile.findById({ _id: userProfileId }).populate(["Skills"]);

        return res.status(200).json({
            success: true,
            userSkills: userData.Skills
        });


    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "internal server Error"
        });
    }
}

// user skills destroy api
module.exports.userSkillDestroy = async (req, res, next) => {
    try {
        const { userProfileId, Skill_Id } = req.body;
        const SkillAboutData = await Skill.findByIdAndDelete({ _id: Skill_Id });

        const userInfo = await userProfile.findByIdAndUpdate({ _id: userProfileId }, { $pull: { Skills: { id: Skill_Id } } })
            .populate('Skills');


        return res.status(200).json({
            success: true,
            message: "Data was deleted Successfully"
        });


    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "internal server Error"
        });
    }
}