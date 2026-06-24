import React, { useEffect, useState } from "react";
import { fetchCurrentWeather } from "../services/apiServices";
import { Wind, Droplets, Thermometer } from "lucide-react";

const WeatherWidget = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await fetchCurrentWeather("Mumbai");
        setWeather(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    getData();
  }, []);

  if (loading) return <div className="bg-[#101744] rounded-3xl h-full flex items-center justify-center">Loading Weather...</div>;
  if (!weather) return <div className="bg-[#101744] rounded-3xl h-full flex items-center justify-center">Weather Data Unavailable</div>;

  const date = new Date().toLocaleDateString('en-IN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
  
  const time = new Date().toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });

  return (
    <div className="bg-[#101744] rounded-3xl h-full flex flex-col overflow-hidden shadow-2xl">
      {/* Header Panel */}
      <div className="bg-[#FF4ADE] p-4 flex justify-between items-center px-8">
        <span className="text-white text-2xl font-bold tracking-widest">{date}</span>
        <span className="text-white text-2xl font-bold tracking-widest">{time}</span>
      </div>

      {/* Main Content */}
      <div className="flex flex-1 items-center justify-between p-8">
        {/* Left: icon/condition */}
        <div className="flex flex-col items-center">
          <img 
            src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`} 
            alt="icon" 
            className="w-24 h-24"
          />
          <p className="text-white text-xl font-medium tracking-wide capitalize">
            {weather.weather[0].description}
          </p>
        </div>

        <div className="w-px h-2/3 bg-white/10" />

        {/* Center: temp & pressure */}
        <div className="flex flex-col items-center gap-2">
          <div className="flex items-center gap-2">
            <Thermometer className="text-white/60" />
            <h2 className="text-white text-6xl font-light tracking-tighter">
              {Math.round(weather.main.temp)}°C
            </h2>
          </div>
          <p className="text-white text-sm font-medium tracking-wide">
            {weather.main.pressure} mbar Pressure
          </p>
        </div>

        <div className="w-px h-2/3 bg-white/10" />

        {/* Right: wind & humidity */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-4">
            <Wind className="text-primary w-8 h-8" />
            <div>
              <p className="text-white text-lg font-bold">{weather.wind.speed} km/h</p>
              <p className="text-white/60 text-xs">Wind</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Droplets className="text-blue-400 w-8 h-8" />
            <div>
              <p className="text-white text-lg font-bold">{weather.main.humidity}%</p>
              <p className="text-white/60 text-xs">Humidity</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;
