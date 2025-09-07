import React from "react";

function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Overlay background */}
      <div
        className={`fixed inset-0 bg-white bg-opacity-50 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={onClose}
      ></div>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-[#CA8787] shadow-lg transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-4 flex justify-between items-center">
          <button onClick={onClose} className="text-2xl">
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div className=" text-white border-b-2 p-2 ">
            Add Account
          </div>
          <div className=" text-white border-b-2 p-2 ">
            Gold jewellery
          </div>
          <div className=" text-white border-b-2 p-2 ">
            Silver Jewellry
          </div>
          <div className=" text-white border-b-2 p-2 ">
            Trending Collections
          </div>
          <div className=" text-white border-b-2 p-2 ">
            Gifts
          </div>
          <div className=" text-white border-b-2 p-2 ">
            Shop by Occasion
          </div>
          <div className=" text-black bg-white  p-2 ">
            <button>
                Login / SignUp
            </button>
          </div>
          
        </div>
      </div>
    </>
  );
}

export default Sidebar;
