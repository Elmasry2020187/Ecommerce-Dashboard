import React, { useState } from "react";
import {
  LayoutDashboard,
  Box,
  Users,
  Tag,
  Archive,
  MessageCircle,
  Settings,
  LogOut,
  Rocket,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

const links = [
  {link:"/" , label: "Dashboard", icon: LayoutDashboard },
  { link:"/orders", label: "Orders", icon: Box },
  { link:"/customers", label: "Customers", icon: Users },
  { link:"/inventory", label: "Inventory", icon: Archive },
  { link:"/discounts", label: "Discounts", icon: Tag },
  { link:"/conversations", label: "Conversations", icon: MessageCircle },
  { label: "Settings", icon: Settings },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(true);
  const current = "Conversations"; // Temporary active value

  return (
    <aside
      className={`
        ${collapsed ? "w-20" : "w-64"}
        h-screen bg-white border-r border-gray-200
        transition-all duration-300 flex flex-col justify-between
      `}
    >
      <div>
        {/* Logo + Toggle */}
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-2">
            {/* <img src="/logo.svg" alt="Logo" className="h-6 w-6" /> */}
            {!collapsed && <span className="font-bold text-lg">CommerX</span>}
          </div>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="text-gray-500 hover:text-primary"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Nav Links */}
        <nav className="flex flex-col px-6 py-4 space-y-2">
          {links.map(({ link, label, icon: Icon }) => (
            <li
              key={label}
              className="w-full list-none relative flex justify-center"
            >
              <Button
                asChild
                variant="ghost"
                size="lg"
                className={cn(
                  `peer
                  relative flex items-center 
                  rounded-full 
                  transition-colors hover:bg-primary/10 hover:text-primary-foreground`,
                  collapsed ? "justify-center w-12 h-12" : "justify-start w-full pl-6 gap-3",
                  current === label && "bg-primary text-white hover:bg-primary"
                )}
              >
                <a href={link} aria-current={current === label ? "page" : undefined}>
                  <Icon className="w-5 h-5" />
                  {!collapsed && <span>{label}</span>}
                </a>
              </Button>

              {/* Highlight bar */}
              <span
                className={cn(
                  "absolute -left-6 top-0 bottom-0 w-1 rounded-r-full transition-all duration-300",
                  current === label ? "bg-primary opacity-100" : "bg-primary opacity-0 peer-hover:opacity-100"
                )}
              ></span>
            </li>
          ))}
        </nav>
      </div>

      <div className="p-4 space-y-2">
        {/* Upgrade Card */}
        <div className="rounded-xl bg-gradient-to-br from-primary/10 to-primary/30 p-4 text-center">
          <div className="w-10 h-10 mx-auto rounded-full bg-white/40 flex items-center justify-center">
            <Rocket className="h-5 w-5 text-primary" />
          </div>
          {!collapsed && (
            <>
              <p className="font-semibold text-gray-900">Upgrade to Pro</p>
              <p className="text-xs text-muted-foreground mb-2">
                Unlock all features and get premium support.
              </p>
              <Button size="sm" className="rounded-full text-xs">
                Upgrade now
              </Button>
            </>
          )}
        </div>

        {/* Logout */}
        <a
          href="#"
          className="flex items-center gap-2 text-sm text-red-500 font-medium hover:underline justify-center"
        >
          <LogOut className="w-4 h-4" />
          {!collapsed && "Logout"}
        </a>
      </div>
    </aside>
  );
}