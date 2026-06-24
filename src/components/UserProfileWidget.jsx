import React from "react";
import { useStore } from "../store/useStore";

const UserProfileWidget = () => {
  const { user, categories } = useStore();

  return (
    <div className="bg-[#5746EA] rounded-3xl p-8 flex gap-8 h-full shadow-2xl overflow-hidden relative">
      {/* Profile Image (Simulated) */}
      <div className="w-1/3 flex-shrink-0">
        <img 
          src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&h=300&fit=crop" 
          alt="Profile" 
          className="w-full h-full object-cover rounded-2xl border-4 border-white/20"
        />
      </div>

      {/* Profile Info */}
      <div className="flex flex-col justify-between flex-grow overflow-hidden">
        <div className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-white text-3xl font-medium truncate">{user.name}</h2>
            <p className="text-white text-xl truncate">{user.email}</p>
            <h3 className="text-white text-4xl font-bold tracking-tight truncate">{user.username}</h3>
          </div>
          
          <div className="flex flex-wrap gap-2 pt-4">
            {categories.map(cat => (
              <span 
                key={cat} 
                className="bg-[#9F94FF] text-white px-6 py-2 rounded-full text-lg capitalize font-medium"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileWidget;
