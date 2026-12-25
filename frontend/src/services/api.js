import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api"
});

// Create Game
export const createGame = async (players) => {
    const response = await API.post("/games", {
        players
    });

    return response.data.data;
};

// Get Game
export const getGame = async (id) => {
    const response = await API.get(`/games/${id}`);

    return response.data.data;
};

// Roll Dice
export const rollDice = async (id) => {
    const response = await API.post(`/games/${id}/roll`);

    return response.data.data;
};

// Reveal Surprise
export const revealSurprise = async (id) => {
    const response = await API.post(`/games/${id}/reveal`);

    return response.data.data;
};