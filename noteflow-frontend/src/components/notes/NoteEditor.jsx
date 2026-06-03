import ReactQuill, { Quill } from "react-quill";
import "react-quill/dist/quill.snow.css";
import "../../styles/quill-dark.css";

/* SIZE WHITELIST */

const Size = Quill.import("formats/size");

Size.whitelist = [
  "12px",
  "14px",
  "16px",
  "18px",
  "20px",
  "24px",
  "32px"
];

Quill.register(Size, true);

function NoteEditor({
  content,
  setContent
}) {

  const modules = {

    toolbar: [

      [{ font: [] }],

      [{
        size: [
          "12px",
          "14px",
          "16px",
          "18px",
          "20px",
          "24px",
          "32px"
        ]
      }],

      [{ header: [1, 2, 3, false] }],

      ["bold", "italic", "underline", "strike"],

      [{ color: [] }, { background: [] }],

      [{ align: [] }],

      [{ list: "ordered" }, { list: "bullet" }],

      ["blockquote", "code-block"],

      ["link", "image"],

      ["clean"]

    ]

  };

  const formats = [

    "font",
    "size",

    "header",

    "bold",
    "italic",
    "underline",
    "strike",

    "color",
    "background",

    "align",

    "list",
    "bullet",

    "blockquote",
    "code-block",

    "link",
    "image"
  ];

  return (

 <div
className="
bg-white
dark:bg-slate-800
rounded-3xl
shadow-xl
overflow-hidden
border
border-slate-200
dark:border-slate-700
text-slate-900
dark:text-white
"
>

      {/* HEADER */}

      <div
        className="
          px-6
          py-4
          border-b
        bg-gray-50 dark:bg-slate-700
        "
      >

        <h2 className="text-2xl font-bold">
          Rich Note Editor
        </h2>

        <p className="text-gray-500 text-sm mt-1">
          Professional writing workspace
        </p>

      </div>

      {/* EDITOR */}

      <div className="p-4">

        <ReactQuill
          theme="snow"
          value={content}
          onChange={setContent}
          modules={modules}
          formats={formats}
          className="h-96 mb-14"
        />

      </div>

      {/* FOOTER */}

      <div
        className="
          px-6
          py-4
          border-t
         bg-gray-50 dark:bg-slate-700
          flex
          justify-between
          items-center
        "
      >

        <p className="text-sm text-gray-500 dark:text-gray-300">
          Supports font size, colors, images & formatting
        </p>

        <div className="flex gap-2">

          <span
            className="
              bg-indigo-100
              text-indigo-600
              px-3
              py-1
              rounded-full
              text-xs
            "
          >
            Rich Text
          </span>

          <span
            className="
              bg-pink-100
              text-pink-600
              px-3
              py-1
              rounded-full
              text-xs
            "
          >
            Images
          </span>

        </div>

      </div>

    </div>
  );
}

export default NoteEditor;