import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="home-page">

            <h1>Welcome to Ludo Game</h1>

            <p>
                Play with your friends and enjoy the game!
            </p>

            <div className="home-emoji">
                🎲
            </div>

            <Link to="/create">
                <button className="start-btn">
                    Start New Game
                </button>
            </Link>

        </div>
    );
}

export default Home;