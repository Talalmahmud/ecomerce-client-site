"use client";

import Link from "next/link";
import CartIcon from "./CartIcon";

const Navbar = () => {
  return (
    <nav className="bg-purple-800 text-white p-4 sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold">
          E-commerce Showcase
        </Link>
        <div className="flex space-x-4">
          <Link href="/" className="hover:text-gray-300">
            Home
          </Link>
          <Link href="/cart" className="hover:text-gray-300">
            <CartIcon />
          </Link>
          <Link href="/orders" className="hover:text-gray-300">
            Orders
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
