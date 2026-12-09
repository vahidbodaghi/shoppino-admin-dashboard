import { useEffect, useState } from "react";
import { FiBell, FiSave } from "react-icons/fi";

import useFetch from "../../hooks/useFetch";

const defaultNotifications = {
  newOrder: true,
  newUser: true,
  newComment: true,
  newTicket: true,
  lowStock: true,
  emailNotifications: false,
};

const notificationItems = [
  {
    name: "newOrder",
    title: "New Orders",
    description: "Receive notifications when a new order is placed.",
  },
  {
    name: "newUser",
    title: "New Users",
    description: "Receive notifications when a new user registers.",
  },
  {
    name: "newComment",
    title: "New Comments",
    description: "Receive notifications when a new comment is submitted.",
  },
  {
    name: "newTicket",
    title: "Support Tickets",
    description: "Receive notifications when a new support ticket is created.",
  },
  {
    name: "lowStock",
    title: "Low Stock",
    description: "Receive notifications when product stock is low.",
  },
  {
    name: "emailNotifications",
    title: "Email Notifications",
    description: "Enable email notification preferences.",
  },
];

export default function NotificationSettings() {
  const { data, loading, error, sendData } = useFetch("settings/notifications");

  const [notifications, setNotifications] = useState(defaultNotifications);

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (data) {
      setNotifications((prev) => ({
        ...prev,
        ...data,
      }));
    }
  }, [data]);

  const handleChange = (name) => {
    setNotifications((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));

    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setMessage("");

      await sendData("PUT", notifications, "", "settings/notifications");

      setMessage("Notification settings saved successfully.");
    } catch {
      setMessage("Failed to save notification settings.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl bg-white p-6 text-gray-500">
        Loading notification settings...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-[#6425ff]/10 p-3 text-[#6425ff]">
          <FiBell className="size-6" />
        </div>

        <div>
          <h2 className="text-xl font-bold text-gray-900">
            Notification Settings
          </h2>

          <p className="text-sm text-gray-500">
            Manage your notification preferences.
          </p>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          Failed to load notification settings.
        </div>
      )}

      {/* Settings */}
      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
      >
        <div>
          <h3 className="font-semibold text-gray-900">
            Notification Preferences
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Choose which notifications you want to receive.
          </p>
        </div>

        <div className="divide-y divide-gray-100">
          {notificationItems.map((item) => (
            <div
              key={item.name}
              className="flex items-center justify-between gap-4 py-5"
            >
              <div>
                <p className="font-medium text-gray-800">{item.title}</p>

                <p className="mt-1 text-sm text-gray-500">{item.description}</p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={notifications[item.name]}
                onClick={() => handleChange(item.name)}
                className={`group relative flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-[#6425ff]/15 ${
                  notifications[item.name]
                    ? "bg-[#6425ff] shadow-inner shadow-black/10"
                    : "bg-gray-200 hover:bg-gray-300"
                }`}
              >
                <span
                  className={`size-5 rounded-full bg-white shadow-md transition-all duration-300 ease-in-out ${
                    notifications[item.name] ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>

        {/* Message */}
        {message && <p className="text-sm text-gray-600">{message}</p>}

        {/* Save Button */}
        <div className="flex justify-end border-t border-gray-100 pt-5">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-[#6425ff] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#5218e5] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <FiSave className="size-4" />

            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
