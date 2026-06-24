import React, { useEffect, useState } from "react";
import { fetchMovieDetails } from "../services/apiServices";
import { X, Star, Clock, Calendar, Users } from "lucide-react";

const MovieModal = ({ imdbID, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getDetails = async () => {
      try {
        const data = await fetchMovieDetails(imdbID);
        setDetails(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getDetails();
    
    // Prevent scrolling behind modal
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "auto"; };
  }, [imdbID]);

  if (!imdbID) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:p-12 animate-fade-in"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

      {/* Modal Content */}
      <div 
        className="relative bg-[#1E1E1E] w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row max-h-[90vh]"
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 z-20 bg-black/40 hover:bg-black/60 p-2 rounded-full transition-all text-white"
        >
          <X size={24} />
        </button>

        {loading ? (
          <div className="flex-1 flex items-center justify-center h-96 text-primary text-xl">
            Loading Cinematic Magic...
          </div>
        ) : details ? (
          <>
            {/* Poster Section */}
            <div className="w-full lg:w-2/5 h-[400px] lg:h-auto shrink-0">
              <img 
                src={details.Poster !== "N/A" ? details.Poster : "https://via.placeholder.com/600x900?text=No+Poster"} 
                alt={details.Title} 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content Section */}
            <div className="flex-1 p-8 lg:p-12 overflow-y-auto">
              <div className="space-y-6">
                <div>
                  <h2 className="text-white text-4xl lg:text-5xl font-black mb-4 tracking-tight leading-tight">
                    {details.Title}
                  </h2>
                  <div className="flex flex-wrap gap-4 items-center">
                    <span className="flex items-center gap-1 text-primary bg-primary/10 px-3 py-1 rounded-full font-bold">
                      <Star size={16} fill="currentColor" /> {details.imdbRating}
                    </span>
                    <span className="flex items-center gap-1 text-white/40">
                      <Clock size={16} /> {details.Runtime}
                    </span>
                    <span className="flex items-center gap-1 text-white/40">
                      <Calendar size={16} /> {details.Year}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {details.Genre.split(',').map(g => (
                    <span key={g} className="bg-white/5 border border-white/10 px-4 py-2 rounded-lg text-sm text-white/60">
                      {g.trim()}
                    </span>
                  ))}
                </div>

                <div className="space-y-3">
                  <h4 className="text-primary font-bold uppercase tracking-widest text-xs">The Plot</h4>
                  <p className="text-white/80 text-lg leading-relaxed">{details.Plot}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/5">
                  <div className="space-y-2">
                    <h4 className="text-white/40 font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                      <Users size={14} /> Full Cast
                    </h4>
                    <p className="text-white font-medium">{details.Actors}</p>
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-white/40 font-bold uppercase tracking-widest text-xs">Director</h4>
                    <p className="text-white font-medium">{details.Director}</p>
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 p-12 text-center text-white/40">Failed to load movie details.</div>
        )}
      </div>
    </div>
  );
};

export default MovieModal;
