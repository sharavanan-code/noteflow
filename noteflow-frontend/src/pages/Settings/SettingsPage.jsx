import { useEffect, useState } from "react";

function SettingsPage() {

  const [name, setName] =
    useState("Sharavanan");

  const [email, setEmail] =
    useState("sharavanan@gmail.com");

  const [theme, setTheme] =
    useState("Light");

  const [notifications, setNotifications] =
    useState(true);

  const [bio, setBio] =
    useState(
      "Full Stack Developer • MERN • Spring Boot"
    );

  /* ================= LOAD SAVED THEME ================= */

  useEffect(() => {

    const savedTheme =
      localStorage.getItem("theme") || "Light";

    setTheme(savedTheme);

    if (savedTheme === "Dark") {

      document.documentElement.classList.add("dark");

    } else {

      document.documentElement.classList.remove("dark");

    }

  }, []);

  /* ================= THEME CHANGE ================= */

  const handleThemeChange = (e) => {

    const selectedTheme =
      e.target.value;

    setTheme(selectedTheme);

    localStorage.setItem(
      "theme",
      selectedTheme
    );

    document.documentElement.classList.toggle(
      "dark",
      selectedTheme === "Dark"
    );
  };

  /* ================= SAVE SETTINGS ================= */

  const handleSave = () => {

    alert("Settings Saved ✅");
  };

  return (

    <div className="min-h-screen bg-gray-100 dark:bg-[#0f172a] dark:text-gray-100">

      <div className="mb-8">

        <h1 className="text-4xl font-bold">
          Settings
        </h1>

        <p className="text-gray-500 dark:text-gray-300 mt-2">
          Manage your profile and preferences
        </p>

      </div>

      <div className="grid lg:grid-cols-2 gap-8">

        {/* PROFILE CARD */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            rounded-3xl
            p-8
            shadow-xl
          "
        >

          <div className="flex items-center gap-5 mb-8">

            <div
              className="
                w-20
                h-20
                rounded-full
                bg-indigo-600
                flex
                items-center
                justify-center
                text-white
                text-3xl
                font-bold
              "
            >
              S
            </div>

            <div>

              <h2 className="text-2xl font-bold">
                {name}
              </h2>

              <p className="text-gray-500 dark:text-gray-300">
                Full Stack Developer
              </p>

            </div>

          </div>

          <div className="space-y-6">

            <div>

              <label className="font-semibold">
                Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                className="
                  w-full
                  p-4
                  rounded-2xl
                  border
                  mt-2
                  bg-white
                  dark:bg-slate-700
                  dark:border-slate-600
                "
              />

            </div>

            <div>

              <label className="font-semibold">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="
                  w-full
                  p-4
                  rounded-2xl
                  border
                  mt-2
                  bg-white
                  dark:bg-slate-700
                  dark:border-slate-600
                "
              />

            </div>

            <div>

              <label className="font-semibold">
                Bio
              </label>

              <textarea
                rows="4"
                value={bio}
                onChange={(e) =>
                  setBio(e.target.value)
                }
                className="
                  w-full
                  p-4
                  rounded-2xl
                  border
                  mt-2
                  bg-white
                  dark:bg-slate-700
                  dark:border-slate-600
                "
              />

            </div>

          </div>

        </div>

        {/* SETTINGS CARD */}

        <div
          className="
            bg-white
            dark:bg-slate-800
            rounded-3xl
            p-8
            shadow-xl
          "
        >

          <h2 className="text-2xl font-bold mb-8">
            Preferences
          </h2>

          <div className="space-y-8">

            {/* THEME */}

            <div>

              <label className="font-semibold">
                Theme
              </label>

              <select
                value={theme}
                onChange={handleThemeChange}
                className="
                  w-full
                  p-4
                  rounded-2xl
                  border
                  mt-2
                  bg-white
                  dark:bg-slate-700
                  dark:border-slate-600
                "
              >

                <option>
                  Light
                </option>

                <option>
                  Dark
                </option>

              </select>

            </div>

            {/* NOTIFICATIONS */}

            <div
              className="
                flex
                justify-between
                items-center
                bg-indigo-50
                dark:bg-slate-700
                p-5
                rounded-2xl
              "
            >

              <div>

                <h3 className="font-bold">
                  Notifications
                </h3>

                <p className="text-sm text-gray-500 dark:text-gray-300">
                  Enable reminders and alerts
                </p>

              </div>

              <button
                onClick={() =>
                  setNotifications(
                    !notifications
                  )
                }
                className={`
                  px-5
                  py-2
                  rounded-xl
                  text-white
                  ${
                    notifications
                      ? "bg-green-500"
                      : "bg-gray-400"
                  }
                `}
              >

                {notifications
                  ? "ON"
                  : "OFF"}

              </button>

            </div>

            {/* AI */}

            <div
              className="
                bg-gradient-to-r
                from-indigo-500
                to-purple-600
                rounded-3xl
                p-6
                text-white
              "
            >

              <h3 className="text-2xl font-bold">
                NoteFlow AI
              </h3>

              <p className="mt-3 opacity-90">
                AI Assistant Connected ✅
              </p>

            </div>

            {/* SAVE */}

            <button
              onClick={handleSave}
              className="
                w-full
                bg-indigo-600
                hover:bg-indigo-700
                transition-all
                text-white
                py-4
                rounded-2xl
                font-bold
              "
            >
              Save Changes
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default SettingsPage;