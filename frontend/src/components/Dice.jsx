function Dice({ value, onRoll, loading, disabled }) {
    return (
        <div className="dice-container">

            <div className="dice">
                {value || "?"}
            </div>

            <button
                onClick={onRoll}
                disabled={loading || disabled}
                className="roll-btn"
            >
                {loading ? "Rolling..." : "Roll Dice"}
            </button>

        </div>
    );
}

export default Dice;