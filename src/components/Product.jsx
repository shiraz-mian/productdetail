import React from 'react'
import { 
  right,
  left,
  vid,
  rating,
  received,
  warrenty,
  person,
  easy,
  dots, } from '../assets'
function Product() {
  return (
    <div className='m-5'>
             <div className=" grid grid-cols-1 md:grid-cols-2 gap-4 mt-10">
                <div className="flex flex-col items-center  md:ml-[130px]">
                  <div className="w-full h-[400px] flex items-center justify-center "></div>
                  <div className=" hidden md:relative md:flex md:items-center md:justify-center w-full h-[110px]">
                    {/* Left Arrow */}
                    <button className="absolute left-0 flex items-center justify-center">
                      <img src={left} className="h-[32px] w-[32px]" alt="Prev" />
                    </button>
        
                    {/* Video / Play */}
                    <button className="flex items-center justify-center">
                      <img src={vid} className="h-[104px] w-[110px]" alt="Video" />
                    </button>
        
                    {/* Right Arrow */}
                    <button className="absolute right-0 flex items-center justify-center">
                      <img src={right} className="h-[32px] w-[32px]" alt="Next" />
                    </button>
                  </div>
                  <div className=" block md:hidden justify-center items-center">
                    <img src={dots} className=""></img>
                  </div>
                </div>
                <div className="flex flex-col ">
                  <h1 className="text-2xl">Gold-Plated Pearls Necklace </h1>
                  <h1 className="text-2xl font-semibold text-[#878B94]">
                    Made with 925 Silver
                  </h1>
        
                  <div className="flex gap-1">
                    <img src={rating} className="w-[60px] h-[28px]"></img>
                    <span className="font-semibold w-[45px] h-[29px]">(23)</span>
                  </div>
                  <div class="flex items-center gap-2 mb-2">
                    <span class="font-semibold text-3xl">₹1,600</span>
                    <span class="line-through text-[#878B94]">₹2,000</span>
                    <span class="text-green-500 font-semibold text-sm">(20% off)</span>
                  </div>
        
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[52px] gap-y-[20px]">
                    <div className="flex items-center">
                      <img src={easy} className="h-[50px] w-[50px]"></img>
                      Easy 30 Day Return
                    </div>
                    <div className="flex items-center">
                      <img src={warrenty} className="h-[50px] w-[50px]"></img> 925
                      Silver Plating
                    </div>
                    <div className="flex items-center">
                      <img src={warrenty} className="h-[50px] w-[50px]"></img> 6- Month
                      Warranty
                    </div>
                    <div className="flex items-center">
                      <img src={warrenty} className="h-[50px] w-[50px]"></img> Premium
                      Gold
                    </div>
                  </div>
        
                  <div className=" flex gap-[11px] mt-4">
                    <button className="text-[#FF8F9D] text-[20px] font-bold border-[#FF8F9D] border-[1px] pl-[32px] pr-[32px] w-[272px] h-[70px] ">
                      ADD TO CART
                    </button>
                    <button className="text-white text-[20px] font-bold bg-[#FF8F9D] border-[1px] pl-[32px] pr-[32px] w-[272px] h-[70px] ">
                      BUY NOW
                    </button>
                  </div>
                  <div className="md:w-[555px] mt-5 mb-[12px]">
                    <label class="block text-[20px] font-semibold mb-2">
                      Estimated Delivery Time
                    </label>
                    <div className="flex w-full  border border-gray-400 overflow-hidden">
                      <input
                        type="text"
                        placeholder="Enter Pincode"
                        className="flex-1 px-4 py-2 focus:outline-none"
                      />
                      <button className=" text-[#FF8F9D] px-4 py-2 font-semibold">
                        Check
                      </button>
                    </div>
                  </div>
                  <div className="border-b border-[#FF8F9D] md:w-[555px] pb-4 mb-5">
                    {/* Top row */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold">Offers</span>
                        <span className="text-gray-400">2 available</span>
                      </div>
        
                      <button className="text-[#FF8F9D] font-semibold px-4 py-2 ">
                        Check
                      </button>
                    </div>
        
                    {/* Bottom row */}
                    <p className="italic text-gray-600 mt-1">
                      Coupon can be applied at checkout
                    </p>
                  </div>
                  <div className="mb-5 gap-[12px]">
                    <label className="font-semibold text-[20px]">
                      Product Description
                    </label>
                    <div className="flex items-center gap-2">
                      <img src={received}></img>
                      <span className="font-semibold">Material: </span>
                      <span className="text-gray-400">925 Sterling Silver</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img src={received}></img>
                      <span className="font-semibold">Plating: </span>
                      <span className="text-gray-400"> 18K Gold</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img src={received}></img>
                      <span className="font-semibold">Weight: </span>
                      <span className="text-gray-400">10 grams</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <img src={received}></img>
                      <span className="font-semibold">Stone Type: </span>
                      <span className="text-gray-400">Premium Jerkin</span>
                    </div>
                  </div>
                  <div class="mb-6">
                    <h2 class="font-semibold text-[20px]">Shipping</h2>
                    <span className="text-gray-400">Get it by </span>
                    <span className="text-[#FF8F9D]">25 Sep</span>
                  </div>
        
                  <div className="border-b border-t border-[#FF8F9D] p-4 font-semibold text-[20px] mb-5 md:w-[555px]">
                    <h1>Customer Ratings</h1>
                  </div>
                  <div className="flex flex-col mb-5  ">
                    <div className="flex gap-2 mb-3">
                      <img src={person} className="w-[30px] h-[30px]"></img>
                      <span className="font-medium text-[20px]">Anu</span>
                    </div>
                    <div className="text-[#878B94] font-medium  text-[14px] mb-8">
                      15/08/24
                    </div>
                    <div className="text-[18px] text-[#2D2D2D] mb-5 md:w-[555px]">
                      Such a gorgeous necklace. Got many compliments as well. Absolutely
                      loved it
                    </div>
                    <div className="flex gap-[12px]">
                      <div className="bg-[#D9D9D9] w-[152px] h-[152px]"></div>
                      <div className="bg-[#D9D9D9] w-[152px] h-[152px]"></div>
                    </div>
                  </div>
                  <div className="border-b border-[#FF8F9D] md:w-[555px]"></div>
                  <div className="flex flex-col mt-5">
                    <div className="flex gap-2 mb-3">
                      <img src={person} className="w-[30px] h-[30px]"></img>
                      <span className="font-medium text-[20px]">Anu</span>
                    </div>
                    <div className="text-[#878B94] font-medium  text-[14px] mb-8">
                      15/08/24
                    </div>
                    <div className="text-[18px] text-[#2D2D2D] mb-5 md:w-[555px] ">
                      Looks beautiful 😻❤️❤️❤️ Go for it girls 😍💝💐 the quality is
                      good ..
                    </div>
                    <div className="flex gap-[12px]">
                      <div className="bg-[#D9D9D9] w-[152px] h-[152px]"></div>
                    </div>
                  </div>
                </div>
              </div>
    </div>
  )
}

export default Product