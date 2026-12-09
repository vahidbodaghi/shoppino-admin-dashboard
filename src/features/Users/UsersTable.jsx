
import { useState } from "react";
import { useNavigate } from "react-router";

import Table from "../../components/DataTable/Table";
import TableRow from "../../components/DataTable/components/TableRow";
import TableHead from "../../components/DataTable/components/TableHead";
import TableBody from "../../components/DataTable/components/TableBody";
import TableCell from "../../components/DataTable/components/TableCell";
import TablePagination from "../../components/DataTable/components/TablePagination";

import PageButton from "../../components/common/Button/Button";
import SectionTitle from "../../components/common/SectionTitle";
import useFetch from "../../hooks/useFetch";

export default function UsersTable() {
  const navigate = useNavigate();

  const {
    data: usersData,
    loading,
    error,
  } = useFetch("users");

  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 5;

  // Users
  const users = usersData
    ? Object.entries(usersData).map(([firebaseKey, user]) => ({
        ...user,
        firebaseKey,
      }))
    : [];

  // Pagination
  const totalPages = Math.ceil(users.length / pageSize);

  const startIndex = (currentPage - 1) * pageSize;

  const currentUsers = users.slice(
    startIndex,
    startIndex + pageSize
  );

  if (loading) {
    return <p className="p-6">Loading users...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  return (
    <>
      <SectionTitle title="Users" />

      <Table
        header={{
          title: "Users List",
          Buttons: () => (
            <PageButton to="/users/add">
              Add User
            </PageButton>
          ),
        }}
      >
        <TableHead>
          <TableCell>ID</TableCell>
          <TableCell>Image</TableCell>
          <TableCell>User</TableCell>
          <TableCell>Email</TableCell>
          <TableCell>Role</TableCell>
          <TableCell>Tickets</TableCell>
          <TableCell>Comments</TableCell>
          <TableCell>Actions</TableCell>
        </TableHead>

        <TableBody>
          {currentUsers.map((user, index) => (
            <TableRow key={user.firebaseKey}>
              {/* User ID */}
              <TableCell>
                {user.id || startIndex + index + 1}
              </TableCell>

              {/* User */}
              <TableCell>
                <div className="flex items-center gap-3">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-sm text-gray-500">
                      {user.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>
                  )}

                  <span className="font-medium text-[#25213b]">
                    {user.name || "-"}
                  </span>
                </div>
              </TableCell>

              {/* Email */}
              <TableCell>{user.email || "-"}</TableCell>

              {/* Role */}
              <TableCell>{user.role || "User"}</TableCell>

              {/* Tickets */}
              <TableCell>
                <button
                  type="button"
                  className="text-[#6425ff] hover:underline"
                  onClick={() =>
                    navigate(`/users/${user.firebaseKey}/tickets`)
                  }
                >
                  View Tickets
                </button>
              </TableCell>

              {/* Comments */}
              <TableCell>
                <button
                  type="button"
                  className="text-[#6425ff] hover:underline"
                  onClick={() =>
                    navigate(`/users/${user.firebaseKey}/comments`)
                  }
                >
                  View Comments
                </button>
              </TableCell>

              {/* Actions */}
              <TableCell>
                <button
                  type="button"
                  className="text-[#6425ff] hover:underline"
                  onClick={() =>
                    navigate(`/users/edit/${user.firebaseKey}`)
                  }
                >
                  Edit
                </button>
              </TableCell>
            </TableRow>
          ))}

          {users.length === 0 && (
            <TableRow>
              <TableCell>No users found</TableCell>
            </TableRow>
          )}

          <TablePagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </TableBody>
      </Table>
    </>
  );
}
