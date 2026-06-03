function CalendarHeader() {

  return (
    <div className="flex justify-between items-center mb-8">

      <div>

        <h1 className="text-4xl font-bold">
          Calendar
        </h1>

      <p className="text-slate-500 dark:text-slate-400 mt-2">
          Organize your schedule efficiently
        </p>

      </div>

      <button className="bg-indigo-600 text-white px-6 py-3 rounded-2xl">

        + Add Event

      </button>

    </div>
  );
}

export default CalendarHeader;