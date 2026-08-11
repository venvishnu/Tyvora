import { Feather, Leaf, ShieldCheck, Shirt } from "lucide-react";
import React from "react";

const Home = () => {
  return (
    <>
      <div>
        <div className="hero-image bg-no-repeat h-[100vh] bg-cover bg-center">
          <div className="w-2/3 h-[95vh] flex flex-col justify-center gap-4 items-center">
            <img className="w-[700px] object-contain" src="images/logo2.png" />
            <h2 className="text-gray-100 text-3xl font-bold">
              PREMIUM PLAIN T-SHIRTS
            </h2>
            <spam className="text-gray-100 text-lg font-semibold">
              Minimal. Premium. Timeless.
            </spam>
            <small className="w-[350px] text-gray-100 text-base">
              At TYVORA, we focus on high-quality 100% pure cotton T-shirts
              desgined for everyday comfort and modern style
            </small>
            <button className="mt- border px-8 py-3 text-md rounded border-none hover:bg-[#3A393A] bg-[#090908] font-semibold text-white">
              SHOP NOW
            </button>
          </div>
        </div>
      </div>
      <div className="bg-gray-100 text-[#090908]">
        <div className="grid grid-cols-4">
          <div className="flex items-center my-10 h-24 border-r border-gray-600 p-12 gap-2">
            <Leaf strokeWidth="1.5px" size={60} />
            <div className="text-left">
              <p className="text-base font-bold">100% PURE COTTON</p>
              <p className="text-sm font-medium">
                High Quality Cotton For Ultimate
              </p>
            </div>
          </div>
          <div className="flex items-center my-10 h-24 border-r border-gray-600 p-12 gap-2">
            <Feather strokeWidth="1.5px" size={60} />
            <div className="text-left">
              <h2 className="text-base font-bold">SOFT & COMFORTABLE</h2>
              <p className="text-sm font-medium">
                Feel Light, Smooth And Gentle On Skin{" "}
              </p>
            </div>
          </div>
          <div className="flex items-center my-10 h-24 border-r border-gray-600 p-12 gap-2">
            <ShieldCheck strokeWidth="1.5px" size={60} />
            <div className="text-left">
              <h2 className="text-base font-bold">LONG LASTING QUALITY</h2>
              <p className="text-sm font-medium">
                Durable Stitching And Premium fabric
              </p>
            </div>
          </div>
          <div className="flex items-center my-10 h-24 p-12 gap-2">
            <Shirt strokeWidth="1.5px" size={60}  />
            <div className="text-left">
              <h2 className="text-base font-bold">MINIMAL DESIGN</h2>
              <p className="text-sm font-medium">
                Clean, Simple And Always In Style
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-slate-50">
        <div className="flex justify-center p-20">
          <h1 className=" border-b-[5px] border-b-gray-400 uppercase font-bold text-3xl items-center">
            our Products
          </h1>
        </div>
        <div className="flex justify-around text-center gap-2 pb-20">
          <div className="w-1/4 shadow-lg shadow-slate-700 rounded-md  hover:translate-y-1 ">
            <img
              className="w-80 object-contain h-[400px] m-auto"
              src="images/tshirt.jpg"
              alt=""
            />
            <h1 className="uppercase font-bold text-lg">Plain t-shirts</h1>
            <p className="capitalize pb-2 text-sm font-medium">
              premium everyday comfort
            </p>
          </div>
          <div className="w-1/4 shadow-lg shadow-slate-700 rounded-md  hover:translate-y-1">
            <img
              className="w-80 object-contain h-[400px] m-auto"
              src="images/6a7955f74ecb0b7ee2837cb3aba6c7ef.jpg"
              alt=""
            />
            <h1 className="uppercase font-bold text-lg">
              100% pure cotton t-shirts
            </h1>
            <p className="capitalize text-sm font-medium">
              pure cotton. pure comfort.
            </p>
          </div>
          <div className="w-1/4 shadow-lg shadow-slate-700 rounded-md hover:translate-y-1">
            <img
              className="w-80 object-contain h-[400px] m-auto"
              src="images/b7b3f71a-dc40-4730-8c5d-5a467cd64da8.jpg"
              alt=""
            />
            <h1 className="uppercase font-bold text-lg">oversized t-shirts</h1>
            <p className="capitalize text-sm font-medium">
              relexed fit. modern look.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
