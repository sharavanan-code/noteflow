import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import MainLayout from "../../components/layout/MainLayout";

import DashboardPage from "../../pages/Dashboard/DashboardPage";
import NotesPage from "../../pages/Notes/NotesPage";
import TasksPage from "../../pages/Tasks/TasksPage";
import CalendarPage from "../../pages/Calendar/CalendarPage";
import FocusPage from "../../pages/Focus/FocusPage";
import AIPage from "../../pages/AI/AIPage";
import SettingsPage from "../../pages/Settings/SettingsPage";

function AppRouter() {

  return (
    <BrowserRouter>

      <MainLayout>

        <Routes>

          <Route path="/" element={<DashboardPage />} />

          <Route path="/notes" element={<NotesPage />} />

          <Route path="/tasks" element={<TasksPage />} />

          <Route path="/calendar" element={<CalendarPage />} />

          <Route path="/focus" element={<FocusPage />} />

          <Route path="/ai" element={<AIPage />} />

          <Route path="/settings" element={<SettingsPage />} />

        </Routes>

      </MainLayout>

    </BrowserRouter>
  );
}

export default AppRouter;