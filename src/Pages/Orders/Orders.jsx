import React from "react";
import SectionTitle from "../../components/common/SectionTitle";
import Button from "../../components/common/Button/Button";
import OrdersSummaries from "../../features/Order/OrdersSummaries";
import OrdersTable from "../../features/Order/OrdersTable";

function Orders() {
  return (
    <>
      <SectionTitle
        title="Orders"
        Buttons={<Button to="/orders/new">Add Order</Button>}
      />
      <OrdersSummaries />
      <div className="my-8">
        <OrdersTable />
      </div>
    </>
  );
}

export default Orders;
