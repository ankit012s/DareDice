import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import CreateGame from "./pages/CreateGame";
import Game from "./pages/Game";
import Winner from "./pages/Winner";

function App() {

    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/create" element={<CreateGame />} />

                <Route path="/game/:id" element={<Game />} />

                <Route path="/winner/:id" element={<Winner />} />

            </Routes>

        </BrowserRouter>
    );
}

export default App;