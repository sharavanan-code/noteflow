import { useState } from "react";

import useFocusStore from "../../app/store/useFocusStore";

import {
  FaPlay,
  FaPause,
  FaRedo,
  FaBrain
} from "react-icons/fa";

function FocusPage() {

  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);

  const {
    timeLeft,
    isRunning,
    sessionName,
    setSessionName,
    startTimer,
    pauseTimer,
    resetTimer
  } = useFocusStore();

  const handleStart = () => {

    const totalSeconds =
      Number(hours) * 3600 +
      Number(minutes) * 60 +
      Number(seconds);

    if (totalSeconds <= 0 && timeLeft <= 0) {
      return;
    }

    startTimer(totalSeconds);
  };

  const formatTime = () => {

    if (!timeLeft || timeLeft <= 0) {
      return "00:00:00";
    }

    const hrs = Math.floor(timeLeft / 3600);

    const mins = Math.floor(
      (timeLeft % 3600) / 60
    );

    const secs = timeLeft % 60;

    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (

    <div
      className="
      min-h-screen
      bg-gray-100
      dark:bg-[#0f172a]
      dark:text-white
      transition-all
      duration-300
      "
    >

      <div className="max-w-6xl mx-auto">

        {/* HEADER */}

        <div className="mb-10">

          <h1
            className="
            text-5xl
            font-extrabold
            text-slate-900
            dark:text-white
            "
          >
            Focus Mode
          </h1>

          <p
            className="
            mt-3
            text-lg
            text-slate-500
            dark:text-slate-400
            "
          >
            Deep work productivity timer
          </p>

        </div>

        {/* MAIN CARD */}

        <div
          className="
          bg-white
          dark:bg-slate-900
          rounded-[40px]
          shadow-2xl
          border
          border-slate-200
          dark:border-slate-700
          p-10
          transition-all
          "
        >

          {/* TOP */}

          <div
            className="
            flex
            items-center
            justify-between
            mb-10
            "
          >

            <div className="flex-1">

              <input
                type="text"
                value={sessionName}
                placeholder="Deep Work"
                onChange={(e) =>
                  setSessionName(e.target.value)
                }
                className="
                w-full
                bg-transparent
                outline-none
                text-4xl
                font-bold
                text-slate-900
                dark:text-white
                placeholder:text-slate-400
                "
              />

              <p
                className="
                mt-3
                text-slate-500
                dark:text-slate-400
                "
              >
                {isRunning
                  ? "Focus session running..."
                  : "Ready to start session"}
              </p>

            </div>

            <div
              className="
              w-20
              h-20
              rounded-full
              bg-indigo-100
              dark:bg-slate-700
              flex
              items-center
              justify-center
              "
            >
              <FaBrain
                className="
                text-3xl
                text-indigo-600
                dark:text-indigo-400
                "
              />
            </div>

          </div>

          {/* INPUTS */}

          <div
            className="
            grid
            md:grid-cols-3
            gap-5
            mb-12
            "
          >

            <input
              type="number"
              placeholder="Hours"
              value={hours}
              onChange={(e) =>
                setHours(e.target.value)
              }
              className="
              bg-slate-100
              dark:bg-slate-800
              text-slate-900
              dark:text-white
              border
              border-slate-300
              dark:border-slate-600
              rounded-2xl
              p-5
              text-2xl
              outline-none
              "
            />

            <input
              type="number"
              placeholder="Minutes"
              value={minutes}
              onChange={(e) =>
                setMinutes(e.target.value)
              }
              className="
              bg-slate-100
              dark:bg-slate-800
              text-slate-900
              dark:text-white
              border
              border-slate-300
              dark:border-slate-600
              rounded-2xl
              p-5
              text-2xl
              outline-none
              "
            />

            <input
              type="number"
              placeholder="Seconds"
              value={seconds}
              onChange={(e) =>
                setSeconds(e.target.value)
              }
              className="
              bg-slate-100
              dark:bg-slate-800
              text-slate-900
              dark:text-white
              border
              border-slate-300
              dark:border-slate-600
              rounded-2xl
              p-5
              text-2xl
              outline-none
              "
            />

          </div>

          {/* TIMER */}

          <div className="text-center py-10">

            <h1
              className="
              text-[90px]
              md:text-[120px]
              font-black
              tracking-wider
              text-violet-600
              dark:text-violet-400
              "
            >
              {formatTime()}
            </h1>

          </div>

          {/* BUTTONS */}

          <div
            className="
            flex
            justify-center
            flex-wrap
            gap-5
            "
          >

            <button
              onClick={handleStart}
              className="
              bg-green-500
              hover:bg-green-600
              text-white
              px-8
              py-4
              rounded-2xl
              flex
              items-center
              gap-3
              text-lg
              shadow-lg
              transition-all
              "
            >
              <FaPlay />
              Start
            </button>

            <button
              onClick={pauseTimer}
              className="
              bg-yellow-500
              hover:bg-yellow-600
              text-white
              px-8
              py-4
              rounded-2xl
              flex
              items-center
              gap-3
              text-lg
              shadow-lg
              transition-all
              "
            >
              <FaPause />
              Pause
            </button>

            <button
              onClick={resetTimer}
              className="
              bg-red-500
              hover:bg-red-600
              text-white
              px-8
              py-4
              rounded-2xl
              flex
              items-center
              gap-3
              text-lg
              shadow-lg
              transition-all
              "
            >
              <FaRedo />
              Reset
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default FocusPage;