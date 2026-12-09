
import { BiCommentDetail } from "react-icons/bi";

import {
  HiOutlineHome,
  HiOutlineShoppingCart,
  HiOutlineUsers,
  HiOutlineChatBubbleLeftRight,
  HiOutlineTag,
  HiOutlineClipboardDocumentList,
  HiOutlineCog6Tooth,
  HiOutlineUser,
  HiOutlineShieldCheck,
  HiOutlineBuildingStorefront,
  HiOutlineBell,
} from "react-icons/hi2";

export default [
  {
    id: "main-menu",
    title: "Main Menu",
    items: [
      {
        id: "dashboard",
        href: "/",
        title: "Dashboard",
        icon: HiOutlineHome,
      },
      {
        id: "products",
        href: "/products",
        title: "Products",
        icon: HiOutlineShoppingCart,
      },
      {
        id: "categories",
        href: "/categories",
        title: "Categories",
        icon: HiOutlineTag,
      },
      {
        id: "orders",
        href: "/orders",
        title: "Orders",
        icon: HiOutlineClipboardDocumentList,
      },
      {
        id: "users",
        href: "/users",
        title: "Users",
        icon: HiOutlineUsers,
      },
      {
        id: "tickets",
        href: "/tickets",
        title: "Tickets",
        icon: HiOutlineChatBubbleLeftRight,
      },
      {
        id: "comments",
        href: "/comments",
        title: "Comments",
        icon: BiCommentDetail,
      },
    ],
  },

  {
    id: "preferences",
    title: "Preferences",
    items: [
      {
        id: "settings",
        href: "/settings",
        title: "Settings",
        icon: HiOutlineCog6Tooth,
        children: [
          {
            id: "profile",
            href: "/settings",
            title: "Profile",
            icon: HiOutlineUser,
          },
          {
            id: "security",
            href: "/settings/security",
            title: "Security",
            icon: HiOutlineShieldCheck,
          },
          {
            id: "store",
            href: "/settings/store",
            title: "Store Settings",
            icon: HiOutlineBuildingStorefront,
          },
          {
            id: "notifications",
            href: "/settings/notifications",
            title: "Notifications",
            icon: HiOutlineBell,
          },
        ],
      },
    ],
  }

];
