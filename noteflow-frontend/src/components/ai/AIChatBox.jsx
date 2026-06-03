import { useState } from "react";

import {
  askAI
} from "../../services/api";

import AIMessage from "./AIMessage";
import AISuggestions from "./AISuggestions";

function AIChatBox() {

  const [messages, setMessages] =
    useState([
      {
        role: "assistant",
        content:
          "👋 Hello! I'm your AI productivity assistant."
      }
    ]);

  const [input, setInput] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  /* ================= SEND MESSAGE ================= */

  const sendMessage =
    async (text) => {

      const finalMessage =
        text || input;

      if (!finalMessage.trim())
        return;

      const userMessage = {

        role: "user",

        content: finalMessage
      };

      /* ADD USER MESSAGE */

      setMessages((prev) => [

        ...prev,

        userMessage

      ]);

      setInput("");

      setLoading(true);

      try {

        /* CALL BACKEND AI */

        const res =
          await askAI(finalMessage);

        const aiReply = {

          role: "assistant",

          content:
            res.data.response ||
            res.data
        };

        /* ADD AI RESPONSE */

        setMessages((prev) => [

          ...prev,

          aiReply

        ]);

      } catch (error) {

        console.log(error);

        setMessages((prev) => [

          ...prev,

          {
            role: "assistant",

            content:
              "❌ AI server error."
          }

        ]);
      }

      setLoading(false);
    };

  return (

  <div
  className="
bg-white
dark:bg-slate-900
rounded-3xl
p-6
shadow-xl
border
border-slate-200
dark:border-slate-800
"
>

      <AISuggestions
        sendSuggestion={
          sendMessage
        }
      />

      {/* CHAT AREA */}

      <div
        className="
          h-[500px]
          overflow-y-auto
          mb-6
          space-y-4
        "
      >

        {messages.map((msg, index) => (

          <AIMessage
            key={index}
            role={msg.role}
            content={msg.content}
          />

        ))}

        {loading && (

          <AIMessage
            role="assistant"
            content="⏳ Thinking..."
          />

        )}

      </div>

      {/* INPUT AREA */}

      <div className="flex gap-4">

        <input
          type="text"
          placeholder="Ask AI anything..."
          value={input}
          onChange={(e) =>
            setInput(
              e.target.value
            )
          }
          onKeyDown={(e) => {

            if (e.key === "Enter") {

              sendMessage();
            }
          }}
          className="
flex-1
p-4
rounded-2xl
border
border-slate-300
dark:border-slate-700
bg-white
dark:bg-slate-800
text-slate-900
dark:text-white
placeholder:text-slate-400
"
        />

        <button
          onClick={() =>
            sendMessage()
          }
          className="
            bg-indigo-600
            text-white
            px-6
            rounded-2xl
          "
        >

          Send

        </button>

      </div>

    </div>
  );
}

export default AIChatBox;