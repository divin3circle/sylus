"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SheetTrigger, SheetContent, Sheet } from "./ui/sheet";
import { IconCode } from "@tabler/icons-react";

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

function MobileNavbar() {
  const path = usePathname();
  return (
    <Sheet>
      <SheetTrigger className="flex justify-center items-center">
        <IconCode size={44} />
      </SheetTrigger>
      <SheetContent className="flex flex-col gap-4 bg-accent-foreground">
        <div className="mt-32 mb-20 text-center text-2xl">
          <Link href="/">
            <h1 className="text-3xl md:text-4xl font-semibold">
              Sylus<span className="text-accent">.</span>
            </h1>
          </Link>
        </div>
        <nav className="flex flex-col justify-center items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`${
                path === link.path
                  ? "text-accent border-b-2 border-accent rounded-xs"
                  : ""
              } text-xl hover:text-accent transition-all`}
            >
              <p className="font-medium">#{link.name}</p>
            </Link>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}

export default MobileNavbar;
