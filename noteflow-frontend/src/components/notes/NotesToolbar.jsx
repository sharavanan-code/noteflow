function NotesToolbar({ search, setSearch }) {

  return (
    <div className="
bg-white
dark:bg-slate-700
text-slate-900
dark:text-white
shadow-md
rounded-2xl
p-4
w-full
">

      <input
        type="text"
        placeholder="Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="bg-white shadow-md rounded-2xl p-4 w-full"
      />

    </div>
  );
}

export default NotesToolbar;