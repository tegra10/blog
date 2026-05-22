import React from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { SendHorizontal } from "lucide-react";

export default function Header() {
  return (
    <header className="flex flex-col items-center justify-center gap-3 px-4 py-12 sm:py-16">
      <h1 className="text-4xl font-black lg:text-6xl">Latest Blog</h1>
      <p className="text-md md:text-lg lg:text-xl">
        Blog with nextjs and Mongodb
      </p>

      <form action="" className="mt-3 flex w-full max-w-md items-center gap-2">
        <Input
          type="email"
          id="newsletter "
          name="newsletter "
          placeholder="Enter your email"
          className="bg-white"
        />
        <Button
          className="bg-blue-500 shadow-lg transition-colors duration-200 hover:bg-blue-400"
          variant="outline"
        >
          <SendHorizontal className="w-4 h-4" />
        </Button>
      </form>
    </header>
  );
}
