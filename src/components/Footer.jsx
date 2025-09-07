import React from 'react'
import { 
  linkdin,
  facebook,
  insta,
} from '../assets'
function Footer() {
  return (
    <div>
         <div className="w-full  flex flex-col  bg-[#E1E1E1AD] mt-[50px]">
        <div className=" grid grid-cols-2 md:grid-cols-4 gap-[130px] mt-[100px] ml-[26px] mr-[26px] md:ml-[130px] md:mr-[130px]">
          <div>
            <h3 className="font-semibold text-red-700 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>Customer Reviews</li>
              <li>Our Blogs</li>
              <li>Store Locator</li>
              <li>Jewellery Care</li>
              <li>Join Us</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-red-700 mb-4">Details</h3>
            <ul className="space-y-2">
              <li>Shipping & Returns</li>
              <li>Privacy Policy</li>
              <li>International Shipping</li>
              <li>FAQ's and Support</li>
              <li>Terms of Service</li>
            </ul>
          </div>

          {/* Details (hidden on mobile, only show md+) */}
          <div className="hidden md:block">
            <h3 className="font-semibold text-red-700 mb-4">Details</h3>
            <ul className="space-y-2">
              <li>Shipping & Returns</li>
              <li>Privacy Policy</li>
              <li>International Shipping</li>
              <li>FAQ's and Support</li>
              <li>Terms of Service</li>
            </ul>
          </div>
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-semibold text-red-700 mb-4">Contact Us</h3>
            <p className="mb-2">
              Elegant Jewels SF-11, Ansal Fortune Arcade, K Block, K-27, Sector
              18, Noida, Uttar Pradesh 201301
            </p>
            <p className="mb-2">
              For any suggestions, queries or complaints please contact us:
            </p>
            <p className="mb-1 font-medium">Elegantjewel Private Limited</p>
            <p className="mb-1">contact@elegantjewels.com</p>
            <p>+1 (555) 123-4567</p>
          </div>
        </div>
        <div className="ml-[26px] md:ml-[130px]">
          <p className="font-medium mb-3">Our Social Links:</p>
          <div className="flex gap-4 text-red-700 text-2xl">
            <a href="#">
              <img src={linkdin} className="w-[28px] h-[28px]"></img>
            </a>
            <a href="#">
              <img src={facebook} className="w-[15px] h-[28px]"></img>{" "}
            </a>
            <a href="#">
              <img src={insta} className="w-[28px] h-[28px]"></img>{" "}
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="bg-[#E48C92] mt-[110px] text-white  text-[14px] py-3">
          <div className="ml-[26px] md:ml-[131px]">
            © 2024 Elegant Jewels. All Rights Reserved.
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer