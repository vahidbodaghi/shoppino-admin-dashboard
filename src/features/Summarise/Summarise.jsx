import useFetch from "../../hooks/useFetch";

import SummaryCard from "./components/SummaryCard";
import { BiShoppingBag } from "react-icons/bi";
import { HiDocumentText, HiUsers } from "react-icons/hi2";
import { RiAdminFill } from "react-icons/ri";

function Summaries() {
  const {
    data: Products,
    loading: ProductsLoading,
    error: ProductsError,
  } = useFetch("products");

  const {
    data: Tickets,
    loading: TicketsLoading,
    error: TicketsError,
  } = useFetch("tickets");

  const {
    data: Admins,
    loading: AdminsLoading,
    error: AdminsError,
  } = useFetch("admins");

  const {
    data: Users,
    loading: UsersLoading,
    error: UsersError,
  } = useFetch("users");
  const loading =
    ProductsLoading || TicketsLoading || AdminsLoading || UsersLoading;

  const error = ProductsError || TicketsError || AdminsError || UsersError;

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;
  const ProductsCount = Products ? Object.keys(Products).length : 0;
  const TicketsCount = Tickets ? Object.keys(Tickets).length : 0;
  const AdminsCount = Admins ? Object.keys(Admins).length : 0;
  const UsersCount = Users ? Object.keys(Users).length : 0;
  const summaries = [
    {
      id: 1,
      title: "Total Products",
      value: ProductsCount,
      Icon: BiShoppingBag,
    },
    {
      id: 2,
      title: "Total Tickets",
      value: TicketsCount,
      Icon: HiDocumentText,
    },
    {
      id: 3,
      title: "Total Admins",
      value: AdminsCount,
      Icon: RiAdminFill,
    },
    {
      id: 4,
      title: "Total Users",
      value: UsersCount,
      Icon: HiUsers,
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
export default Summaries;
