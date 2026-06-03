function AISuggestions({ sendSuggestion }) {

  const suggestions = [
    "Summarize my notes",
    "Generate today's tasks",
    "Improve my writing",
    "Create a productivity plan",
    "Help me schedule my tasks"
  ];

  return (
    <div className="flex flex-wrap gap-3 mb-6">

      {suggestions.map((item) => (

        <button
          key={item}
          onClick={() => sendSuggestion(item)}
          className="
bg-slate-200
dark:bg-slate-800
text-slate-700
dark:text-slate-200
hover:bg-indigo-500
hover:text-white
px-4
py-2
rounded-2xl
transition-all
"
        >
          {item}
        </button>

      ))}

    </div>
  );
}

export default AISuggestions;