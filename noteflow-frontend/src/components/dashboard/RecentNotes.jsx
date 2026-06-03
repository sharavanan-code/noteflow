function RecentNotes() {

  const notes = [
    {
      id: 1,
      title: "Project Ideas",
      color: "bg-yellow-200"
    },
    {
      id: 2,
      title: "AI Notes",
      color: "bg-pink-200"
    },
    {
      id: 3,
      title: "Meeting Notes",
      color: "bg-purple-200"
    }
  ];

  return (
    <div
  className="
  bg-white
  dark:bg-slate-800
  rounded-3xl
  p-6
  shadow-xl
  text-slate-900
  dark:text-white
"
>

      <h2 className="text-2xl font-bold mb-5">
        Recent Notes
      </h2>

      <div className="grid gap-4">

        {notes.map((note) => (

          <div
            key={note.id}
            className={`
              ${note.color}
              p-4
              rounded-2xl
              shadow-md
              hover:scale-105
              transition-all
            `}
          >

            <h3 className="font-semibold text-lg">
              {note.title}
            </h3>

          </div>

        ))}

      </div>

    </div>
  );
}

export default RecentNotes;