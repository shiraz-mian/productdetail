import { useState } from "react";
import { ham,cart,right,leftarrow,heart } from "../assets";

import Sidebar from './Sidebar';
function NavBar() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div>
              <div className="h-[43px] text-white flex items-center justify-center bg-[#CA8787]  justify-cente">
                <h1 className="hidden md:block">
                  50% off on all items Only Limited Time Deal Offer ending in 03:34:15
                </h1>
                <h1 className="bloxk md:hidden">
                  50% off on all items till 23 Jan
                </h1>
              </div>
        
              <div className=" h-[85px]  bg-[#FAF9F6]">
                <div className="flex  items-center justify-between max-w-7xl mx-auto p-4">
                  <div className="hidden md:block text-2xl font-bold">LOGO</div>
                  <div className=" hidden md:flex gap-[28px] text-gray-500 ">
                    <a>Collections v</a>
                    <a>Cattogories v</a>
                    <a>Hot Pics</a>
                    <a>Gifts </a>
                    <a>Shop all</a>
                  </div>
                  <div className="hidden md:flex gap-1.5">
                    <button className=" bg-[#FF8F9D] h-[40px] text-white font-bold w-[139px] pr-[23px] pl-[23px]">
                      LOGIN
                    </button>
                    <button className="h-[40px] text-[#FF8F9D] font-bold w-[139px] pr-[23px] pl-[23px] border-[#FF8F9D] border-[1px]">
                      Register
                    </button>
                  </div>
                  <div className="md:hidden flex justify-center items-center gap-2">
                    <img
                      src={ham}
                      alt=""
                      className="w-[26px] h-[26px] cursor-pointer"
                      onClick={() => setSidebarOpen(true)}
                    />
                    <div className=" text-2xl font-bold">LOGO</div>
                  </div>
                  <div className=" md:hidden flex justify-center items-center gap-2">
                    <img src={heart} className="w-[24px] h-[24px]" alt="" />
                    <img src={cart} className="w-[24px] h-[24px]" alt="" />
                  </div>
                </div>
              </div>
              <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
              <div className="hidden     md:flex  items-center gap-[6px] ml-[130px] mt-[20px]  text-[#878B94] ">
                <a className="flex  justify-center items-center gap-[4px]">
                  Home
                  <img src={right} className=" w-[17px] h-[16px]"></img>
                </a>
                <a className="flex justify-center items-center gap-[4px]">
                  Jewellry
                  <img src={right} className=" w-[17px] h-[16px]"></img>
                </a>
                <a className="flex justify-center items-center gap-[4px]">
                  Gifts
                  <img src={right} className=" w-[17px] h-[16px] "></img>
                </a>
                <a className="flex justify-center items-center gap-[4px]">
                  Necklace
                  <img src={right} className=" w-[17px] h-[16px] "></img>
                </a>
                <a className="flex justify-center items-center gap-[4px]">
                  Chains
                  <img src={right} className=" w-[17px] h-[16px] "></img>
                </a>
                <a className="flex justify-center items-center gap-[4px]">
                  Shining Diva
                </a>
                <img src={right} className=" w-[17px] h-[16px]"></img>
              </div>
              <div className=" block md:hidden items-center mt-10 ml-5">
                <div className=" flex  gap-[10px] text-[18px] font-semibold">
                  <img src={leftarrow} className="w-[24px] h-[24px]"></img>
                  <h1>Product Details</h1>
                </div>
              </div>
    </div>
  )
}

export default NavBar