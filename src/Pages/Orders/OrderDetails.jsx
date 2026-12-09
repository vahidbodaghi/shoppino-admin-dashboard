import { useParams, Link } from "react-router";
import { FiArrowLeft } from "react-icons/fi";

import useFetch from "../../hooks/useFetch";

export default function OrderDetails() {
  const params = useParams();

  const orderID =
    params.orderID || params.orderId || params.id || params.firebaseKey;

  const { data: ordersData, loading, error } = useFetch("orders");

  if (loading) {
    return <p className="p-6">Loading order details...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{String(error)}</p>;
  }

  // Find order by Firebase key or order ID
  const orderEntry = Object.entries(ordersData || {}).find(
    ([firebaseKey, order]) =>
      firebaseKey === orderID || String(order?.id) === orderID,
  );

  const order = orderEntry?.[1];

  if (!order) {
    return (
      <div className="space-y-4 p-6">
        <p className="text-gray-500">Order not found.</p>

        <p className="text-xs text-gray-400">Requested order key: {orderID}</p>

        <Link
          to="/orders"
          className="inline-flex items-center gap-2 text-[#6425ff]"
        >
          <FiArrowLeft />
          Back to Orders
        </Link>
      </div>
    );
  }

  const formatPrice = (price) => Number(price || 0).toLocaleString();

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#25213b]">Order Details</h1>

          <p className="mt-1 text-sm text-gray-400">
            Order #{order.id || orderEntry[0]}
          </p>
        </div>

        <Link
          to="/orders"
          className="flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm text-gray-600 hover:bg-gray-50"
        >
          <FiArrowLeft />
          Back
        </Link>
      </div>

      {/* Customer */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-[#25213b]">
          Customer Information
        </h2>

        <div className="space-y-3 text-sm">
          <div>
            <p className="text-gray-400">Name</p>
            <p className="font-medium text-gray-800">
              {order.customer?.name || "-"}
            </p>
          </div>

          <div>
            <p className="text-gray-400">Email</p>
            <p className="font-medium text-gray-800">
              {order.customer?.email || "-"}
            </p>
          </div>

          <div>
            <p className="text-gray-400">Phone</p>
            <p className="font-medium text-gray-800">
              {order.customer?.phone || "-"}
            </p>
          </div>
        </div>
      </section>

      {/* Order Information */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-[#25213b]">
          Order Information
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <p className="text-sm text-gray-400">Order Date</p>
            <p className="font-medium text-gray-800">
              {formatDate(order.createdAt)}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Order Status</p>
            <p className="font-medium text-gray-800">
              {order.status || "Pending"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Payment Method</p>
            <p className="font-medium text-gray-800">
              {order.payment?.method || "-"}
            </p>
          </div>

          <div>
            <p className="text-sm text-gray-400">Payment Status</p>
            <p className="font-medium text-gray-800">
              {order.payment?.status || "Pending"}
            </p>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <h2 className="mb-5 text-lg font-semibold text-[#25213b]">
          Ordered Products
        </h2>

        <div className="space-y-4">
          {Array.isArray(order.items) && order.items.length > 0 ? (
            order.items.map((item, index) => (
              <div
                key={item.productId || index}
                className="flex items-center justify-between gap-4 border-b border-gray-100 pb-4 last:border-0"
              >
                <div className="flex items-center gap-4">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name || "Product"}
                      className="h-16 w-16 rounded-xl object-cover"
                    />
                  )}

                  <div>
                    <p className="font-medium text-gray-800">
                      {item.name || "Unnamed Product"}
                    </p>

                    <p className="mt-1 text-sm text-gray-400">
                      Quantity: {item.quantity || 0}
                    </p>
                  </div>
                </div>

                <p className="text-sm font-semibold text-gray-800">
                  {formatPrice(
                    Number(item.price || 0) * Number(item.quantity || 0),
                  )}
                </p>
              </div>
            ))
          ) : (
            <p className="text-sm text-gray-400">
              No products found in this order.
            </p>
          )}
        </div>
      </section>

      {/* Shipping and Total */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-[#25213b]">
            Shipping Address
          </h2>

          <p className="text-sm text-gray-600">
            {order.shippingAddress?.address || "-"}
          </p>

          {order.shippingAddress?.postalCode && (
            <p className="mt-2 text-sm text-gray-400">
              Postal Code: {order.shippingAddress.postalCode}
            </p>
          )}
        </section>

        <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-[#25213b]">
            Order Total
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span>{formatPrice(order.subtotal)}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Shipping</span>
              <span>{formatPrice(order.shipping)}</span>
            </div>

            <div className="flex justify-between border-t border-gray-100 pt-3 text-base font-bold">
              <span>Total</span>
              <span className="text-[#6425ff]">{formatPrice(order.total)}</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
