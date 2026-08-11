import { LocationEdit, Mail, PhoneCall } from "lucide-react";
import React from "react";
import { FaInstagram, FaFacebook, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <div className="bg-black text-white">
      <div className="flex justify-around items-center p-10">
        <div className="w-[35%] border-r h-64 ">
          <img className="w-80 h-40 m-auto" src="images/logo.png" alt="" />
          <p className="w-[350px] m-auto text-base font-normal text-justify">
            TYVORA is a brand built on simplicity, quality and comfort. our
            mission is to deliver premium plain T-shirts that fit your lifestyle
            and express your identify
          </p>
        </div>
        <div className="w-[35%] border-r h-64">
          <div className="grid justify-center">
            <h1 className="text-xl pb-2 font-bold">CONTACT US</h1>
            <div className="flex gap-4 py-4 items-center">
              <Mail size={30} />
              <span className="text-lg">tyvora@gmail.com</span>
            </div>
            <div className="flex gap-4 py-4 items-center">
              <PhoneCall size={30} />
              <span className="text-lg">+91 997692725</span>
            </div>
            <div className="flex gap-4 py-4 items-center">
              <LocationEdit size={30} />
              <span className="text-lg">India</span>
            </div>
            <div className="flex gap-8 py-2">
              <Link>
                <FaInstagram size={30} />
              </Link>
              <Link>
                <FaFacebook size={30} />
              </Link>
              <Link>
                <FaWhatsapp size={30} />
              </Link>
            </div>
          </div>
        </div>
        <div className="w-[35%] px-20">
          <h1 className="text-xl font-bold">QUICK LINK</h1>
          <ul className="text-lg font-semibold">
            <li className="py-3">
              <Link>Home</Link>
            </li>
            <li className="py-3">
              <Link>Product</Link>
            </li>
            <li className="py-3">
              <Link>Contact</Link>
            </li>
            <li className="py-3">
              <Link>About</Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="w-[90%] border-t-2 m-auto text-center">
        <h1 className="py-8 font-bold text-[15px]">Copyright 2026 TYVORA. All Rights Reserved</h1>
      </div>
    </div>
  );
};

export default Footer;
