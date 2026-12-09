import React from "react";
import SideBarHeader from "./components/SideBarHeader";
import SideBarMenu from "./components/SideBarMenu";

function SideBar() {
  return (
    <aside className="bg-white  w-68 z-40 h-screen sticky top-0 border-r border-zinc-300 flex-1 min-h-0 overflow-y-auto sidebar-scroll ">
      <SideBarHeader />
      <SideBarMenu />
    </aside>
  );
}

export default SideBar;
