function UpcomingEvents({ events }) {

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
        Upcoming Deadlines
      </h2>

      <div className="space-y-4">

        {events.slice(0, 5).map((event) => (

          <div
            key={event.id}
            className="
bg-indigo-100
dark:bg-slate-700
rounded-2xl
p-4
"
          >

            <h3 className="font-bold">
              {event.title}
            </h3>
<p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              {event.date} • {event.time}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default UpcomingEvents;