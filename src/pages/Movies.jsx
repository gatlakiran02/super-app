import React, { useEffect, useState } from "react";
import { useStore } from "../store/useStore";
import { searchMovies } from "../services/apiServices";
import MovieCard from "../components/MovieCard";
import MovieModal from "../components/MovieModal";
import { User } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Movies = () => {
  const { categories } = useStore();
  const [movieData, setMovieData] = useState({});
  const [selectedMovie, setSelectedMovie] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAll = async () => {
      const results = {};
      for (const cat of categories) {
        const movies = await searchMovies(cat);
        results[cat] = movies.slice(0, 6);
      }
      setMovieData(results);
    };
    fetchAll();
  }, [categories]);

  return (
    <div className="min-h-screen bg-black p-8 lg:p-12">
      <div className="flex justify-between items-center mb-12 animate-fade-in">
        <div>
          <h1 className="text-[#72DB73] text-4xl font-['Single_Day'] mb-2">Super app</h1>
          <h2 className="text-white text-3xl font-bold">Entertainment according to your choice</h2>
        </div>
        <button 
          onClick={() => navigate("/dashboard")}
          className="bg-white/5 hover:bg-white/10 p-4 rounded-full transition-all border border-white/10"
        >
          <User className="text-primary w-8 h-8" />
        </button>
      </div>

      <div className="space-y-12 animate-fade-in">
        {categories.map((cat) => (
          <div key={cat} className="space-y-6">
            <h3 className="text-white/60 text-2xl font-medium capitalize tracking-wide">{cat}</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {movieData[cat]?.map((movie) => (
                <MovieCard 
                  key={movie.imdbID} 
                  movie={movie} 
                  onClick={() => setSelectedMovie(movie.imdbID)} 
                />
              ))}
              {!movieData[cat] && <div className="text-white/20">Loading {cat} movies...</div>}
            </div>
          </div>
        ))}
      </div>

      {selectedMovie && (
        <MovieModal 
          imdbID={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
        />
      )}
    </div>
  );
};

export default Movies;
