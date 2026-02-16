import { FaUser, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";

export default function Header() {
  return (
    <header className="w-full border-b bg-white">
      {/* Top Section */}
      <div className="max-w-[1200px] mx-auto flex items-center justify-between py-4 px-4">
        
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-blue-500 p-2 rounded-lg">
            <img src="/logo.png" className="w-6 h-6" alt="brand" />
          </div>
          <h1 className="font-semibold text-xl">Brand</h1>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-2 max-w-[600px] w-full">
          <input
            type="text"
            placeholder="Search"
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-blue-500"
          />

          <select className="border border-gray-300 rounded-md px-3 py-2 text-sm">
            <option>All category</option>
          </select>

          <button className="bg-blue-500 text-white px-4 py-2 rounded-md">
            Search
          </button>
        </div>

        {/* Icons */}
        <div className="flex items-center gap-6 text-gray-600">
          <div className="flex items-center gap-2 cursor-pointer hover:text-black">
            <FaUser /> <span>Profile</span>
          </div>

          <div className="flex items-center gap-2 cursor-pointer hover:text-black">
            <FaRegHeart /> <span>Orders</span>
          </div>

          <div className="flex items-center gap-2 cursor-pointer hover:text-black">
            <FaShoppingCart /> <span>My cart</span>
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      <div className="w-full border-t py-3">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between px-4 text-sm">
          
          <div className="flex gap-6">
            <span className="cursor-pointer hover:text-blue-600">All category</span>
            <span className="cursor-pointer hover:text-blue-600">Hot offers</span>
            <span className="cursor-pointer hover:text-blue-600">Gift boxes</span>
            <span className="cursor-pointer hover:text-blue-600">Projects</span>
            <span className="cursor-pointer hover:text-blue-600">Menu item</span>
            <span className="cursor-pointer hover:text-blue-600">Help</span>
          </div>

          <div className="flex gap-5 items-center">
            <span className="flex items-center gap-1 cursor-pointer">
              English, USD <IoIosArrowDown />
            </span>
            <span className="flex items-center gap-1 cursor-pointer">
              Ship to <img src="/germany.png" alt="" className="w-5 h-3" />
            </span>
          </div>

        </div>
      </div>
    </header>
  );
}