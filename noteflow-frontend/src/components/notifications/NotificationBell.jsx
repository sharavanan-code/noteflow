import { useEffect, useState } from "react";

import {
  getNotifications
} from "../../services/api";

function NotificationBell() {

  const [notifications, setNotifications] =
    useState([]);

  useEffect(() => {

    fetchNotifications();

  }, []);

  const fetchNotifications =
    async () => {

      try {

        const res =
          await getNotifications();

        setNotifications(
          res.data
        );

      } catch (error) {

        console.log(error);
      }
    };

  return (

    <div className="relative">

      <button
        className="
          text-2xl
          relative
        "
      >
        🔔

        <span
          className="
            absolute
            -top-2
            -right-2
            bg-red-500
            text-white
            text-xs
            px-2
            rounded-full
          "
        >

          {notifications.length}

        </span>

      </button>

    </div>
  );
}

export default NotificationBell;
