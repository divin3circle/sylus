import Link from "next/link";
import React from "react";
import Navbar from "./Navbar";
import { Button } from "./ui/button";
import MobileNavbar from "./MobileNavbar";

function Header() {
  return (
    <header className="py-8 md:py-12 max-w-[1240px] text-white mx-auto my-0">
      <div className=" mx-auto px-4 flex justify-between w-full items-center">
        <Link href="/">
          <h1 className="text-3xl md:text-4xl font-semibold">
            Sylus<span className="text-accent">.</span>
          </h1>
        </Link>
        <div className="hidden md:flex justify-center gap-8">
          <Navbar />
          <Link href="https://t.me/sylus_abel">
            <Button>Let{"'"}s Chat</Button>
          </Link>
        </div>
        <div className="md:hidden">
          <h1 className=" text-white">
            <MobileNavbar />
          </h1>
        </div>
      </div>
    </header>
  );
}

export default Header;
