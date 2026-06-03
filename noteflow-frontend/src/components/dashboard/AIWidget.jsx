function AIWidget() {

  return (

    <div
      className="
        bg-gradient-to-r
        from-indigo-500
        to-purple-600
        rounded-3xl
        p-6
        shadow-xl
        text-white
        h-full
      "
    >

      <h2 className="text-3xl font-bold mb-5">
        AI Assistant
      </h2>

      <div className="space-y-4">

        <div
          className="
            bg-white/10
            backdrop-blur-lg
            p-4
            rounded-2xl
          "
        >
          ✨ You have 3 pending tasks today
        </div>

        <div
          className="
            bg-white/10
            backdrop-blur-lg
            p-4
            rounded-2xl
          "
        >
          🧠 Suggested focus time:
          2 hours
        </div>

        <div
          className="
            bg-white/10
            backdrop-blur-lg
            p-4
            rounded-2xl
          "
        >
          🚀 Productivity improving
          by 12%
        </div>

      </div>

    </div>
  );
}

export default AIWidget;