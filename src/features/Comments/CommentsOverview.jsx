import {
  FiMessageSquare,
  FiClock,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

import useFetch from "../../hooks/useFetch";

export default function CommentsOverview() {
  const { data: commentsData, loading, error } = useFetch("comments");

  const comments = commentsData
    ? Object.entries(commentsData).flatMap(([parentKey, value]) => {
        // کامنت مستقیماً داخل comments
        if (value?.comment || value?.text) {
          return [value];
        }

        // کامنت‌های داخل ساختار تو در تو
        if (value && typeof value === "object") {
          return Object.values(value).filter(
            (comment) =>
              comment &&
              typeof comment === "object" &&
              (comment.comment || comment.text)
          );
        }

        return [];
      })
    : [];

  const totalComments = comments.length;

  const pendingComments = comments.filter(
    (comment) => comment.status === "Pending"
  ).length;

  const approvedComments = comments.filter(
    (comment) => comment.status === "Approved"
  ).length;

  const reportedComments = comments.filter(
    (comment) => comment.status === "Reported"
  ).length;

  const stats = [
    {
      title: "Total Comments",
      value: totalComments,
      icon: FiMessageSquare,
      color: "#6425ff",
      bg: "#f0eaff",
    },
    {
      title: "Pending",
      value: pendingComments,
      icon: FiClock,
      color: "#d69a00",
      bg: "#fff5db",
    },
    {
      title: "Approved",
      value: approvedComments,
      icon: FiCheckCircle,
      color: "#15966b",
      bg: "#e5faf3",
    },
    {
      title: "Reported",
      value: reportedComments,
      icon: FiAlertCircle,
      color: "#dc4444",
      bg: "#fdecec",
    },
  ];

  if (loading) {
    return (
      <div className="rounded-xl bg-white p-5 text-gray-500">
        Loading comments...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl bg-white p-5 text-red-500">
        Failed to load comments.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">
                  {stat.title}
                </p>

                <h3 className="mt-3 text-2xl font-bold text-gray-800">
                  {stat.value}
                </h3>
              </div>

              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl"
                style={{
                  backgroundColor: stat.bg,
                  color: stat.color,
                }}
              >
                <Icon size={22} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}