const Game = require("../models/Game");

const COLORS = ["Red", "Green", "Yellow", "Blue"];

const TASKS = [
    "Sing a song for 30 seconds",
    "Dance for one minute",
    "Tell a funny joke",
    "Do 10 push-ups",
    "Imitate another player",
    "Speak in English for 2 minutes",
    "Tell an embarrassing funny story"
];

// Create Game
const createGame = async (names) => {

    if (!Array.isArray(names) || names.length < 2 || names.length > 4) {
        throw new Error("Players must be between 2 and 4");
    }

    const cleanNames = names.map(name =>
        typeof name === "string" ? name.trim() : ""
    );

    if (cleanNames.some(name => !name || name.length > 25)) {
        throw new Error("Enter valid player names (maximum 25 characters)");
    }

    const players = cleanNames.map((name, index) => ({
        name,
        color: COLORS[index],
        sixCount: 0
    }));

    const game = await Game.create({
        players
    });

    return game;
};

// Get Game
const getGame = async (gameId) => {

    const game = await Game.findById(gameId);

    if (!game) {
        throw new Error("Game not found");
    }

    return game;
};

// Roll Dice
const rollDice = async (gameId) => {

    const game = await getGame(gameId);

    if (game.status === "completed") {
        throw new Error("Game is already completed");
    }

    const dice = Math.floor(Math.random() * 6) + 1;

    const currentPlayer = game.players[game.currentTurn];

    game.diceValue = dice;

    if (dice === 6) {

        currentPlayer.sixCount++;

        if (currentPlayer.sixCount === 3) {

            game.status = "completed";
            game.winnerIndex = game.currentTurn;

            await game.save();

            return game;
        }
    }

    // Move to next player
    game.currentTurn =
        (game.currentTurn + 1) % game.players.length;

    await game.save();

    return game;
};

// Reveal Surprise Box
const revealSurprise = async (gameId) => {

    const game = await getGame(gameId);

    if (game.status !== "completed") {
        throw new Error("Game is not completed yet");
    }

    if (game.surprise.revealed) {
        throw new Error("Surprise box already opened");
    }

    const otherPlayers = game.players.filter(
        (player, index) => index !== game.winnerIndex
    );

    const randomPlayer =
        otherPlayers[Math.floor(Math.random() * otherPlayers.length)];

    const randomTask =
        TASKS[Math.floor(Math.random() * TASKS.length)];

    game.surprise.revealed = true;
    game.surprise.playerName = randomPlayer.name;
    game.surprise.task = randomTask;

    await game.save();

    return game;
};

module.exports = {
    createGame,
    getGame,
    rollDice,
    revealSurprise
};