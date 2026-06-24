import React, { useEffect, useState } from "react";
import { fetchTopHeadlines } from "../services/apiServices";

const NewsWidget = () => {
  const [articles, setArticles] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await fetchTopHeadlines();
        setArticles(data.filter(a => a.urlToImage && a.description));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  useEffect(() => {
    if (articles.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % articles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [articles]);

  if (loading) return <div className="bg-surface rounded-3xl h-full flex items-center justify-center">Loading News...</div>;
  if (!articles.length) return <div className="bg-surface rounded-3xl h-full flex items-center justify-center p-8 text-center text-white/40">News unavailable. Please ensure your API key is valid for localhost.</div>;

  const current = articles[currentIndex];

  return (
    <div className="bg-surface rounded-3xl h-full flex flex-col overflow-hidden shadow-2xl relative group">
      {/* Image Section */}
      <div className="h-2/3 relative overflow-hidden">
        <img 
          src={current.urlToImage} 
          alt="News" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 flex flex-col justify-end">
          <h2 className="text-white text-2xl font-bold line-clamp-3 leading-tight tracking-tight">
            {current.title}
          </h2>
          <p className="text-white/60 text-sm mt-2">{new Date(current.publishedAt).toLocaleString()}</p>
        </div>
      </div>

      {/* Description Section */}
      <div className="h-1/3 bg-white p-6 overflow-y-auto">
        <p className="text-black/80 text-lg leading-relaxed line-clamp-4">
          {current.description}
        </p>
      </div>
    </div>
  );
};

export default NewsWidget;
