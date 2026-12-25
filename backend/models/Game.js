const mongoose = require("mongoose");

const playerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    color: {
        type: String,
        required: true
    },

    sixCount: {
        type: Number,
        default: 0
    }
});

const gameSchema = new mongoose.Schema({

    players: {
        type: [playerSchema],
        required: true
    },

    currentTurn: {
        type: Number,
        default: 0
    },

    diceValue: {
        type: Number,
        default: null
    },

    status: {
        type: String,
        enum: ["playing", "completed"],
        default: "playing"
    },

    winnerIndex: {
        type: Number,
        default: null
    },

    surprise: {
        revealed: {
            type: Boolean,
            default: false
        },

        playerName: {
            type: String,
            default: null
        },

        task: {
            type: String,
            default: null
        }
    }

}, {
    timestamps: true
});

module.exports = mongoose.model("Game", gameSchema);