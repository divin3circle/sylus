"use client";
import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";

function Navbar() {
  const path = usePathname();

  const links = [
    {
      name: "home",
      path: "/",
    },
    {
      name: "services",
      path: "/services",
    },
    {
      name: "resume",
      path: "/resume",
    },
    {
      name: "work",
      path: "/work",
    },
    {
      name: "contact",
      path: "/contact",
    },
  ];

  return (
    <nav className="flex gap-8">
      {links.map((link) => (
        <Link
          key={link.path}
          href={link.path}
          className={`${
            path === link.path
              ? "text-accent border-b-2 border-accent rounded-xs"
              : ""
          } hover:text-accent transition-all`}
        >
          <p className="font-medium">
            {"#"}
            {link.name}
          </p>
        </Link>
      ))}
    </nav>
  );
}

export default Navbar;
