const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true
    },

    serverId: {
        type: String,
        required: true
    },

    isAdmin: {
        type: Boolean,
        default: false
    },

    messageCount: {
        type: Number,
        default: 0
    }
});

userSchema.index(
    { userId: 1, serverId: 1 },
    { unique: true }
);

module.exports =
    mongoose.models.User ||
    mongoose.model(
        'User',
        userSchema
    );