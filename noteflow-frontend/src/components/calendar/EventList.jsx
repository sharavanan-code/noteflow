import EventCard from "./EventCard";

function EventList({ events, deleteEvent }) {

  return (
    <div className="grid md:grid-cols-2 gap-6">

      {events.map((event) => (

        <EventCard
          key={event.id}
          event={event}
          deleteEvent={deleteEvent}
        />

      ))}

    </div>
  );
}

export default EventList;