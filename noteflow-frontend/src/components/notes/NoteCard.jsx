import { FaTrash, FaThumbtack } from "react-icons/fa";

function NoteCard({ note, deleteNote, togglePin }) {

  return (
    <div
      className={`
        ${note.color}
        rounded-3xl
        p-5
        shadow-xl
        hover:scale-105
        transition-all
        text-slate-900
      `}
    >

      <div className="flex justify-between items-center mb-4">

        <h2 className="text-2xl font-bold">
          {note.title}
        </h2>

        <button onClick={() => togglePin(note.id)}>

          <FaThumbtack
            className={note.pinned ? "text-black" : "text-gray-400"}
          />

        </button>

      </div>

      <div
        className="prose max-w-none"
        dangerouslySetInnerHTML={{
          __html: note.content
        }}
      />

      {note.image && (

        <img
          src={note.image}
          alt="note"
          className="rounded-2xl mt-4"
        />

      )}

      <button
        onClick={() => deleteNote(note.id)}
        className="mt-5 bg-red-500 text-white px-4 py-2 rounded-xl flex items-center gap-2"
      >
        <FaTrash />

        Delete
      </button>

    </div>
  );
}

export default NoteCard;