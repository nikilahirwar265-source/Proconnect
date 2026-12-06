const mongoose = require('mongoose');
const { Schema } = mongoose;

const Skills = Schema({
    skill: {
        type: String,
        required: true
    }
});

const skill = mongoose.model('skill', Skills);

module.exports = skill;