import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import FloatingAIButton from "../ai/FloatingAIButton";

function MainLayout({ children }) {

  return (
<div
  className="
  flex
  min-h-screen
  bg-slate-100
  dark:bg-[#0f172a]
  transition-all
"
>

      <Sidebar />

      <div className="ml-64 flex-1 p-6">

        <Navbar />

        <div className="mt-6">
          {children}
        </div>

      </div>
      <FloatingAIButton />

    </div>
  );
}

export default MainLayout;