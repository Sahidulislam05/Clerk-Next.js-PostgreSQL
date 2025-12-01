"use client";
import React from "react";
import logo from "@/public/logo.svg";
import Image from "next/image";
import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { usePathname } from "next/navigation";
function Header() {
  const path = usePathname();
  const links = (
    <>
      <li>
        <Link
          href="/dashboard"
          className={`hover:text-primary font-semibold transition-all cursor-pointer
            ${path === "/dashboard" && "text-primary font-bold"}`}
        >
          Dashboard
        </Link>
      </li>
      <li>
        <Link
          href="/dashboard"
          className={` hover:text-primary font-semibold transition-all cursor-pointer
            ${path === "/dashboard/question" && "text-primary font-bold"}`}
        >
          Question
        </Link>
      </li>
      <li>
        <Link
          href="/dashboard"
          className={`hover:text-primary font-semibold transition-all cursor-pointer
            ${path === "/dashboard/upgrade" && "text-primary font-bold"}`}
        >
          Upgrade
        </Link>
      </li>
      <li>
        <Link
          href="/dashboard"
          className={`hover:text-primary font-semibold transition-all cursor-pointer
            ${path === "/dashboard/how" && "text-primary font-bold"}`}
        >
          How it works
        </Link>
      </li>
    </>
  );
  return (
    <div className="bg-base-100 shadow-sm">
      <div className="navbar w-11/12 mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <p>
            <Image src={logo} alt="Logo"></Image>
          </p>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu-horizontal space-x-3">{links}</ul>
        </div>
        <div className="navbar-end">
          <UserButton></UserButton>
        </div>
      </div>
    </div>
  );
}

export default Header;
