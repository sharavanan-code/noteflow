import { useNavigate } from "react-router-dom";
import NotificationBell from "../notifications/NotificationBell";

function Navbar() {

  const navigate = useNavigate();

  return (

    <div className="bg-white dark:bg-slate-800 shadow-md p-5 rounded-2xl flex justify-between items-center">

      <h2 className="text-2xl font-bold dark:text-white">
        Welcome Back 👋
      </h2>

      <div className="flex items-center gap-5">

        <NotificationBell />

        <button
          onClick={() => navigate("/settings")}
          className="bg-blue-500 text-white px-4 py-2 rounded-xl"
        >
          Profile
        </button>

      </div>

    </div>

  );
}

export default Navbar;