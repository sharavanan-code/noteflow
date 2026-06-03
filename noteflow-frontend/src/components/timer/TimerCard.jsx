import { CountdownCircleTimer } from "react-countdown-circle-timer";

function TimerCard({
  isPlaying,
  duration,
  onComplete
}) {

  return (
    <div className="bg-white/70 backdrop-blur-lg rounded-3xl p-10 shadow-2xl text-center">

      <h2 className="text-3xl font-bold mb-10">
        Focus Timer
      </h2>

      <div className="flex justify-center">

        <CountdownCircleTimer
          isPlaying={isPlaying}
          duration={duration}
          colors={["#4F46E5", "#F59E0B", "#EF4444"]}
          colorsTime={[duration, duration / 2, 0]}
          size={250}
          strokeWidth={12}
          onComplete={onComplete}
        >

          {({ remainingTime }) => {

            const hours = Math.floor(remainingTime / 3600);

            const minutes = Math.floor(
              (remainingTime % 3600) / 60
            );

            const seconds = remainingTime % 60;

            return (
              <div className="text-5xl font-bold">

                {String(hours).padStart(2, "0")}:
                {String(minutes).padStart(2, "0")}:
                {String(seconds).padStart(2, "0")}

              </div>
            );
          }}

        </CountdownCircleTimer>

      </div>

    </div>
  );
}

export default TimerCard;