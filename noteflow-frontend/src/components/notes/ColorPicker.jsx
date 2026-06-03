const colors = [
  "bg-yellow-100 dark:bg-yellow-900/40",
  "bg-pink-100 dark:bg-pink-900/40",
  "bg-purple-100 dark:bg-purple-900/40",
  "bg-blue-100 dark:bg-blue-900/40",
  "bg-green-100 dark:bg-green-900/40",
];
function ColorPicker({ selectedColor, setSelectedColor }) {

  return (
    <div className="flex gap-3 mt-4">

      {colors.map((color) => (

        <div
          key={color}
          onClick={() => setSelectedColor(color)}
          className={`
            w-10 h-10 rounded-full cursor-pointer border-4
            ${color}
           ${selectedColor === color
  ? "border-black dark:border-white"
  : "border-white dark:border-slate-700"
}
          `}
        />

      ))}

    </div>
  );
}

export default ColorPicker;