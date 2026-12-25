import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createGame } from "../services/api";

function CreateGame() {

    const navigate = useNavigate();

    const [count, setCount] = useState(2);

    const [names, setNames] = useState(["", ""]);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const handleCountChange = (e) => {

        const newCount = Number(e.target.value);

        setCount(newCount);

        setNames(
            Array.from(
                { length: newCount },
                (_, index) => names[index] || ""
            )
        );
    };

    const handleNameChange = (index, value) => {

        const updatedNames = [...names];

        updatedNames[index] = value;

        setNames(updatedNames);
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);
        setError("");

        try {

            const game = await createGame(names);

            navigate(`/game/${game._id}`);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to create game"
            );

        } finally {

            setLoading(false);

        }
    };

    return (
        <div className="create-page">

            <h1>Create New Game</h1>

            <form onSubmit={handleSubmit}>

                <label>Select Players</label>

                <select
                    value={count}
                    onChange={handleCountChange}
                >
                    <option value="2">2 Players</option>
                    <option value="3">3 Players</option>
                    <option value="4">4 Players</option>
                </select>

                {names.map((name, index) => (

                    <div key={index} className="input-group">

                        <label>
                            Player {index + 1} Name
                        </label>

                        <input
                            type="text"
                            placeholder={`Enter Player ${index + 1} Name`}
                            value={name}
                            onChange={(e) =>
                                handleNameChange(index, e.target.value)
                            }
                            required
                            maxLength={25}
                        />

                    </div>

                ))}

                {error && <p className="error">{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? "Creating..." : "Create Game"}
                </button>

            </form>

        </div>
    );
}

export default CreateGame;