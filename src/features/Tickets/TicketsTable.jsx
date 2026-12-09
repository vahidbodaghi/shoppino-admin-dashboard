
import { useState } from "react";
import { Link } from "react-router";

import Table from "../../components/DataTable/Table";
import TableRow from "../../components/DataTable/components/TableRow";
import TableHead from "../../components/DataTable/components/TableHead";
import TableBody from "../../components/DataTable/components/TableBody";
import TableCell from "../../components/DataTable/components/TableCell";
import TablePagination from "../../components/DataTable/components/TablePagination";

import useFetch from "../../hooks/useFetch";

export default function TicketsTable() {
  const {
    data: ticketsData,
    loading,
    error,
  } = useFetch("tickets");

  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 5;

  // Tickets
  const tickets = ticketsData
    ? Object.entries(ticketsData).flatMap(([parentKey, value]) => {
        // Ticket directly inside tickets
        if (value?.subject || value?.title) {
          return [
            {
              ...value,
              firebaseKey: parentKey,
            },
          ];
        }

        // Tickets inside nested objects
        if (value && typeof value === "object") {
          return Object.entries(value).map(
            ([firebaseKey, ticket]) => ({
              ...ticket,
              firebaseKey,
            })
          );
        }

        return [];
      })
    : [];

  // Pagination
  const totalPages = Math.ceil(tickets.length / pageSize);

  const startIndex = (currentPage - 1) * pageSize;

  const currentTickets = tickets.slice(
    startIndex,
    startIndex + pageSize
  );

  // Status style
  const getStatusStyle = (status) => {
    const styles = {
      Open: "bg-blue-100 text-blue-700",
      "In Progress": "bg-purple-100 text-purple-700",
      Pending: "bg-yellow-100 text-yellow-700",
      Resolved: "bg-green-100 text-green-700",
      Closed: "bg-gray-100 text-gray-600",
    };

    return styles[status] || "bg-gray-100 text-gray-600";
  };

  // Priority style
  const getPriorityStyle = (priority) => {
    const styles = {
      Urgent: "bg-red-100 text-red-700",
      High: "bg-orange-100 text-orange-700",
      Medium: "bg-yellow-100 text-yellow-700",
      Low: "bg-green-100 text-green-700",
    };

    return styles[priority] || "bg-gray-100 text-gray-600";
  };

  if (loading) {
    return <p className="p-6">Loading tickets...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  return (
    <Table header={{ title: "Tickets List" }}>
      <TableHead>
        <TableCell>Ticket ID</TableCell>
        <TableCell>Subject</TableCell>
        <TableCell>User</TableCell>
        <TableCell>Category</TableCell>
        <TableCell>Priority</TableCell>
        <TableCell>Status</TableCell>
        <TableCell>Created At</TableCell>
        <TableCell>Assigned To</TableCell>
        <TableCell>Actions</TableCell>
      </TableHead>

      <TableBody>
        {currentTickets.map((ticket, index) => (
          <TableRow key={ticket.firebaseKey}>
            <TableCell>
              #{ticket.id || startIndex + index + 1}
            </TableCell>

            <TableCell>
              <span className="font-medium text-gray-800">
                {ticket.subject || ticket.title || "-"}
              </span>
            </TableCell>

            <TableCell>{ticket.user || ticket.userName || "-"}</TableCell>

            <TableCell>{ticket.category || "-"}</TableCell>

            <TableCell>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${getPriorityStyle(
                  ticket.priority
                )}`}
              >
                {ticket.priority || "-"}
              </span>
            </TableCell>

            <TableCell>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                  ticket.status
                )}`}
              >
                {ticket.status || "-"}
              </span>
            </TableCell>

            <TableCell>{ticket.createdAt || "-"}</TableCell>

            <TableCell>{ticket.assignedTo || "-"}</TableCell>

            <TableCell>
              <Link
                to={`/tickets/${ticket.firebaseKey}`}
                className="font-medium text-[#6425ff] transition hover:text-[#4d16d6] hover:underline"
              >
                View
              </Link>
            </TableCell>
          </TableRow>
        ))}

        {tickets.length === 0 && (
          <TableRow>
            <TableCell>No tickets found</TableCell>
          </TableRow>
        )}

        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </TableBody>
    </Table>
  );
}
