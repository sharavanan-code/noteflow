import TaskCard from "./TaskCard";

function TaskList({
  tasks,
  deleteTask,
  toggleComplete
}) {

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

      {tasks.map((task) => (

        <TaskCard
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
        />

      ))}

    </div>
  );
}

export default TaskList;