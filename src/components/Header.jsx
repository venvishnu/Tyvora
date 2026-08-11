import React from "react";
import { Link } from "react-router-dom";
import { LogInIcon, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useState } from "react";
const Header = () => {
  const [open, setopen] = useState(false);
  const isAuthentication = false;
  return (
    <>
      <nav className="bg-black font-semibold px-4">
        <div className="max-w-7xl mx-auto flex justify-between">
          <Link className="">
            <img className=" w-48 h-20" src="images/tyvora.png" />
          </Link>
          <div className="hidden md:flex text-sm gap-8 items-center text-slate-100 ">
            <Link to="/">HOME</Link>
            <Link to="/">PRODUCTS</Link>
            <Link to="/">ABOUT</Link>
            <Link to="/">CONTACT</Link>
          </div>
          <div className="flex items-center">
            <form className="hidden md:flex bg border rounded">
              <input
                className="outline-none px-2 py-2 w-40 text-sm"
                type="text"
                placeholder="Enter Product"
              />
              <button className="bg-white text-black px-2">
                <Search size={18} />
              </button>
            </form>
          </div>
          <div className="flex items-center gap-4 text-slate-100 ">
            {!isAuthentication ? (
              <Link className="flex gap-1">
                <span>Login/Signup</span>
                <User />
              </Link>
            ) : (
              <LogInIcon />
            )}
            <Link className="flex gap-1 relative">
              <span>Carts</span>
              <ShoppingBag size="25" />
              <span className="absolute -top-2 -right-2 text-center rounded-xl text-sm min-w-5 h-5 bg-red-600">
                5
              </span>
            </Link>
            <button
              onClick={() => {
                setopen(!open);
              }}
              className="md:hidden"
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
          <div className={ `w-full text-slate-100 transition-all duration-300 overflow-hidden ease-in-out bg-black flex flex-col md:hidden float-end text-center ${open? " opacity-100 translate-y-0.5":"opacity-0 translate-y-2"}`}>
        <Link onClick={()=>{setopen(false)}} to="/">HOME</Link>
        <Link onClick={()=>{setopen(false)}} to="/">PRODUCTS</Link>
        <Link onClick={()=>{setopen(false)}} to="/">ABOUT</Link>
        <Link onClick={()=>{setopen(false)}} to="/">CONTACT</Link>
      </div>
      </nav>
    </>
  );
};

export default Header;
