import { useEffect, useState } from "react";

import {
  getEvents,
  createEvent,
  deleteEvent
} from "../../services/api";

import CalendarHeader from "../../components/calendar/CalendarHeader";

import EventForm from "../../components/calendar/EventForm";

import MonthlyCalendar from "../../components/calendar/MonthlyCalendar";

import UpcomingEvents from "../../components/calendar/UpcomingEvents";

import EventList from "../../components/calendar/EventList";

function CalendarPage() {

  const [events, setEvents] =
    useState([]);

  /* ================= FETCH EVENTS ================= */

  useEffect(() => {

    fetchEvents();

  }, []);

  const fetchEvents = async () => {

    try {

      const res =
        await getEvents();

      setEvents(res.data);

    } catch (error) {

      console.log(error);
    }
  };

  /* ================= CREATE EVENT ================= */

  const addEvent =
    async (event) => {

      try {

        await createEvent(event);

        fetchEvents();

      } catch (error) {

        console.log(error);
      }
    };

  /* ================= DELETE EVENT ================= */

  const handleDeleteEvent =
    async (id) => {

      try {

        await deleteEvent(id);

        fetchEvents();

      } catch (error) {

        console.log(error);
      }
    };

  return (


      <div className="min-h-screen bg-slate-100 dark:bg-slate-950 dark:text-white">

      <CalendarHeader />

      <div
        className="
          grid
          lg:grid-cols-2
          gap-6
          mb-10
        "
      >

        <EventForm
          addEvent={addEvent}
        />

        <MonthlyCalendar
          events={events}
        />

      </div>

      <div
        className="
          grid
          lg:grid-cols-2
          gap-6
        "
      >

        <EventList
          events={events}
          deleteEvent={
            handleDeleteEvent
          }
        />

        <UpcomingEvents
          events={events}
        />

      </div>

    </div>
  );
}

export default CalendarPage;