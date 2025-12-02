import React, { useState, useEffect, useRef } from "react";

export const Timer = () => {
  const pomodoroTime = 25 * 60;
  const shortBreakTime = 5 * 60;
  const longBreakTime = 15 * 60;

  const [timeLeft, setTimeLeft] = useState(pomodoroTime);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("pomodoro");
  const [buttonHighlight, setButtonHighlight] = useState("pomodoro");

  const timerRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning]);

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleModeChange = (newMode) => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    setMode(newMode);
    setButtonHighlight(newMode);

    if (newMode === "pomodoro") setTimeLeft(pomodoroTime);
    if (newMode === "short") setTimeLeft(shortBreakTime);
    if (newMode === "long") setTimeLeft(longBreakTime);
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white">
      <div>
        {/* Mode Buttons */}
        <div className="p-2 bg-gray-50/10 rounded-3xl flex justify-center mb-10">
          <button
            className={`p-3 rounded-2xl mx-3 transition-all ${
              buttonHighlight === "pomodoro"
                ? "bg-[#e04949] text-white"
                : "text-[#acacac]"
            }`}
            onClick={() => handleModeChange("pomodoro")}
          >
            Pomodoro
          </button>
          <button
            className={`p-3 rounded-2xl mx-3 transition-all ${
              buttonHighlight === "short"
                ? "bg-[#e04949] text-white"
                : "text-[#acacac]"
            }`}
            onClick={() => handleModeChange("short")}
          >
            Short Break
          </button>
          <button
            className={`p-3 rounded-2xl mx-3 transition-all ${
              buttonHighlight === "long"
                ? "bg-[#e04949] text-white"
                : "text-[#acacac]"
            }`}
            onClick={() => handleModeChange("long")}
          >
            Long Break
          </button>
        </div>

        <div
          className="bg-gray-800 shadow-[0_0_50px_rgba(255,255,255,0.3)] w-[400px] h-[400px] flex justify-center items-center p-6 rounded-full cursor-pointer"
          onClick={toggleTimer}
        >
          <div className="border-[10px] w-full h-full flex flex-col justify-center items-center border-[#e04949] rounded-full">
            <h1 className="text-6xl font-extrabold text-white mb-2">
              {formatTime(timeLeft)}
            </h1>
            <p className="text-[#acacac] text-xl">
              {isRunning ? "Pause" : "Continue"}
            </p>
          </div>
        </div>
        <div className="mt-5 flex justify-center">
          <button className="w-[60px] h-[60px] mx-3 rounded-full bg-red-50">
            Pause
          </button>
          <button className="w-[60px] h-[60px] mx-3 bg-[#acacac] rounded-full">Reset</button>
          <button className="w-[60px] h-[60px] mx-3">Continue</button>
        </div>
      </div>
    </div>
  );
};
