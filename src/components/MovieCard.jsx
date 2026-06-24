import React from "react";

const MovieCard = ({ movie, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="relative aspect-[2/3] rounded-xl overflow-hidden cursor-pointer transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_30px_rgba(114,219,115,0.3)] group"
    >
      <img 
        src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450?text=No+Poster"} 
        alt={movie.Title} 
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4 flex flex-col justify-end">
        <h4 className="text-white font-bold truncate">{movie.Title}</h4>
        <p className="text-primary text-sm font-medium">{movie.Year}</p>
      </div>
    </div>
  );
};

export default MovieCard;
