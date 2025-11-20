"use client";

import { useState } from "react";
import { Button } from "@heroui/button";
import { Home, Menu, Settings, BarChart, LogOut, ArrowBigLeft, ArrowBigRight, ArrowDownLeftSquare, ArrowLeftCircle, ArrowRightCircle } from "lucide-react";
import Link from "next/link";
import clsx from "clsx";

export default function Sidebar() {
  const [open, setOpen] = useState(true);

  return (
    <div
      className={clsx(
        "h-screen bg-default-300 text-foreground transition-all flex flex-col",
        open ? "w-64" : "w-20"
      )}
    >

      {/* Toggle Button */}
      <div className="flex justify-end p-4 text-indigo-600">
        <Button
          size="sm"
          variant="light"
          isIconOnly
          onPress={() => setOpen((o) => !o)}
        >
          {open ? <ArrowLeftCircle size={16} className="text-blue-600"/> : <ArrowRightCircle className="text-blue-600" size={16} />}
        </Button>
      </div>

      {/* Menu */}
      <nav className="flex-1 px-3 space-y-2">
        <SidebarItem href="/dashboard" icon={<Home size={18} />} open={open} label="Dashboard" />
        <SidebarItem href="/dashboard/report" icon={<BarChart size={18} />} open={open} label="Reports" />
        <SidebarItem href="/dashboard/settings" icon={<Settings size={18} />} open={open} label="Settings" />
      </nav>

      {/* Bottom */}
      <div className="p-3 border-t border-gray-700">
        <SidebarItem href="/logout" icon={<LogOut size={16}/>} open={open} label="Logout" />
      </div>
    </div>
  );
}

function SidebarItem({
  href,
  icon,
  label,
  open,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  open: boolean;
}) {
  return (
    <Link
      href={href}
      className="flex items-center justify-start gap-3 px-3 py-2 hover:bg-default-400 rounded-lg"
    >
      <span className="w-6">{icon}</span>
      {open && <span className="text-sm">{label}</span>}
    </Link>
  );
}
