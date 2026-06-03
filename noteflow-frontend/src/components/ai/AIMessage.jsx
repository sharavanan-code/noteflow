import ReactMarkdown from "react-markdown";

function AIMessage({ role, content }) {

  const isUser = role === "user";

  return (
    <div
      className={`
        flex
        ${isUser ? "justify-end" : "justify-start"}
        mb-4
      `}
    >

      <div
className={`
max-w-2xl
p-4
rounded-3xl
shadow-lg
${
isUser
? "bg-indigo-600 text-white"
: "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white"
}
`}
>

        <ReactMarkdown>
          {content}
        </ReactMarkdown>

      </div>

    </div>
  );
}

export default AIMessage;