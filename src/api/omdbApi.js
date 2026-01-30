import axios from "axios";

const API_KEY = "You Api Key";
const BASE_URL = "https://www.omdbapi.com/";

export const searchMovie = (title) => {
    return axios.get(BASE_URL, {
        params: {
            apikey: API_KEY,
            t: title
        }
    });
};
