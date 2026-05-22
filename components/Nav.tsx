import React from "react";
import Image from "next/image";
import Logo from "@/public/Logo.svg";
import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { MoveRight } from "lucide-react";

export default function Nav() {
  const navItems = [
    {
      name: "Home",
      href: "/",
    },
    {
      name: "Blog",
      href: "/blog",
    },
  ];
  return (
    <nav className=" py-5 px-6 flex justify-between items-center border-b">
      <Link href="/" className="flex items-center gap-2">
        <Image src={Logo} alt="Logo" width={30} height={30} />
      </Link>

      <div className="hidden md:flex ml-auto justify-center items-center gap-4 text-sm mr-4">
        {navItems.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className="hover:text-blue-500 hover:underline transition-colors duration-200"
          >
            {item.name}
          </Link>
        ))}

        <Button
          variant="outline"
          className="bg-blue-500 hover:bg-blue-400 shadow-lg group transition-colors duration-200"
        >
          <Link href="/blog/add" className="flex items-center gap-2">
            <span> Get Started</span>
            <MoveRight className="hidden group-hover:block" />
          </Link>
        </Button>
      </div>

      <Sheet>
        <SheetTrigger>
          <Menu className="md:hidden "></Menu>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Navigation</SheetTitle>
            <div className="flex flex-col gap-4 text-sm text-left">
              <Button
                variant="outline"
                className="bg-blue-500 hover:bg-blue-400 shadow-lg group transition-colors duration-200"
              >
                <Link href="/blog/add" className="flex items-center gap-2">
                  <span> Get Started</span>
                  <MoveRight className="hidden group-hover:block" />
                </Link>
              </Button>
              {navItems.map((item, index) => (
                <Link
                  key={index}
                  href={item.href}
                  className="hover:text-blue-400 hover:border-l-blue-400 pl-2 transition-all"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </SheetHeader>
        </SheetContent>
      </Sheet>
    </nav>
  );
}
