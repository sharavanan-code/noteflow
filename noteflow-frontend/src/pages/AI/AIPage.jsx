import AIToolbar from "../../components/ai/AIToolbar";
import AIChatBox from "../../components/ai/AIChatBox";

function AIPage() {

  return (
  <div
className="
min-h-screen
bg-slate-100
dark:bg-slate-950
text-slate-900
dark:text-white
"
>

      <AIToolbar />

      <AIChatBox />

    </div>
  );
}

export default AIPage;