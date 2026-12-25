import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import PlayerCard from "../components/PlayerCard";
import Dice from "../components/Dice";
import ScoreBoard from "../components/ScoreBoard";

import { getGame, rollDice } from "../services/api";

function Game() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [game, setGame] = useState(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    useEffect(() => {

        const loadGame = async () => {

            try {

                const data = await getGame(id);

                setGame(data);

                if (data.status === "completed") {
                    navigate(`/winner/${id}`);
                }

            } catch (error) {

                setError(
                    error.response?.data?.message ||
                    "Game not found"
                );

            }
        };

        loadGame();

    }, [id, navigate]);

    const handleRoll = async () => {

        setLoading(true);
        setError("");

        try {

            const updatedGame = await rollDice(id);

            setGame(updatedGame);

            if (updatedGame.status === "completed") {

                navigate(`/winner/${id}`);

            }

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Dice roll failed"
            );

        } finally {

            setLoading(false);

        }
    };

    if (!game) {
        return <h2>{error || "Loading Game..."}</h2>;
    }

    const currentPlayer = game.players[game.currentTurn];

    return (
        <div className="game-page">

            <h1>Ludo Game</h1>

            <h2>
                Current Turn: {currentPlayer.name}
            </h2>

            <div className="players-container">

                {game.players.map((player, index) => (

                    <PlayerCard
                        key={player._id}
                        player={player}
                        active={index === game.currentTurn}
                    />

                ))}

            </div>

            <Dice
                value={game.diceValue}
                onRoll={handleRoll}
                loading={loading}
                disabled={game.status !== "playing"}
            />

            {error && <p className="error">{error}</p>}

            <ScoreBoard players={game.players} />

            <p className="game-rule">
                First player to roll 6 three times wins!
            </p>

        </div>
    );
}

export default Game;