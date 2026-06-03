import { Link } from "react-router-dom";

function Sidebar() {

  return (
   <div
  className="
    w-64
    h-screen
    bg-slate-900
    text-white
    p-5
    fixed
    border-r
    border-slate-800
  "
>

      <h1 className="text-3xl font-bold mb-10">
        NoteFlow AI
      </h1>

      <div className="flex flex-col gap-4">

        <Link to="/">Dashboard</Link>

        <Link to="/notes">Notes</Link>

        <Link to="/tasks">Tasks</Link>

        <Link to="/calendar">Calendar</Link>

        <Link to="/focus">Focus</Link>

        <Link to="/ai">AI Assistant</Link>

        <Link to="/settings">Settings</Link>

      </div>

    </div>
  );
}

export default Sidebar;