import axios from "axios";

const API = axios.create({

  baseURL: "http://localhost:8080/api"

});

/* ================= NOTES ================= */

export const getNotes = () =>
  API.get("/notes");

export const createNote = (note) =>
  API.post("/notes", note);

export const updateNote = (id, note) =>
  API.put(`/notes/${id}`, note);

export const deleteNote = (id) =>
  API.delete(`/notes/${id}`);

/* ================= TASKS ================= */

export const getTasks = () =>
  API.get("/tasks");

export const createTask = (task) =>
  API.post("/tasks", task);

export const updateTask = (id, task) =>
  API.put(`/tasks/${id}`, task);

export const deleteTask = (id) =>
  API.delete(`/tasks/${id}`);

/* ================= DASHBOARD ================= */

export const getDashboardStats = () =>
  API.get("/dashboard/stats");

/* ================= AI ================= */

export const askAI = (prompt) =>
  API.post("/ai/ask", {
    prompt
  });

/* ================= REPORTS ================= */

export const getDailyReport = () =>
  API.get("/reports/daily");




/* ================= NOTIFICATIONS ================= */

export const getNotifications = () =>
  API.get("/notifications");


export const getEvents = () =>
  API.get("/events");

export const createEvent = (event) =>
  API.post("/events", event);

export const updateEvent = (id, event) =>
  API.put(`/events/${id}`, event);

export const deleteEvent = (id) =>
  API.delete(`/events/${id}`);



/* ================= SETTINGS ================= */

export const saveSettings = (settings) =>
  API.post("/settings", settings);

export const getSettings = () =>
  API.get("/settings");

/* ================= FILE UPLOAD ================= */

export const uploadFile = (formData) =>

  API.post(

    "/files/upload",

    formData,

    {
      headers: {
        "Content-Type":
          "multipart/form-data"
      }
    }
  );