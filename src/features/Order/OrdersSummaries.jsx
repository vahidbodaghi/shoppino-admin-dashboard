
import useFetch from "../../hooks/useFetch";

import SummaryCard from "../../features/Summarise/components/SummaryCard";

import {
  BiShoppingBag,
  BiTime,
  BiLoaderAlt,
  BiCheckCircle,
} from "react-icons/bi";

function OrdersSummaries() {
  const {
    data: Orders,
    loading: OrdersLoading,
    error: OrdersError,
  } = useFetch("orders");

  if (OrdersLoading) return <p>Loading...</p>;

  if (OrdersError) return <p>{OrdersError}</p>;

  const orders = Orders ? Object.values(Orders) : [];

  const TotalOrders = orders.length;

  const PendingOrders = orders.filter(
    (order) => order.status === "Pending"
  ).length;

  const ProcessingOrders = orders.filter(
    (order) => order.status === "Processing"
  ).length;

  const CompletedOrders = orders.filter(
    (order) => order.status === "Completed"
  ).length;

  const summaries = [
    {
      id: 1,
      title: "Total Orders",
      value: TotalOrders,
      Icon: BiShoppingBag,
    },
    {
      id: 2,
      title: "Pending Orders",
      value: PendingOrders,
      Icon: BiTime,
    },
    {
      id: 3,
      title: "Processing Orders",
      value: ProcessingOrders,
      Icon: BiLoaderAlt,
    },
    {
      id: 4,
      title: "Completed Orders",
      value: CompletedOrders,
      Icon: BiCheckCircle,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-10">
      {summaries.map((summary) => (
        <SummaryCard key={summary.id} {...summary} />
      ))}
    </div>
  );
}

export default OrdersSummaries;
