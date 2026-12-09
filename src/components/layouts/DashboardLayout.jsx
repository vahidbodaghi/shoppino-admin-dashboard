import React from "react";
import SideBar from "../../features/SideBar/SideBar";
import TopBar from "../../features/TopBar/TopBar";
import { Outlet, ScrollRestoration } from "react-router";
import BackgroundOverlay from "../BackgroundOverlay/BackgroundOverlay";

function DashboardLayout() {
  return (
    <main className="flex min-h-screen">
      <div className="w-68 ">
        <SideBar/>
      </div>
      
      <section className="grow *:p-6 z-30">
        <TopBar />
        <div className="container">
          <div className="relative ">
            <ScrollRestoration />
            <Outlet/>
          </div>
          <BackgroundOverlay/>
        </div>
      </section>
    </main>
  );
}

export default DashboardLayout;


