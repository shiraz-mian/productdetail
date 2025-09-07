import React from 'react'
import { right,
  left,
  heart,} from '../assets'
function SimilarProducts() {
  return (
    <div className='m-2'>
             <div className="flex justify-center items-center text-[42px] font-semibold">
        Similar to this
      </div>
      <div className="grid grid-cols-4 md:grid-cols-10 gap-5 mt-[20px]">
        <div className="hidden md:flex justify-center items-center col-span-1">
          <button className=" rounded-full">
            <img
              src={left}
              className=" rounded-full w-[58px] h-[58px] flex justify-center items-center bg-[#F6F5F2]"
            ></img>
          </button>
        </div>
        <div className="col-span-2 h-[500px] ">
          <div className="relative h-[350px] ">
            <div className="absolute  w-[139px] h-[27px] bg-[#A40303] left-0 top-5 text-white pt-[3px] pr-[9px] pb-[3px] pl-[9px] rounded-br-full rounded-tr-full">
              Best Seller
            </div>
            <div className="absolute right-5 top-5">
              <img src={heart} className="w-[20px] h-[20px]"></img>
            </div>
          </div>
          <div className="flex flex-col h-[100px]">
            <div className="text-[16px]">Rose Gold Earrings with alloy</div>
            <div class="flex items-center gap-2 mb-2">
              <span class="font-semibold text-[22px]">₹1,999</span>
              <span class="line-through text-[16px] text-[#878B94]">
                ₹2,999
              </span>
            </div>
            <div className="flex justify-center text-[10px] items-center">
              (4)
            </div>
          </div>
          <div>
            <button className=" w-full bg-[#CA8787] text-white font-semibold py-2">
              Add to Cart
            </button>
          </div>
        </div>
        <div className="col-span-2 h-[500px] ">
          <div className="relative  h-[350px] ">
            <div className="absolute w-[139px] h-[27px] bg-[#A40303] left-0 top-5 text-white pt-[3px] pr-[9px] pb-[3px] pl-[9px] rounded-br-full rounded-tr-full">
              Best Seller
            </div>
            <div className="absolute right-5 top-5">
              <img src={heart} className="w-[20px] h-[20px]"></img>
            </div>
          </div>
          <div className="flex flex-col h-[100px]">
            <div className="text-[16px]">Rose Gold Earrings with alloy</div>
            <div class="flex items-center gap-2 mb-2">
              <span class="font-semibold text-[22px]">₹1,999</span>
              <span class="line-through text-[16px] text-[#878B94]">
                ₹2,999
              </span>
            </div>
            <div className="flex justify-center text-[10px] items-center">
              (4)
            </div>
          </div>
          <div>
            <button className=" w-full bg-[#CA8787] text-white font-semibold py-2">
              Add to Cart
            </button>
          </div>
        </div>
        <div className="col-span-2 h-[500px]">
          <div className="relative h-[350px] ">
            <div className="absolute w-[139px] h-[27px] bg-[#A40303] left-0 top-5 text-white pt-[3px] pr-[9px] pb-[3px] pl-[9px] rounded-br-full rounded-tr-full">
              Best Seller
            </div>
            <div className="absolute right-5 top-5">
              <img src={heart} className="w-[20px] h-[20px]"></img>
            </div>
          </div>
          <div className="flex flex-col h-[100px]">
            <div className="text-[16px]">Rose Gold Earrings with alloy</div>
            <div class="flex items-center gap-2 mb-2">
              <span class="font-semibold text-[22px]">₹1,999</span>
              <span class="line-through text-[16px] text-[#878B94]">
                ₹2,999
              </span>
            </div>
            <div className="flex justify-center text-[10px] items-center">
              (4)
            </div>
          </div>
          <div>
            <button className=" w-full bg-[#CA8787] text-white font-semibold py-2">
              Add to Cart
            </button>
          </div>
        </div>
        <div className="col-span-2 h-[500px] ">
          <div className="relative h-[350px] ">
            <div className="absolute w-[139px] h-[27px] bg-[#A40303] left-0 top-5 text-white pt-[3px] pr-[9px] pb-[3px] pl-[9px] rounded-br-full rounded-tr-full">
              Best Seller
            </div>
            <div className="absolute right-5 top-5">
              <img src={heart} className="w-[20px] h-[20px]"></img>
            </div>
          </div>
          <div className="flex flex-col h-[100px]">
            <div className="text-[16px]">Rose Gold Earrings with alloy</div>
            <div class="flex items-center gap-2 mb-2">
              <span class="font-semibold text-[22px]">₹1,999</span>
              <span class="line-through text-[16px] text-[#878B94]">
                ₹2,999
              </span>
            </div>
            <div className="flex justify-center text-[10px] items-center">
              (4)
            </div>
          </div>
          <div>
            <button className=" w-full bg-[#CA8787] text-white font-semibold py-2">
              Add to Cart
            </button>
          </div>
        </div>
        <div className="hidden md:flex justify-center items-center col-span-1">
          <button className=" rounded-full">
            <img
              src={right}
              className=" rounded-full w-[58px] h-[58px] flex justify-center items-center bg-[#F6F5F2]"
            ></img>
          </button>
        </div>
      </div>

      <div className="flex justify-center items-center text-[42px] mt-[20px] font-semibold">
        Top pics for you
      </div>
      <div className="grid grid-cols-4 md:grid-cols-10 gap-5">
        <div className="hidden md:flex justify-center items-center col-span-1">
          <button className=" rounded-full">
            <img
              src={left}
              className=" rounded-full w-[58px] h-[58px] flex justify-center items-center bg-[#F6F5F2]"
            ></img>
          </button>
        </div>
        <div className="col-span-2 h-[500px] ">
          <div className="relative h-[350px] ">
            <div className="absolute w-[139px] h-[27px] bg-[#A40303] left-0 top-5 text-white pt-[3px] pr-[9px] pb-[3px] pl-[9px] rounded-br-full rounded-tr-full">
              Best Seller
            </div>
            <div className="absolute right-5 top-5">
              <img src={heart} className="w-[20px] h-[20px]"></img>
            </div>
          </div>
          <div className="flex flex-col h-[100px]">
            <div className="text-[16px]">Rose Gold Earrings with alloy</div>
            <div class="flex items-center gap-2 mb-2">
              <span class="font-semibold text-[22px]">₹1,999</span>
              <span class="line-through text-[16px] text-[#878B94]">
                ₹2,999
              </span>
            </div>
            <div className="flex justify-center text-[10px] items-center">
              (4)
            </div>
          </div>
          <div>
            <button className=" w-full bg-[#CA8787] text-white font-semibold py-2">
              Add to Cart
            </button>
          </div>
        </div>
        <div className="col-span-2 h-[500px] ">
          <div className="relative  h-[350px] ">
            <div className="absolute w-[139px] h-[27px] bg-[#A40303] left-0 top-5 text-white pt-[3px] pr-[9px] pb-[3px] pl-[9px] rounded-br-full rounded-tr-full">
              Best Seller
            </div>
            <div className="absolute right-5 top-5">
              <img src={heart} className="w-[20px] h-[20px]"></img>
            </div>
          </div>
          <div className="flex flex-col h-[100px]">
            <div className="text-[16px]">Rose Gold Earrings with alloy</div>
            <div class="flex items-center gap-2 mb-2">
              <span class="font-semibold text-[22px]">₹1,999</span>
              <span class="line-through text-[16px] text-[#878B94]">
                ₹2,999
              </span>
            </div>
            <div className="flex justify-center text-[10px] items-center">
              (4)
            </div>
          </div>
          <div>
            <button className=" w-full bg-[#CA8787] text-white font-semibold py-2">
              Add to Cart
            </button>
          </div>
        </div>
        <div className="col-span-2 h-[500px]">
          <div className="relative h-[350px] ">
            <div className="absolute w-[139px] h-[27px] bg-[#A40303] left-0 top-5 text-white pt-[3px] pr-[9px] pb-[3px] pl-[9px] rounded-br-full rounded-tr-full">
              Best Seller
            </div>
            <div className="absolute right-5 top-5">
              <img src={heart} className="w-[20px] h-[20px]"></img>
            </div>
          </div>
          <div className="flex flex-col h-[100px]">
            <div className="text-[16px]">Rose Gold Earrings with alloy</div>
            <div class="flex items-center gap-2 mb-2">
              <span class="font-semibold text-[22px]">₹1,999</span>
              <span class="line-through text-[16px] text-[#878B94]">
                ₹2,999
              </span>
            </div>
            <div className="flex justify-center text-[10px] items-center">
              (4)
            </div>
          </div>
          <div>
            <button className=" w-full bg-[#CA8787] text-white font-semibold py-2">
              Add to Cart
            </button>
          </div>
        </div>
        <div className="col-span-2 h-[500px] ">
          <div className="relative h-[350px] ">
            <div className="absolute w-[139px] h-[27px] bg-[#A40303] left-0 top-5 text-white pt-[3px] pr-[9px] pb-[3px] pl-[9px] rounded-br-full rounded-tr-full">
              Best Seller
            </div>
            <div className="absolute right-5 top-5">
              <img src={heart} className="w-[20px] h-[20px]"></img>
            </div>
          </div>
          <div className="flex flex-col h-[100px]">
            <div className="text-[16px]">Rose Gold Earrings with alloy</div>
            <div class="flex items-center gap-2 mb-2">
              <span class="font-semibold text-[22px]">₹1,999</span>
              <span class="line-through text-[16px] text-[#878B94]">
                ₹2,999
              </span>
            </div>
            <div className="flex justify-center text-[10px] items-center">
              (4)
            </div>
          </div>
          <div>
            <button className=" w-full bg-[#CA8787] text-white font-semibold py-2">
              Add to Cart
            </button>
          </div>
        </div>
        <div className=" hidden md:flex justify-center items-center col-span-1">
          <button className=" rounded-full">
            <img
              src={right}
              className=" rounded-full w-[58px] h-[58px] flex justify-center items-center bg-[#F6F5F2]"
            ></img>
          </button>
        </div>
      </div>
    </div>
  )
}

export default SimilarProducts