import React from "react";
import { Outlet } from "react-router-dom";
import UserNavbar from "./navbar/UserNavbar";

export default function UserHome() {
  return (
    <div>
      <UserNavbar />
      <Outlet />
    </div>
  );
}
