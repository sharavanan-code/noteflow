import { useState } from "react";

function TaskForm({ addTask }) {

  const [title, setTitle] =
    useState("");

  const [date, setDate] =
    useState("");

  const [priority, setPriority] =
    useState("Medium");

  const [reminder, setReminder] =
    useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    addTask({

      title,

      dueDate: date,

      priority,

      reminderTime: reminder,

      completed: false

    });

    setTitle("");

    setDate("");

    setReminder("");

    setPriority("Medium");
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
          mb-6
        "
      >
        Create Task
      </h2>

      <input
        type="text"
        placeholder="Task title..."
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
        type="datetime-local"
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

      <select
        value={priority}
        onChange={(e) =>
          setPriority(e.target.value)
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
          High
        </option>

        <option>
          Medium
        </option>

        <option>
          Low
        </option>

      </select>

      <input
        type="datetime-local"
        value={reminder}
        onChange={(e) =>
          setReminder(e.target.value)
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

      <button
        type="submit"
        className="
          bg-indigo-600
          hover:bg-indigo-700
          text-white
          px-6
          py-3
          rounded-2xl
          transition
        "
      >

        Add Task

      </button>

    </form>
  );
}

export default TaskForm;