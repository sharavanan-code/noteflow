import { FaRobot } from "react-icons/fa";

function FloatingAIButton() {

  return (
    <button
      className="
        fixed
        bottom-8
        right-8
        bg-indigo-600
        text-white
        p-5
        rounded-full
        shadow-2xl
        hover:scale-110
        transition-all
        z-50
      "
    >
      <FaRobot size={28} />
    </button>
  );
}

export default FloatingAIButton;