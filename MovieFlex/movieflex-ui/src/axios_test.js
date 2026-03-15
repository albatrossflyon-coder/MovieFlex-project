import axios from 'axios';

const instance = axios.create({
    baseURL: "https://api.themoviedb.org/3",
});

export const runTest = async (key) => {
    try {
        const response = await instance.get(`/movie/popular?api_key=${key}`);
        console.log("✅ TMDB Connectivity API: Status", response.status);
    } catch (error) {
        console.error("❌ TMDB API Connection Failed. Check your key.");
    }
};
