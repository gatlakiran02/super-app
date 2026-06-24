import axios from "axios";

// API KEY PLACEHOLDERS - Replace with actual keys
const WEATHER_API_KEY = "64639918237ba5391629ed3715c689ea"; // Sample/Placeholder
const NEWS_API_KEY = "YOUR_NEWS_API_KEY";
const MOVIE_API_KEY = "8095b3d6"; // Sample/Placeholder (OMDB)

const weatherClient = axios.create({
  baseURL: "https://api.openweathermap.org/data/2.5",
});

const newsClient = axios.create({
  baseURL: "https://newsapi.org/v2",
});

const movieClient = axios.create({
  baseURL: "https://www.omdbapi.com/",
});

export const fetchCurrentWeather = async (city = "Mumbai") => {
  try {
    const response = await weatherClient.get(`/weather?q=${encodeURIComponent(city)}&units=metric&appid=${WEATHER_API_KEY}`);
    return response.data;
  } catch (error) {
    console.error("Weather service failure:", error);
    throw error;
  }
};

export const fetchTopHeadlines = async (category = "general") => {
  try {
    // Note: NewsAPI often requires a PAID plan for production domains, 
    // but works on localhost with a free key.
    const response = await newsClient.get(`/top-headlines?country=in&category=${category}&apiKey=${NEWS_API_KEY}`);
    return response.data.articles || [];
  } catch (error) {
    console.error("News service failure:", error);
    // Return empty array to avoid breaking the UI
    return [];
  }
};

export const searchMovies = async (query) => {
  try {
    const response = await movieClient.get(`/?s=${encodeURIComponent(query)}&type=movie&apikey=${MOVIE_API_KEY}`);
    return response.data.Search || [];
  } catch (error) {
    console.error("Movie query service failure:", error);
    return [];
  }
};

export const fetchMovieDetails = async (imdbID) => {
  try {
    const response = await movieClient.get(`/?i=${imdbID}&plot=full&apikey=${MOVIE_API_KEY}`);
    return response.data;
  } catch (error) {
    console.error("Movie detail payload query error:", error);
    throw error;
  }
};
