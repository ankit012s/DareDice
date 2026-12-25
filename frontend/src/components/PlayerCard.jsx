function PlayerCard({ player, active }) {
    return (
        <div
            className={`player-card ${player.color.toLowerCase()}`}
        >
            <h3>{player.name}</h3>

            <p>Color: {player.color}</p>

            <h2>Six Count: {player.sixCount}/3</h2>

            {active && (
                <span className="turn-label">
                    Current Turn
                </span>
            )}
        </div>
    );
}

export default PlayerCard;