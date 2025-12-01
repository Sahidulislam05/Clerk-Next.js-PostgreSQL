import React from "react";
import Header from "./_components/Header";
import Footer from "./_components/Footer";

function DashboardLayout({ children }) {
  return (
    <div>
      <Header></Header>
      <main className="min-h-screen container mx-auto">{children}</main>
      <Footer></Footer>
    </div>
  );
}

export default DashboardLayout;
