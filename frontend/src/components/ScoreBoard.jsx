function ScoreBoard({ players }) {
    return (
        <div className="scoreboard">

            <h2>Score Board</h2>

            {players.map((player, index) => (
                <div key={index} className="score-row">

                    <span>
                        {player.name}
                    </span>

                    <span>
                        {player.sixCount} / 3
                    </span>

                </div>
            ))}

        </div>
    );
}

export default ScoreBoard;