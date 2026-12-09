
import { createBrowserRouter } from "react-router";

import DashboardLayout from "./components/layouts/DashboardLayout";

import Home from "./Pages/Home/Home";
import Products from "./Pages/Products/Products";
import Users from "./Pages/Users/Users";
import Comments from "./Pages/comments/comments";
import TasksDetail from "./Pages/TasksDetail/TasksDetail";
import CommentsDetail from "./Pages/CommentsDetail/CommentsDetail";
import Tickets from "./Pages/Tickets/Tickets";
import Orders from "./Pages/Orders/Orders";
import Categories from "./Pages/Categories/Categories";
import Analytics from "./Pages/Analytics/Analytics";
import Settings from "./Pages/Settings/Settings";

import ProfileSettings from "./Pages/Settings/ProfileSettings";
import SecuritySettings from "./Pages/Settings/SecuritySettings";
import StoreSettings from "./Pages/Settings/StoreSettings";
import NotificationSettings from "./Pages/Settings/NotificationSettings";

import AddProduct from "./features/Products/AddProduct";
import AddUser from "./features/Users/AddUser";
import AddOrder from "./features/Order/AddOrder";
import OrderDetails from "./Pages/Orders/OrderDetails";

const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <DashboardLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "products",
          element: <Products />,
        },
        {
          path: "products/add",
          element: <AddProduct />,
        },
        {
          path: "users",
          element: <Users />,
        },
        {
          path: "users/add",
          element: <AddUser />,
        },
        {
          path: "comments",
          element: <Comments />,
        },
        {
          path: "comments/:id",
          element: <CommentsDetail />,
        },
        {
          path: "tickets",
          element: <Tickets />,
        },
        {
          path: "tasks/:id",
          element: <TasksDetail />,
        },
        {
          path: "orders",
          element: <Orders />,
        },
        {
          path: "orders/:id",
          element: <OrderDetails />,
        },
        {
          path: "orders/new",
          element: <AddOrder />,
        },
        {
          path: "categories",
          element: <Categories />,
        },
        {
          path: "analytics",
          element: <Analytics />,
        },
        {
          path: "settings",
          element: <Settings />,
          children: [
            {
              index: true,
              element: <ProfileSettings />,
            },
            {
              path: "security",
              element: <SecuritySettings />,
            },
            {
              path: "store",
              element: <StoreSettings />,
            },
            {
              path: "notifications",
              element: <NotificationSettings />,
            },
          ],
        },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  }
);

export default router;
