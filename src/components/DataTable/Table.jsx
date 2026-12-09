import { useState } from "react";
import TableHeader from "./components/TableHeader";
import TablePagination from "./components/TablePagination";

export default function Table({
  header = { title: "List" },
  children,
  totalItems = 0,
  pageSize = 5,
}) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(totalItems / pageSize);

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="mt-15 min-w-full rounded-2xl border border-gray-400 bg-white shadow-2xl">
      <TableHeader header={header} />

      {children}

      {totalPages > 0 && (
        <TablePagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}