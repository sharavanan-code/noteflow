import { useEffect, useState } from "react";

import toast from "react-hot-toast";

import {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} from "../../services/api";

import TaskForm from "../../components/tasks/TaskForm";
import TaskList from "../../components/tasks/TaskList";
import TaskCalendar from "../../components/tasks/TaskCalendar";
import TaskToolbar from "../../components/tasks/TaskToolbar";

function TasksPage() {

  const [tasks, setTasks] = useState([]);

  const [search, setSearch] = useState("");

  /* ================= FETCH TASKS ================= */

  useEffect(() => {

    fetchTasks();

  }, []);

  const fetchTasks = async () => {

    try {

      const res =
        await getTasks();

      setTasks(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  /* ================= CREATE TASK ================= */

  const addTask =
    async (task) => {

      try {

        await createTask(task);

        fetchTasks();

      } catch (error) {

        console.log(error);
      }
    };

  /* ================= DELETE TASK ================= */

  const handleDeleteTask =
    async (id) => {

      try {

        await deleteTask(id);

        fetchTasks();

      } catch (error) {

        console.log(error);
      }
    };

  /* ================= COMPLETE TASK ================= */
const toggleComplete = async (id) => {

  try {

    const task =
      tasks.find(
        (task) => task.id === id
      );

    const updatedTask = {

      ...task,

      completed:
        !task.completed
    };

    await updateTask(
      id,
      updatedTask
    );

    fetchTasks();

  } catch (error) {

    console.log(error);
  }
};

  /* ================= SEARCH ================= */

  const filteredTasks = tasks.filter(

    (task) =>

      task.title
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
  );

  /* ================= REMINDERS ================= */

  useEffect(() => {

    Notification.requestPermission();

    const interval = setInterval(() => {

      const now =
        new Date()
          .toISOString()
          .slice(0, 16);

      tasks.forEach((task) => {

        if (

          task.reminderTime === now &&

          !task.completed

        ) {

          toast.success(
            `⏰ Reminder: ${task.title}`
          );

          new Notification(

            "Task Reminder",

            {
              body: task.title
            }
          );

          const audio =
            new Audio("/alarm.mp3");

          audio.play();
        }

      });

    }, 60000);

    return () => clearInterval(interval);

  }, [tasks]);

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-[#0f172a] dark:text-gray-100">

      <TaskToolbar
        search={search}
        setSearch={setSearch}
      />

      <div
        className="
          grid
          lg:grid-cols-2
          gap-6
          mb-10
        "
      >

        <TaskForm
          addTask={addTask}
        />

        <TaskCalendar
          tasks={tasks}
        />

      </div>

      <TaskList
        tasks={filteredTasks}
        deleteTask={handleDeleteTask}
        toggleComplete={toggleComplete}
      />

    </div>
  );
}

export default TasksPage;