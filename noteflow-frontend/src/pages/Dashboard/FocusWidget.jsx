import { FaBrain } from "react-icons/fa";

import useFocusStore from "../../app/store/useFocusStore";

function FocusWidget() {

  const {
    timeLeft,
    isRunning,
    sessionName
  } = useFocusStore();

  const formatTime = () => {

    if (
      timeLeft === null ||
      timeLeft === undefined ||
      timeLeft <= 0
    ) {

      return "00:00:00";
    }

    const hrs = Math.floor(timeLeft / 3600);

    const mins = Math.floor(
      (timeLeft % 3600) / 60
    );

    const secs = timeLeft % 60;

    return `${String(hrs).padStart(2, "0")}
:
${String(mins).padStart(2, "0")}
:
${String(secs).padStart(2, "0")}`;
  };

  return (

    <div 
      className="
        bg-white
        rounded-3xl
        shadow-xl
        p-8
      "
    >

      <div
        className="
          flex
          justify-between
          items-center
          mb-8
        "
      >

        <div>

          <h2 className="text-3xl font-bold">

            {sessionName || "Focus Timer"}

          </h2>

          <p className="text-gray-500 mt-2">

            {isRunning
              ? "Focus session running..."
              : "Timer not started"}

          </p>

        </div>

        <div
          className="
            w-16
            h-16
            rounded-full
            bg-indigo-100
            flex
            items-center
            justify-center
            text-2xl
          "
        >

          <FaBrain className="text-indigo-600" />

        </div>

      </div>

      <div className="text-center py-10">

        <h1
          className="
            text-7xl
            font-extrabold
            text-indigo-600
          "
        >

          {formatTime()}

        </h1>

      </div>

      <div
        className="
          text-center
          text-gray-500
          text-lg
        "
      >

        {isRunning
          ? "Running in Focus Page"
          : "Start timer from Focus Page"}

      </div>

    </div>
  );
}

export default FocusWidget;