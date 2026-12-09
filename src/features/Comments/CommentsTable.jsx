
import { useMemo, useState } from "react";
import { Link } from "react-router";

import {
  FiSearch,
  FiEye,
  FiCheck,
  FiX,
  FiTrash2,
} from "react-icons/fi";

import Table from "../../components/DataTable/Table";
import TableRow from "../../components/DataTable/components/TableRow";
import TableHead from "../../components/DataTable/components/TableHead";
import TableBody from "../../components/DataTable/components/TableBody";
import TableCell from "../../components/DataTable/components/TableCell";
import TablePagination from "../../components/DataTable/components/TablePagination";

import useFetch from "../../hooks/useFetch";

export default function CommentsTable() {
  const {
    data: commentsData,
    loading,
    error,
    sendData,
  } = useFetch("comments");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 5;

  // Comments from Firebase
  const comments = commentsData
    ? Object.entries(commentsData).flatMap(([parentKey, value]) => {
        // Comment directly inside comments
        if (value?.comment || value?.text) {
          return [
            {
              ...value,
              firebaseKey: parentKey,
              firebasePath: "comments",
            },
          ];
        }

        // Nested comments
        if (value && typeof value === "object") {
          return Object.entries(value).map(
            ([firebaseKey, comment]) => ({
              ...comment,
              firebaseKey,
              firebasePath: `comments/${parentKey}`,
            })
          );
        }

        return [];
      })
    : [];

  // Search and filter
  const filteredComments = useMemo(() => {
    return comments.filter((comment) => {
      const user = String(comment.user || comment.userName || "");
      const product = String(comment.product || "");
      const text = String(comment.comment || comment.text || "");

      const matchesSearch =
        user.toLowerCase().includes(search.toLowerCase()) ||
        product.toLowerCase().includes(search.toLowerCase()) ||
        text.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        comment.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [comments, search, statusFilter]);

  const totalPages = Math.ceil(
    filteredComments.length / pageSize
  );

  const currentComments = filteredComments.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // Update comment status in Firebase
  const changeStatus = async (comment, status) => {
    try {
      await sendData(
        "PATCH",
        { status },
        comment.firebaseKey,
        comment.firebasePath
      );
    } catch (error) {
      console.error("Failed to update comment:", error);
    }
  };

  // Delete comment from Firebase
  const deleteComment = async (comment) => {
    try {
      await sendData(
        "DELETE",
        null,
        comment.firebaseKey,
        comment.firebasePath
      );
    } catch (error) {
      console.error("Failed to delete comment:", error);
    }
  };

  const statusStyle = {
    Approved: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Reported: "bg-red-100 text-red-700",
    Rejected: "bg-gray-100 text-gray-600",
  };

  if (loading) {
    return <p className="p-6">Loading comments...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  return (
    <div className="space-y-5">
      {/* Search and Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-sm">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />

          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search comments..."
            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-10 pr-4 text-sm outline-none focus:border-[#6425ff]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
          className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-[#6425ff]"
        >
          <option value="All">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Reported">Reported</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>

      <Table header={{ title: "Customer Comments" }}>
        <TableHead>
          <TableCell>User</TableCell>
          <TableCell>Product</TableCell>
          <TableCell>Comment</TableCell>
          <TableCell>Rating</TableCell>
          <TableCell>Date</TableCell>
          <TableCell>Status</TableCell>
          <TableCell>Actions</TableCell>
        </TableHead>

        <TableBody>
          {currentComments.map((comment, index) => (
            <TableRow key={comment.firebaseKey}>
              <TableCell>
                <div>
                  <p className="font-medium text-gray-800">
                    {comment.user || comment.userName || "-"}
                  </p>

                  <p className="text-xs text-gray-400">
                    {comment.email || "-"}
                  </p>
                </div>
              </TableCell>

              <TableCell>
                {comment.product || "-"}
              </TableCell>

              <TableCell>
                <p
                  className="w-55 truncate text-gray-600"
                  title={comment.comment || comment.text}
                >
                  {comment.comment || comment.text || "-"}
                </p>
              </TableCell>

              <TableCell>
                <span className="font-medium text-yellow-600">
                  ★ {comment.rating || 0}/5
                </span>
              </TableCell>

              <TableCell>
                {comment.date || comment.createdAt || "-"}
              </TableCell>

              <TableCell>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    statusStyle[comment.status] ||
                    "bg-gray-100 text-gray-600"
                  }`}
                >
                  {comment.status || "Pending"}
                </span>
              </TableCell>

              <TableCell>
                <div className="flex min-w-[160px] items-center justify-center gap-2">
                  {/* View */}
                  <Link
                    to={`/comments/${comment.firebaseKey}`}
                    title="View"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-blue-600 transition hover:bg-blue-50"
                  >
                    <FiEye size={17} />
                  </Link>

                  {/* Approve */}
                  <button
                    type="button"
                    onClick={() =>
                      changeStatus(comment, "Approved")
                    }
                    disabled={comment.status === "Approved"}
                    title="Approve"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-green-600 transition hover:bg-green-50 disabled:cursor-not-allowed disabled:bg-green-50 disabled:text-green-300"
                  >
                    <FiCheck size={17} />
                  </button>

                  {/* Reject */}
                  <button
                    type="button"
                    onClick={() =>
                      changeStatus(comment, "Rejected")
                    }
                    disabled={comment.status === "Rejected"}
                    title="Reject"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-orange-600 transition hover:bg-orange-50 disabled:cursor-not-allowed disabled:bg-orange-50 disabled:text-orange-300"
                  >
                    <FiX size={17} />
                  </button>

                  {/* Delete */}
                  <button
                    type="button"
                    onClick={() => deleteComment(comment)}
                    title="Delete"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-red-600 transition hover:bg-red-50"
                  >
                    <FiTrash2 size={17} />
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}

          {filteredComments.length === 0 && (
            <TableRow>
              <TableCell>No comments found</TableCell>
            </TableRow>
          )}

          <TablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </TableBody>
      </Table>
    </div>
  );
}
