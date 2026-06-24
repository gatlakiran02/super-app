import React from "react";
import { useStore } from "../store/useStore";

const NotesWidget = () => {
  const { notes, setNotes } = useStore();

  return (
    <div className="bg-[#F1C75B] rounded-3xl p-8 h-full flex flex-col shadow-2xl">
      <h2 className="text-black text-4xl font-bold mb-6 tracking-tight">All notes</h2>
      <textarea
        className="flex-1 bg-transparent border-none outline-none resize-none text-black text-xl leading-relaxed font-medium placeholder:text-black/30"
        placeholder="Type your notes here..."
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      <div className="flex justify-end pt-4">
        <span className="text-black/40 text-xs font-bold uppercase tracking-widest">Auto-saving to cloud</span>
      </div>
    </div>
  );
};

export default NotesWidget;
