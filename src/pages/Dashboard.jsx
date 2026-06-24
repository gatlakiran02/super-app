import React from "react";
import { useNavigate } from "react-router-dom";
import UserProfileWidget from "../components/UserProfileWidget";
import WeatherWidget from "../components/WeatherWidget";
import NewsWidget from "../components/NewsWidget";
import NotesWidget from "../components/NotesWidget";
import TimerWidget from "../components/TimerWidget";

const Dashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black p-8 lg:p-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 grid-rows-[350px_150px_250px] gap-8 max-w-[1600px] mx-auto animate-fade-in">
        
        {/* Left Column Section */}
        <div className="lg:col-span-3 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Top Left: User Profile & Weather (Stacked) */}
          <div className="lg:col-span-2 flex flex-col gap-8">
            <div className="h-[350px]">
              <UserProfileWidget />
            </div>
            <div className="h-[200px]">
              <WeatherWidget />
            </div>
          </div>

          {/* Top Center-Right: Notes (Full Height) */}
          <div className="lg:col-span-1 h-[582px]">
            <NotesWidget />
          </div>

          {/* Bottom Left: Timer (Wide) */}
          <div className="lg:col-span-3 h-[256px] -mt-16">
            <TimerWidget />
          </div>
        </div>

        {/* Right Column: News (Full Height) */}
        <div className="lg:col-span-1 h-[870px] lg:h-full">
          <NewsWidget />
        </div>

      </div>

      <div className="max-w-[1600px] mx-auto flex justify-end mt-12">
        <button
          onClick={() => navigate("/movies")}
          className="bg-primary text-white font-bold py-3 px-16 rounded-full hover:brightness-110 active:scale-95 transition-all text-xl shadow-xl shadow-primary/20"
        >
          Browse Entertainments
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
