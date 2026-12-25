const gameService = require("../services/gameService");

// Create Game
const createGame = async (req, res, next) => {
    try {

        const game = await gameService.createGame(
            req.body.players
        );

        res.status(201).json({
            success: true,
            data: game
        });

    } catch (error) {
        next(error);
    }
};

// Get Game
const getGame = async (req, res, next) => {
    try {

        const game = await gameService.getGame(
            req.params.id
        );

        res.json({
            success: true,
            data: game
        });

    } catch (error) {
        next(error);
    }
};

// Roll Dice
const rollDice = async (req, res, next) => {
    try {

        const game = await gameService.rollDice(
            req.params.id
        );

        res.json({
            success: true,
            data: game
        });

    } catch (error) {
        next(error);
    }
};

// Reveal Surprise
const revealSurprise = async (req, res, next) => {
    try {

        const game = await gameService.revealSurprise(
            req.params.id
        );

        res.json({
            success: true,
            data: game
        });

    } catch (error) {
        next(error);
    }
};

module.exports = {
    createGame,
    getGame,
    rollDice,
    revealSurprise
};