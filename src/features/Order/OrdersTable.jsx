
import { useMemo, useState } from "react";
import { Link } from "react-router";

import {
  FiSearch,
  FiEye,
} from "react-icons/fi";

import Table from "../../components/DataTable/Table";
import TableRow from "../../components/DataTable/components/TableRow";
import TableHead from "../../components/DataTable/components/TableHead";
import TableBody from "../../components/DataTable/components/TableBody";
import TableCell from "../../components/DataTable/components/TableCell";
import TablePagination from "../../components/DataTable/components/TablePagination";

import useFetch from "../../hooks/useFetch";

export default function OrdersTable() {
  const {
    data: ordersData,
    loading,
    error,
  } = useFetch("orders");

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 5;

  // Orders from Firebase
  const orders = ordersData
    ? Object.entries(ordersData).map(([firebaseKey, order]) => ({
        ...order,
        firebaseKey,
      }))
    : [];

  // Search and filter
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const customer = String(
        order.customer?.name || ""
      );

      const email = String(
        order.customer?.email || ""
      );

      const orderId = String(
        order.id || order.firebaseKey
      );

      const matchesSearch =
        customer.toLowerCase().includes(search.toLowerCase()) ||
        email.toLowerCase().includes(search.toLowerCase()) ||
        orderId.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" ||
        order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [orders, search, statusFilter]);

  const totalPages = Math.ceil(
    filteredOrders.length / pageSize
  );

  const currentOrders = filteredOrders.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const statusStyle = {
    Pending: "bg-yellow-100 text-yellow-700",
    Processing: "bg-blue-100 text-blue-700",
    Shipped: "bg-purple-100 text-purple-700",
    Delivered: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700",
  };

  if (loading) {
    return <p className="p-6">Loading orders...</p>;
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
            placeholder="Search orders..."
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
          <option value="Processing">Processing</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
          <option value="Cancelled">Cancelled</option>
        </select>
      </div>

      <Table header={{ title: "Orders" }}>
        <TableHead>
          <TableCell>Order ID</TableCell>
          <TableCell>Customer</TableCell>
          <TableCell>Date</TableCell>
          <TableCell>Items</TableCell>
          <TableCell>Total</TableCell>
          <TableCell>Payment</TableCell>
          <TableCell>Status</TableCell>
          <TableCell>Actions</TableCell>
        </TableHead>

        <TableBody>
          {currentOrders.map((order) => (
            <TableRow key={order.firebaseKey}>
              {/* Order ID */}
              <TableCell>
                #{order.id || order.firebaseKey.slice(-6)}
              </TableCell>

              {/* Customer */}
              <TableCell>
                <div>
                  <p className="font-medium text-gray-800">
                    {order.customer?.name || "-"}
                  </p>

                  <p className="text-xs text-gray-400">
                    {order.customer?.email || "-"}
                  </p>
                </div>
              </TableCell>

              {/* Date */}
              <TableCell>
                {order.createdAt
                  ? new Date(order.createdAt).toLocaleDateString()
                  : "-"}
              </TableCell>

              {/* Items */}
              <TableCell>
                {Array.isArray(order.items)
                  ? order.items.reduce(
                      (total, item) =>
                        total + Number(item.quantity || 0),
                      0
                    )
                  : 0}
              </TableCell>

              {/* Total */}
              <TableCell>
                {Number(order.total || 0).toLocaleString()}
              </TableCell>

              {/* Payment */}
              <TableCell>
                {order.payment?.status || "Pending"}
              </TableCell>

              {/* Status */}
              <TableCell>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    statusStyle[order.status] ||
                    "bg-gray-100 text-gray-600"
                  }`}
                >
                  {order.status || "Pending"}
                </span>
              </TableCell>

              {/* Actions */}
              <TableCell>
                <div className="flex items-center justify-center">
                  <Link
                    to={`/orders/${order.firebaseKey}`}
                    title="View"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-blue-600 transition hover:bg-blue-50"
                  >
                    <FiEye size={17} />
                  </Link>
                </div>
              </TableCell>
            </TableRow>
          ))}

          {filteredOrders.length === 0 && (
            <TableRow>
              <TableCell>No orders found</TableCell>
            </TableRow>
          )}

          {filteredOrders.length > 0 && (
            <TablePagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          )}
        </TableBody>
      </Table>
    </div>
  );
}
