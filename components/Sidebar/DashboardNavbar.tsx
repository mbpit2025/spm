"use client";

import { Navbar, NavbarBrand } from "@heroui/navbar";

export default function DashboardNavbar() {
  return (
    <Navbar className="border-b border-default-100">
      <NavbarBrand>
        <p className="font-bold text-inherit">My Dashboard</p>
      </NavbarBrand>
    </Navbar>
  );
}
