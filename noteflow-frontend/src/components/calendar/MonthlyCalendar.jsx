import Calendar from "react-calendar";

import "react-calendar/dist/Calendar.css";
import "../../styles/calendar-dark.css";

function MonthlyCalendar() {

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

      <Calendar className="w-full border-none" />

    </div>
  );
}

export default MonthlyCalendar;