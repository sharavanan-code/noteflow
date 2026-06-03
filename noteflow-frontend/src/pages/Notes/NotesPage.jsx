import { useEffect, useState } from "react";

import {
  getNotes,
  createNote,
  deleteNote as deleteNoteAPI,
  askAI,
  uploadFile
} from "../../services/api";

import NoteEditor from "../../components/notes/NoteEditor";
import NoteCard from "../../components/notes/NoteCard";
import NotesToolbar from "../../components/notes/NotesToolbar";
import ColorPicker from "../../components/notes/ColorPicker";
import VoiceInput from "../../components/notes/VoiceInput";

function NotesPage() {

  const [notes, setNotes] = useState([]);

  const [title, setTitle] = useState("");

  const [content, setContent] = useState("");

  const [search, setSearch] = useState("");

  const [selectedColor, setSelectedColor] =
    useState("bg-yellow-200");

  const [imageUrl, setImageUrl] =
    useState("");

  const [aiResponse, setAiResponse] =
    useState("");

  const [loadingAI, setLoadingAI] =
    useState(false);

  /* ================= FETCH NOTES ================= */

  useEffect(() => {

    fetchNotes();

  }, []);

  const fetchNotes = async () => {

    try {

      const res =
        await getNotes();

      setNotes(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  /* ================= AI ================= */

  const handleAskAI =
    async () => {

      try {

        setLoadingAI(true);

        const res =
          await askAI(

            `Summarize this note professionally:

            ${content}`
          );

        setAiResponse(
          res.data.response
        );

      } catch (error) {

        console.log(error);

      } finally {

        setLoadingAI(false);
      }
    };

  /* ================= IMAGE UPLOAD ================= */

  const handleImageUpload =
    async (e) => {

      try {

        const file =
          e.target.files[0];

        const formData =
          new FormData();

        formData.append(
          "file",
          file
        );

        const res =
          await uploadFile(
            formData
          );

        setImageUrl(
          res.data.url
        );

      } catch (error) {

        console.log(error);
      }
    };

  /* ================= CREATE NOTE ================= */

  const handleCreateNote =
    async () => {

      try {

        const newNote = {

          title,

          content,

          color: selectedColor,

          pinned: false,

          imageUrl
        };

        await createNote(newNote);

        fetchNotes();

        setTitle("");

        setContent("");

        setImageUrl("");

        setAiResponse("");

      } catch (error) {

        console.log(error);
      }
    };

  /* ================= DELETE NOTE ================= */

  const deleteNote = async (id) => {

    try {

      await deleteNoteAPI(id);

      fetchNotes();

    } catch (error) {

      console.log(error);
    }
  };

  /* ================= PIN NOTE ================= */

  const togglePin = (id) => {

    setNotes(

      notes.map((note) =>

        note.id === id

          ? {
              ...note,
              pinned: !note.pinned
            }

          : note
      )
    );
  };

  /* ================= SEARCH ================= */

  const filteredNotes = notes.filter(

    (note) =>

      note.title
        ?.toLowerCase()
        .includes(
          search.toLowerCase()
        )
  );

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-[#0f172a] dark:text-gray-100">

      <NotesToolbar
        search={search}
        setSearch={setSearch}
      />

  <div
  className="
    bg-white
    dark:bg-slate-800
    rounded-3xl
    p-6
    shadow-xl
    mb-10
    text-slate-900
    dark:text-white
  "
>

        

        <input
          type="text"
          placeholder="Note title..."
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }
          className="
            w-full
            p-4
            rounded-2xl
            border
            mb-5
          "
        />

        <NoteEditor
          content={content}
          setContent={setContent}
        />

        {/* AI BUTTON */}

        <button
          onClick={handleAskAI}
          className="
            mt-5
            bg-purple-600
            text-white
            px-5
            py-3
            rounded-2xl
          "
        >

          {loadingAI
            ? "AI Thinking..."
            : "✨ AI Summarize"}

        </button>

        {/* AI RESPONSE */}

        {aiResponse && (

          <div
            className="
              mt-5
             bg-purple-100 dark:bg-purple-900/40
              p-5
              rounded-2xl
            "
          >

            <h3
              className="
                font-bold
                mb-2
              "
            >

              AI Summary

            </h3>

            <p>

              {aiResponse}

            </p>

          </div>

        )}

        <ColorPicker
          selectedColor={selectedColor}
          setSelectedColor={setSelectedColor}
        />

        <VoiceInput
          setContent={setContent}
        />

        {/* FILE UPLOAD */}

        <input
          type="file"
          onChange={handleImageUpload}
          className="
mt-5
border
border-slate-300
dark:border-slate-600
bg-white
dark:bg-slate-700
text-slate-900
dark:text-white
p-3
rounded-2xl
w-full
"
          
        />

        {/* IMAGE PREVIEW */}

        {imageUrl && (

          <img
            src={imageUrl}
            alt="preview"
            className="
              mt-5
              rounded-2xl
              w-60
              shadow-lg
            "
          />

        )}

        <button
          onClick={handleCreateNote}
          className="
            mt-6
            bg-indigo-600
            text-white
            px-6
            py-3
            rounded-2xl
          "
        >

          Add Note

        </button>

      </div>

      <div
        className="
          grid
          md:grid-cols-2
          lg:grid-cols-3
          gap-6
        "
      >

        {filteredNotes.map((note) => (

          <NoteCard
            key={note.id}
            note={note}
            deleteNote={deleteNote}
            togglePin={togglePin}
          />

        ))}

      </div>

    </div>
  );
}

export default NotesPage;