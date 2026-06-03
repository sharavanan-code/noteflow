function SessionStats({
  completedSessions
}) {

  return (
    <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-6 shadow-xl">

      <h2 className="text-2xl font-bold mb-4">
        Productivity Analytics
      </h2>

      <p className="text-xl">
        ✅ Sessions Completed:
        <span className="font-bold ml-2">
          {completedSessions}
        </span>
      </p>

    </div>
  );
}

export default SessionStats;