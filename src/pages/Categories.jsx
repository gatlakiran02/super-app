import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";
import { AlertCircle } from "lucide-react";

const CATEGORIES = [
  { id: "action", name: "Action", color: "#FF5209", image: "https://images.unsplash.com/photo-1542204111-970c9269bdbd?q=80&w=300&h=300&fit=crop" },
  { id: "drama", name: "Drama", color: "#D7A4FF", image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed0963c?q=80&w=300&h=300&fit=crop" },
  { id: "romance", name: "Romance", color: "#148A08", image: "https://images.unsplash.com/photo-1518101645466-7795885ff8f8?q=80&w=300&h=300&fit=crop" },
  { id: "thriller", name: "Thriller", color: "#84C2FF", image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=300&h=300&fit=crop" },
  { id: "western", name: "Western", color: "#902500", image: "https://images.unsplash.com/photo-1533929736458-ca588d08c8be?q=80&w=300&h=300&fit=crop" },
  { id: "horror", name: "Horror", color: "#7358FF", image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=300&h=300&fit=crop" },
  { id: "fantasy", name: "Fantasy", color: "#FF4ADE", image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=300&h=300&fit=crop" },
  { id: "music", name: "Music", color: "#E61E32", image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=300&h=300&fit=crop" },
  { id: "fiction", name: "Fiction", color: "#6CD061", image: "https://images.unsplash.com/photo-1516339901600-2e1162fd0c45?q=80&w=300&h=300&fit=crop" },
];

const Categories = () => {
  const { categories, setCategories } = useStore();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(categories);

  const toggleCategory = (id) => {
    if (selected.includes(id)) {
      setSelected(selected.filter((item) => item !== id));
    } else {
      setSelected([...selected, id]);
    }
  };

  const handleNext = () => {
    if (selected.length >= 3) {
      setCategories(selected);
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-black flex flex-col lg:flex-row p-8 lg:p-16 gap-16">
      {/* Left Column */}
      <div className="w-full lg:w-1/3 space-y-12 animate-fade-in">
        <div>
          <h1 className="text-[#72DB73] text-5xl font-['Single_Day'] mb-8">Super app</h1>
          <h2 className="text-6xl font-black text-white leading-tight">Choose your entertainment category</h2>
        </div>

        <div className="flex flex-wrap gap-3">
          {selected.map(id => {
            const cat = CATEGORIES.find(c => c.id === id);
            return (
              <div 
                key={id} 
                className="bg-[#101744] border-2 border-primary rounded-full px-6 py-2 flex items-center gap-4 animate-scale-in"
              >
                <span className="text-white text-lg">{cat?.name}</span>
                <button 
                  onClick={() => toggleCategory(id)}
                  className="text-primary hover:text-white transition-colors text-xl font-bold"
                >
                  X
                </button>
              </div>
            );
          })}
        </div>

        {selected.length < 3 && (
          <div className="flex items-center gap-2 text-secondary">
            <AlertCircle size={20} />
            <span className="text-sm">Minimum 3 categories required</span>
          </div>
        )}

        <button
          onClick={handleNext}
          disabled={selected.length < 3}
          className="bg-primary text-white font-bold py-3 px-12 rounded-full hover:brightness-110 disabled:opacity-30 self-start"
        >
          Next Page
        </button>
      </div>

      {/* Right Column: Grid */}
      <div className="w-full lg:w-2/3 grid grid-cols-2 md:grid-cols-3 gap-6 animate-fade-in overflow-y-auto max-h-[85vh] pr-4">
        {CATEGORIES.map((cat) => {
          const isSelected = selected.includes(cat.id);
          return (
            <div
              key={cat.id}
              onClick={() => toggleCategory(cat.id)}
              className={`relative h-48 rounded-2xl cursor-pointer transition-all duration-300 transform hover:scale-105 overflow-hidden group 
                ${isSelected ? 'ring-4 ring-primary' : 'ring-1 ring-white/10'}`}
              style={{ backgroundColor: cat.color }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent group-hover:from-black/10 transition-all" />
              <div className="p-4 relative z-10">
                <h3 className="text-2xl font-bold text-white">{cat.name}</h3>
              </div>
              <img 
                src={cat.image} 
                alt={cat.name} 
                className="absolute bottom-2 right-2 w-28 h-20 object-cover rounded-lg shadow-2xl group-hover:scale-110 transition-transform duration-500"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Categories;
