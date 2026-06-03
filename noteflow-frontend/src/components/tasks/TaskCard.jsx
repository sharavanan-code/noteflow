import { FaTrash } from "react-icons/fa";

function TaskCard({
  task,
  deleteTask,
  toggleComplete
}) {

const priorityColor = {
  High:
    "bg-red-100 dark:bg-red-900/40",

  Medium:
    "bg-yellow-100 dark:bg-yellow-900/40",

  Low:
    "bg-green-100 dark:bg-green-900/40"
};

  return (
    <div
className={`
${priorityColor[task.priority]}
rounded-3xl
p-5
shadow-xl
transition-all
hover:scale-105
text-slate-900
dark:text-white
`}
>

      <div className="flex justify-between items-center">

        <h2
          className={`
            text-2xl font-bold
            ${task.completed ? "line-through" : ""}
          `}
        >
          {task.title}
        </h2>

        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
        />

      </div>

    <p className="mt-4 text-slate-700 dark:text-slate-300">
        📅 Due: {task.dueDate}
      </p>

      <p className="mt-2">
        ⏰ Reminder: {task.reminder}
      </p>

      <p className="mt-2 font-semibold">
        Priority: {task.priority}
      </p>

      <button
        onClick={() => deleteTask(task.id)}
        className="mt-5 bg-red-600 text-white px-4 py-2 rounded-2xl flex items-center gap-2"
      >

        <FaTrash />

        Delete

      </button>

    </div>
  );
}

export default TaskCard;