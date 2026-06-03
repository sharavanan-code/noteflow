function PomodoroControls({
  setDuration,
  setMode
}) {

  return (
    <div className="flex gap-4 flex-wrap">

      <button
        onClick={() => {
          setDuration(1500);
          setMode("Pomodoro");
        }}
        className="bg-red-500 text-white px-5 py-3 rounded-2xl"
      >
        🍅 Pomodoro
      </button>

      <button
        onClick={() => {
          setDuration(300);
          setMode("Short Break");
        }}
        className="bg-green-500 text-white px-5 py-3 rounded-2xl"
      >
        ☕ Short Break
      </button>

      <button
        onClick={() => {
          setDuration(900);
          setMode("Long Break");
        }}
        className="bg-blue-500 text-white px-5 py-3 rounded-2xl"
      >
        🌴 Long Break
      </button>

    </div>
  );
}

export default PomodoroControls;