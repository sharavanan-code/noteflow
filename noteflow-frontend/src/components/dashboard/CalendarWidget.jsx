import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "../../styles/calendar-dark.css";

function CalendarWidget() {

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
        Calendar
      </h2>

      <Calendar />

    </div>
  );
}

export default CalendarWidget;