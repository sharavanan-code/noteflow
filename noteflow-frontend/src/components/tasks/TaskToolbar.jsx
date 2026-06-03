function TaskToolbar({ search, setSearch }) {

  return (
    <div className="
bg-white
dark:bg-slate-800
text-slate-900
dark:text-white
shadow-md
rounded-2xl
p-4
w-full
">

      <input
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="bg-white shadow-md rounded-2xl p-4 w-full"
      />

    </div>
  );
}

export default TaskToolbar;