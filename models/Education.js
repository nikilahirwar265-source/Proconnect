const mongoose = require('mongoose');
const { Schema } = mongoose;

const educationSchema = Schema({
    School: {
        type: String,
        required: true,
        trim: true
    },
    Degree: {
        type: String,
        required: true,
        trim: true
    },
    Field: {
        type: String,
        required: true,
        trim: true
    },
    startMonth: {
        type: String,
        required: true,
        trim: true
    },
    startYear: {
        type: String,
        required: true,

    },
    endMonth: {
        type: String,
        required: true,
        trim: true
    },
    endYear: {
        type: String,
        required: true,
    },
    Grade: {
        type: String,
        required: true
    },
    Activity: {
        type: String,
        require: true,
        trim: true
    }

});

const education = mongoose.model('education', educationSchema);

module.exports = education;