import React, { useState, useEffect, useRef } from "react";
import { ChevronUp, ChevronDown, Play, Pause, RotateCcw } from "lucide-react";

const TimerWidget = () => {
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(100);
  
  const timerRef = useRef(null);

  useEffect(() => {
    if (isRunning && totalSeconds > 0) {
      timerRef.current = setInterval(() => {
        setTotalSeconds((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            alert("Time's up!");
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning, totalSeconds]);

  // Update hours/min/sec derived from totalSeconds
  const displayHours = Math.floor(totalSeconds / 3600);
  const displayMinutes = Math.floor((totalSeconds % 3600) / 60);
  const displaySeconds = totalSeconds % 60;

  const handleStartStop = () => {
    if (!isRunning && totalSeconds === 0) {
      const total = hours * 3600 + minutes * 60 + seconds;
      if (total > 0) {
        setTotalSeconds(total);
        setIsRunning(true);
      }
    } else {
      setIsRunning(!isRunning);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setTotalSeconds(0);
    setHours(0);
    setMinutes(0);
    setSeconds(0);
  };

  const increment = (setter, val, max = 59) => setter(val < max ? val + 1 : 0);
  const decrement = (setter, val, max = 59) => setter(val > 0 ? val - 1 : max);

  return (
    <div className="bg-[#1E2343] rounded-3xl p-8 flex items-center gap-12 shadow-2xl h-full">
      {/* Visual Progress Circle */}
      <div className="relative w-48 h-48 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="88"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-white/5"
          />
          <circle
            cx="96"
            cy="96"
            r="88"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={2 * Math.PI * 88}
            strokeDashoffset={2 * Math.PI * 88 * (1 - (totalSeconds / (hours * 3600 + minutes * 60 + seconds || 1)))}
            className="text-[#FF6A6A] transition-all duration-1000"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-white text-3xl font-light">
            {String(displayHours).padStart(2, '0')}:
            {String(displayMinutes).padStart(2, '0')}:
            {String(displaySeconds).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex-1 flex flex-col gap-6">
        <div className="flex justify-between gap-4">
          <TimeAdjuster label="Hours" value={hours} onInc={() => increment(setHours, hours, 23)} onDec={() => decrement(setHours, hours, 23)} disabled={isRunning || totalSeconds > 0} />
          <span className="text-white/20 text-4xl self-center mt-4">:</span>
          <TimeAdjuster label="Minutes" value={minutes} onInc={() => increment(setMinutes, minutes)} onDec={() => decrement(setMinutes, minutes)} disabled={isRunning || totalSeconds > 0} />
          <span className="text-white/20 text-4xl self-center mt-4">:</span>
          <TimeAdjuster label="Seconds" value={seconds} onInc={() => increment(setSeconds, seconds)} onDec={() => decrement(setSeconds, seconds)} disabled={isRunning || totalSeconds > 0} />
        </div>

        <button
          onClick={handleStartStop}
          className="bg-[#FF6A6A] text-white py-3 rounded-full font-bold flex items-center justify-center gap-2 hover:brightness-110 active:scale-95 transition-all"
        >
          {isRunning ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
          {totalSeconds === 0 ? "START" : (isRunning ? "PAUSE" : "RESUME")}
        </button>
        
        {totalSeconds > 0 && (
          <button onClick={handleReset} className="text-white/40 hover:text-white flex items-center justify-center gap-2 text-sm transition-colors">
            <RotateCcw size={14} /> RESET
          </button>
        )}
      </div>
    </div>
  );
};

const TimeAdjuster = ({ label, value, onInc, onDec, disabled }) => (
  <div className="flex flex-col items-center gap-1">
    <p className="text-white/40 text-xs font-bold uppercase tracking-widest mb-2">{label}</p>
    <button onClick={onInc} disabled={disabled} className="text-white/60 hover:text-white disabled:opacity-0 transition-opacity">
      <ChevronUp size={32} />
    </button>
    <span className="text-white text-5xl font-light transition-all">
      {String(value).padStart(2, '0')}
    </span>
    <button onClick={onDec} disabled={disabled} className="text-white/60 hover:text-white disabled:opacity-0 transition-opacity">
      <ChevronDown size={32} />
    </button>
  </div>
);

export default TimerWidget;
