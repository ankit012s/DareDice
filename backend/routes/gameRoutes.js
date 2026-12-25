const express = require("express");

const router = express.Router();

const {
    createGame,
    getGame,
    rollDice,
    revealSurprise
} = require("../controllers/gameController");

router.post("/", createGame);

router.get("/:id", getGame);

router.post("/:id/roll", rollDice);

router.post("/:id/reveal", revealSurprise);

module.exports = router;