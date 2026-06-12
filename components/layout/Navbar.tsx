"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>


{/* {New} */}



{/* Secondary Menu */}
<div className="bg-[#232F3E] text-white">
  <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-4 py-3 text-sm">

    <Link href="/" className="border border-transparent px-2 py-1 font-semibold hover:border-white">
      ☰ All
    </Link>

    <Link href="/" className="border border-transparent px-2 py-1 hover:border-white">
      Drawing Supplies
    </Link>

     
            <Link href="/" className="border border-transparent px-2 py-1 hover:border-white">Painting Supplies</Link>
            <Link href="/" className="border border-transparent px-2 py-1 hover:border-white">Craft Materials</Link>
            <Link href="/" className="border border-transparent px-2 py-1 hover:border-white">Resin Art Supplies</Link>

            <Link href="/" className="border border-transparent px-2 py-1 hover:border-white">DIY Kits</Link>
            <Link href="/" className="border border-transparent px-2 py-1 hover:border-white">Home Decor</Link>
            <Link href="/products" className="border border-transparent px-2 py-1 hover:border-white">Handmade Paintings</Link>

             <Link href="/" className="border border-transparent px-2 py-1 hover:border-white">Customized Gifts</Link>
            <Link href="/" className="border border-transparent px-2 py-1 hover:border-white"> Best Sellers </Link>





    {/* <button className="border border-transparent px-2 py-1 hover:border-white">
      Best Sellers
    </button>

    <button className="border border-transparent px-2 py-1 hover:border-white">
      Mobiles
    </button>

    <button className="border border-transparent px-2 py-1 hover:border-white">
      Electronics
    </button>

    <button className="border border-transparent px-2 py-1 hover:border-white">
      Fashion
    </button>

    <button className="border border-transparent px-2 py-1 hover:border-white">
      Home & Kitchen
    </button>

    <button className="border border-transparent px-2 py-1 hover:border-white">
      Customer Service
    </button> */}

  </div>
</div>

   
    </>
  );
}


{/* <div className="hidden md:flex space-x-8 text-gray-700 font-medium">
            <Link href="/" className="hover:text-blue-600 transition">All</Link>
            <Link href="/about" className="hover:text-blue-600 transition">Creatives</Link>
            <Link href="/products" className="hover:text-blue-600 transition">Toys/Game</Link>
            <Link href="/contact" className="hover:text-blue-600 transition">Home Decor</Link>
          </div> */}