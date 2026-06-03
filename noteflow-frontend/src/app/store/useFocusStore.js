import { create } from "zustand";

let timerInterval = null;

const useFocusStore = create((set, get) => ({

  timeLeft: 0,

  isRunning: false,

  sessionName: "Deep Work",

  setSessionName: (name) =>
    set({ sessionName: name }),

  startTimer: (totalSeconds) => {

    if (totalSeconds && get().timeLeft <= 0) {

      set({
        timeLeft: totalSeconds
      });

    }

    set({ isRunning: true });

    if (timerInterval) return;

    timerInterval = setInterval(() => {

      const current =
        get().timeLeft;

      if (current <= 1) {

        clearInterval(timerInterval);

        timerInterval = null;

        set({
          timeLeft: 0,
          isRunning: false
        });

        const audio =
          new Audio("/alarm.mp3");

        audio.play();

        return;
      }

      set({
        timeLeft: current - 1
      });

    }, 1000);

  },

  pauseTimer: () => {

    clearInterval(timerInterval);

    timerInterval = null;

    set({
      isRunning: false
    });

  },

  resetTimer: () => {

    clearInterval(timerInterval);

    timerInterval = null;

    set({
      timeLeft: 0,
      isRunning: false
    });

  }

}));

export default useFocusStore;