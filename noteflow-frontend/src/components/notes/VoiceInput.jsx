import SpeechRecognition, {
  useSpeechRecognition
} from "react-speech-recognition";

function VoiceInput({ setContent }) {

  const {
    transcript,
    listening,
    resetTranscript
  } = useSpeechRecognition();

  const startListening = () => {
    resetTranscript();

    SpeechRecognition.startListening({
      continuous: true
    });
  };

  const stopListening = () => {
    SpeechRecognition.stopListening();

    setContent((prev) => prev + transcript);
  };

  return (
    <div className="flex gap-4 mt-4">

      <button
        onClick={startListening}
        className="bg-green-500 text-white px-4 py-2 rounded-xl"
      >
        🎤 Start
      </button>

      <button
        onClick={stopListening}
        className="bg-red-500 text-white px-4 py-2 rounded-xl"
      >
        Stop
      </button>

      <p className="font-semibold">
        {listening ? "Listening..." : "Stopped"}
      </p>

    </div>
  );
}

export default VoiceInput;