import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";

export default function Layout({ search, setSearch }) {
  return (
    <>
      <Navbar search={search} setSearch={setSearch} />
      <main style={{ padding: "1.5rem" }}>
        <Outlet />
      </main>
    </>
  );
}