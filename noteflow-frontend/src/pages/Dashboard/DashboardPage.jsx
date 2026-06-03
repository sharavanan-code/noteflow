import { useEffect, useState } from "react";

import {
  getDashboardStats
} from "../../services/api";

import StatsCard from "../../components/dashboard/StatsCard";
import RecentNotes from "../../components/dashboard/RecentNotes";
import CalendarWidget from "../../components/dashboard/CalendarWidget";
import AIWidget from "../../components/dashboard/AIWidget";
import FocusWidget from "../../components/dashboard/FocusWidget";

function DashboardPage() {

  const [stats, setStats] = useState(null);

  useEffect(() => {

    fetchStats();

  }, []);

  const fetchStats = async () => {

    try {

      const res =
        await getDashboardStats();

      setStats(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  return (

    <div className="min-h-screen bg-slate-100 dark:bg-[#0f172a] dark:text-gray-100">

      <div className="grid md:grid-cols-4 gap-6 mb-8">

        <StatsCard
          title="Notes"
          value={stats?.notes || 0}
          color="bg-gradient-to-r from-blue-500 to-indigo-600"
        />

        <StatsCard
          title="Tasks"
          value={stats?.tasks || 0}
          color="bg-gradient-to-r from-pink-500 to-rose-500"
        />

        <StatsCard
          title="Focus Hours"
          value={stats?.focusHours || 0}
          color="bg-gradient-to-r from-green-500 to-emerald-600"
        />

        <StatsCard
          title="Completed"
          value={`${stats?.productivity || 0}%`}
          color="bg-gradient-to-r from-purple-500 to-indigo-600"
        />

      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">

        <RecentNotes />

        <CalendarWidget />

      </div>

      <div className="grid lg:grid-cols-2 gap-6">

        <AIWidget />

        <FocusWidget />

      </div>

    </div>
  );
}

export default DashboardPage;