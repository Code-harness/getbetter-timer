import React, { useState, useEffect, useRef } from "react";
import soundFile from "../assets/sound/soun.mp3"; // Correct import

export const Timer = () => {
  const pomodoroTime = 0.1 * 60; // 6 seconds for testing
  const shortBreakTime = 5 * 60;
  const longBreakTime = 15 * 60;

  const [timeLeft, setTimeLeft] = useState(pomodoroTime);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState("pomodoro");
  const [buttonHighlight, setButtonHighlight] = useState("pomodoro");

  const timerRef = useRef(null);
  const audioRef = useRef(null); // Audio reference

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            // Play sound when timer ends
            if (audioRef.current) {
              audioRef.current.play();
            }
            return 0;
          }
          return prev - 1;
        });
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

  const toggleTimer = () => setIsRunning(!isRunning);

  const resetTimer = () => {
    clearInterval(timerRef.current);
    setIsRunning(false);
    if (mode === "pomodoro") setTimeLeft(pomodoroTime);
    if (mode === "short") setTimeLeft(shortBreakTime);
    if (mode === "long") setTimeLeft(longBreakTime);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-gray-700 text-white p-4">
      <div className="w-full max-w-[500px]">
        {/* Mode Buttons */}
        <div className="p-2 bg-gray-50/10 rounded-3xl flex justify-center flex-wrap mb-10">
          <button
            className={` p-2 rounded-2xl mx-2 my-1 transition-all ${
              buttonHighlight === "pomodoro"
                ? "bg-[#e04949] text-white"
                : "text-[#acacac]"
            }`}
            onClick={() => handleModeChange("pomodoro")}
          >
            Pomodoro
          </button>
          <button
            className={`p-2 rounded-2xl mx-2 my-1 transition-all ${
              buttonHighlight === "short"
                ? "bg-[#e04949] text-white"
                : "text-[#acacac]"
            }`}
            onClick={() => handleModeChange("short")}
          >
            Short Break
          </button>
          <button
            className={`md:p-2  rounded-2xl mx-2 my-1 transition-all ${
              buttonHighlight === "long"
                ? "bg-[#e04949] text-white"
                : "text-[#acacac]"
            }`}
            onClick={() => handleModeChange("long")}
          >
            Long Break
          </button>
        </div>

        {/* Timer Circle */}
        <div
          className="bg-gray-800 shadow-[0_0_50px_rgba(255,255,255,0.3)] w-[90%] aspect-square flex justify-center items-center p-4 rounded-full cursor-pointer"
          onClick={toggleTimer}
        >
          <div className="border-[8px] w-full h-full flex flex-col justify-center items-center border-[#e04949] rounded-full">
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white mb-2">
              {formatTime(timeLeft)}
            </h1>
            <p className="text-[#acacac] text-lg sm:text-xl">
              {isRunning ? "Pause" : "Continue"}
            </p>
          </div>
        </div>

        {/* Control Buttons */}
        <div className="mt-10 flex justify-center flex-wrap bg-gray-50/10 p-3 rounded-xl">
          <button
            className="w-[100px] sm:w-[120px] h-[60px] mx-2 my-1 rounded-lg bg-[#e04949] hover:scale-105 transition text-white font-bold"
            onClick={toggleTimer}
          >
            {isRunning ? "Pause" : "Play"}
          </button>
          <button
            className="w-[100px] sm:w-[120px] h-[60px] mx-2 my-1 bg-[#acacac]/20 font-bold rounded-lg backdrop-blur-sm"
            onClick={resetTimer}
          >
            Reset
          </button>
        </div>

        {/* Audio element */}
        <audio ref={audioRef} src={soundFile} preload="auto" />
      </div>
    </div>
  );
};
