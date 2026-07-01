const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    profileImage: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    phone: {
        type: Number,
        required: true,
        unique: true
    }
}, {
    timestamps: true
}
)
const profileModal = mongoose.model("profile", profileSchema)
module.exports = {
    profileModal
}