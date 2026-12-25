function SurpriseBox({ surprise, onReveal, loading }) {

    return (
        <div className="surprise-box">

            <h2>Surprise Box</h2>

            {!surprise.revealed ? (

                <>
                    <div className="gift">
                        🎁
                    </div>

                    <p>Click to reveal your surprise!</p>

                    <button
                        onClick={onReveal}
                        disabled={loading}
                    >
                        {loading ? "Opening..." : "Open Box"}
                    </button>
                </>

            ) : (

                <div className="surprise-result">

                    <h3>Surprise Revealed!</h3>

                    <h2>{surprise.playerName}</h2>

                    <p>Fun Task:</p>

                    <strong>{surprise.task}</strong>

                </div>

            )}

        </div>
    );
}

export default SurpriseBox;