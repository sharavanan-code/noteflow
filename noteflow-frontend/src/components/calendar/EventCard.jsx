function EventCard({ event, deleteEvent }) {

  return (
    <div
className="
bg-white
dark:bg-slate-800
rounded-3xl
p-5
shadow-xl
text-slate-900
dark:text-white
"
>

      <h2 className="text-2xl font-bold">
        {event.title}
      </h2>

     <p className="mt-3 text-slate-600 dark:text-slate-300">
        📅 {event.date}
      </p>

     <p className="mt-3 text-slate-600 dark:text-slate-300">
        ⏰ {event.time}
      </p>

    <p className="mt-3 text-slate-600 dark:text-slate-300">
        🔁 {event.repeat}
      </p>

      <button
        onClick={() => deleteEvent(event.id)}
        className="mt-5 bg-red-500 text-white px-4 py-2 rounded-2xl"
      >
        Delete
      </button>

    </div>
  );
}

export default EventCard;