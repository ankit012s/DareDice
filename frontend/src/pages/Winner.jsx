import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";

import SurpriseBox from "../components/SurpriseBox";

import {
    getGame,
    revealSurprise
} from "../services/api";

function Winner() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [game, setGame] = useState(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    useEffect(() => {

        const loadGame = async () => {

            try {

                const data = await getGame(id);

                if (data.status !== "completed") {
                    navigate(`/game/${id}`);
                    return;
                }

                setGame(data);

            } catch (error) {

                setError(
                    error.response?.data?.message ||
                    "Game not found"
                );

            }
        };

        loadGame();

    }, [id, navigate]);

    const handleReveal = async () => {

        setLoading(true);
        setError("");

        try {

            const updatedGame = await revealSurprise(id);

            setGame(updatedGame);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to open surprise"
            );

        } finally {

            setLoading(false);

        }
    };

    if (!game) {
        return <h2>{error || "Loading..."}</h2>;
    }

    const winner = game.players[game.winnerIndex];

    return (
        <div className="winner-page">

            <h1>🎉 Congratulations! 🎉</h1>

            <h2>{winner.name} is the Winner!</h2>

            <h3>
                {winner.color} Player
            </h3>

            <SurpriseBox
                surprise={game.surprise}
                onReveal={handleReveal}
                loading={loading}
            />

            {error && <p className="error">{error}</p>}

            <Link to="/">
                <button>Back to Home</button>
            </Link>

        </div>
    );
}

export default Winner;