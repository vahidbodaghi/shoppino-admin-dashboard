
import { useState } from "react";
import { NavLink, useLocation } from "react-router";
import { HiOutlineChevronDown } from "react-icons/hi2";

import DashboardMenus from "../../../data/DashboardMenus";

function SideBarMenu() {
  const location = useLocation();

  const [openMenus, setOpenMenus] = useState({
    settings: location.pathname.startsWith("/settings"),
  });

  const toggleMenu = (id) => {
    setOpenMenus((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div className="mt-8">
      {DashboardMenus.map((menu) => (
        <div className="flex flex-col gap-4" key={menu.id}>
          <p className="px-3 text-xs font-bold text-[#6425ff]/75">
            {menu.title}
          </p>

          <div className="flex flex-col gap-2 p-2">
            {menu.items?.map((item) => {
              const Icon = item.icon;

              // Settings with submenu
              if (item.children) {
                const isOpen = openMenus[item.id];

                return (
                  <div key={item.id} className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => toggleMenu(item.id)}
                      className="flex items-center justify-between rounded-xl p-3 text-gray-500 transition-all duration-200 hover:bg-[#6425ff]/10 hover:text-[#6425ff]"
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="size-5" />
                        <span>{item.title}</span>
                      </span>

                      <HiOutlineChevronDown
                        className={`size-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="ml-5 mt-1 flex flex-col gap-1 border-l border-gray-200 pl-3">
                        {item.children.map((child) => {
                          const ChildIcon = child.icon;

                          return (
                            <NavLink
                              key={child.id}
                              to={child.href}
                              end={child.href === "/settings"}
                              className={({ isActive }) =>
                                `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-all duration-200 ${
                                  isActive
                                    ? "text-[#6425ff] font-semibold"
                                    : "text-gray-500 hover:text-[#6425ff]"
                                }`
                              }
                            >
                              {ChildIcon && (
                                <ChildIcon className="size-4" />
                              )}

                              <span>{child.title}</span>
                            </NavLink>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              // Normal sidebar links
              return (
                <NavLink
                  key={item.id}
                  to={item.href}
                  end={item.href === "/"}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl p-3 font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-[#6425ff] text-white"
                        : "text-gray-500 hover:bg-[#6425ff]/10 hover:text-[#6425ff]"
                    }`
                  }
                >
                  <Icon className="size-5" />
                  <span>{item.title}</span>
                </NavLink>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default SideBarMenu;
