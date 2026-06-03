import { useState } from "react";

function EventForm({ addEvent }) {

  const [title, setTitle] =
    useState("");

  const [date, setDate] =
    useState("");

  const [time, setTime] =
    useState("");

  const [repeat, setRepeat] =
    useState("None");

  const handleSubmit = (e) => {

    e.preventDefault();

    addEvent({

      title,

      date,

      time,

      repeatType: repeat

    });

    setTitle("");

    setDate("");

    setTime("");

    setRepeat("None");
  };

  return (

    <form
      onSubmit={handleSubmit}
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

      <h2
        className="
          text-2xl
          font-bold
          mb-5
        "
      >
        Schedule Event
      </h2>

      <input
        type="text"
        placeholder="Event title..."
        value={title}
        onChange={(e) =>
          setTitle(e.target.value)
        }
       w-full
p-4
rounded-2xl
border
border-slate-300
dark:border-slate-600
bg-white
dark:bg-slate-700
text-slate-900
dark:text-white
mb-4
      />

      <input
        type="date"
        value={date}
        onChange={(e) =>
          setDate(e.target.value)
        }
      w-full
p-4
rounded-2xl
border
border-slate-300
dark:border-slate-600
bg-white
dark:bg-slate-700
text-slate-900
dark:text-white
mb-4
      />

      <input
        type="time"
        value={time}
        onChange={(e) =>
          setTime(e.target.value)
        }
    w-full
p-4
rounded-2xl
border
border-slate-300
dark:border-slate-600
bg-white
dark:bg-slate-700
text-slate-900
dark:text-white
mb-4
      />

      <select
        value={repeat}
        onChange={(e) =>
          setRepeat(e.target.value)
        }
     w-full
p-4
rounded-2xl
border
border-slate-300
dark:border-slate-600
bg-white
dark:bg-slate-700
text-slate-900
dark:text-white
mb-4
      >

        <option>
          None
        </option>

        <option>
          Daily
        </option>

        <option>
          Weekly
        </option>

        <option>
          Monthly
        </option>

      </select>

      <button
        type="submit"
        className="
          bg-indigo-600
          text-white
          px-6
          py-3
          rounded-2xl
        "
      >
        Add Event
      </button>

    </form>
  );
}

export default EventForm;