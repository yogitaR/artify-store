"use client";

import { useSearch } from "@/context/SearchContext";



export default function Brandbar() {
const {searchTerm,setSearchTerm,} =useSearch();
  

return (
<>
{/* Amazon Style Topbar */}
<div className="bg-[#131921] text-white">
  <div className="flex w-full items-center gap-4 px-4 py-3">

    {/* Logo */}
    <div className="flex items-center">
      <h1 className="text-2xl font-bold">
        iZinnia
      </h1>
    </div>

    {/* Location */}
    <div className="hidden cursor-pointer items-center gap-2 md:flex">
      <div className="text-xl">📍</div>

      <div className="leading-tight">
        <p className="text-xs text-gray-300">
          Deliver to
        </p>

        <p className="text-sm font-semibold">
          Pune 411033
        </p>
      </div>
    </div>

    {/* Search Bar */}
    <div className="flex flex-1 overflow-hidden rounded-lg">

      {/* Category */}
       <select className="bg-gray-200 px-3 text-sm text-black outline-none">
    <option>All</option>
    <option>Electronics</option>
    <option>Fashion</option>
    <option>Furniture</option>
  </select>

   <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="search Products..."
        className="w-full px-4 py-2 text-white outline-none border"
      />

     {/* <SearchBar 
       value={searchTerm}
        onChange={setSearchTerm}
        placeholder="Search products..."
     /> */}

      {/* Search Button */}
      <button className="bg-yellow-400 px-5 text-black hover:bg-yellow-500">
        🔍
      </button>
    </div>

    {/* Language */}
    <button className="hidden font-medium md:block">
      EN
    </button>

    {/* Account */}
    <div className="hidden cursor-pointer leading-tight md:block">
      <p className="text-xs">
        Hello, Sign in
      </p>

      <p className="text-sm font-bold">
        Account & Lists
      </p>
    </div>

    {/* Orders */}
    <div className="hidden cursor-pointer leading-tight md:block">
      <p className="text-xs">
        Returns
      </p>

      <p className="text-sm font-bold">
        & Orders
      </p>
    </div>

    {/* Cart */}
    <button className="relative flex items-center gap-2">
      <span className="text-3xl">🛒</span>

      <span className="font-bold">
        Cart
      </span>

      <span className="absolute left-4 top-0 text-sm font-bold text-yellow-400">
        2
      </span>
    </button>
  </div>
</div>

</>


      // <header className="sticky top-0 z-50 bg-white shadow-sm">
      //   <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
      //     <h1 className="text-2xl font-bold text-indigo-600">
      //       ShopEase
      //     </h1>

      //     <nav className="hidden gap-8 md:flex">
      //       <a href="#" className="text-gray-700 hover:text-indigo-600">
      //         Home
      //       </a>
      //       <a href="#" className="text-gray-700 hover:text-indigo-600">
      //         Products
      //       </a>
      //       <a href="#" className="text-gray-700 hover:text-indigo-600">
      //         Categories
      //       </a>
      //       <a href="#" className="text-gray-700 hover:text-indigo-600">
      //         Contact
      //       </a>
      //     </nav>

      //     <button className="rounded-xl bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700">
      //       Login
      //     </button>
      //   </div>
      // </header>
  );
}
