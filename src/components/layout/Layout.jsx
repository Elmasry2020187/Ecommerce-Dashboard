import { cn } from "@/lib/utils";
import { useState } from "react";
import { Outlet } from "react-router";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function Layout() {

  return (
    <>
      <Navbar />

      <div className="flex items-start">
        <Sidebar  />

        <main className={cn("flex-1 transition-all duration-300")}>
          <Outlet />
        </main>
      </div>
    </>
  );
}
