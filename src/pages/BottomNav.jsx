import React from "react";
import { NavLink } from "react-router-dom";
// LuHome -> LuHouse ga, LuStore -> LuShoppingBag ga almashtirildi
import { LuHouse, LuShoppingBag, LuPlus, LuHeart, LuCar } from "react-icons/lu";
import { FaTelegramPlane } from "react-icons/fa";

const BottomNav = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#0f192b] backdrop-blur-lg border-t border-slate-200/80 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <div className="max-w-md mx-auto px-2 h-16 flex justify-between items-center relative">
        {/* 1. Asosiy */}
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center flex-1 py-1 transition-all duration-200 ${
              isActive
                ? "text-[#FC3607] font-semibold"
                : "text-slate-400 hover:text-slate-600"
            }`
          }
        >
          <LuHouse className="text-xl mb-0.5" />
          <span className="text-[10px]">Asosiy</span>
        </NavLink>

        {/* 2. Bozor */}
        <NavLink
          to="/bozor"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center flex-1 py-1 transition-all duration-200 ${
              isActive
                ? "text-[#FC3607] font-semibold"
                : "text-slate-400 hover:text-slate-600"
            }`
          }
        >
          <LuShoppingBag className="text-xl mb-0.5" />
          <span className="text-[10px]">All Cars</span>
        </NavLink>

        {/* 3. AvtoTek Bozor */}
        <NavLink
          to="/avtotek"
          className={({ isActive }) =>
            `flex flex-col items-center rounded-2xl justify-center flex-1 py-1 transition-all duration-200 ${
              isActive
                ? "text-[#FC3607] font-semibold"
                : "text-slate-400 hover:text-slate-600"
            }`
          }
        >
          <img
            src="https://i.ibb.co/4nB8X0P6/photo-1788431459911-0.webp"
            alt="AvtoTek"
            className=" h-[40px] rounded-[5px] p-[3px]  bg-white "
          />
          <span className="text-[10px] text-center"></span>
        </NavLink>

        {/* 4. Likelar */}
        <NavLink
          to="/favorites"
          className={({ isActive }) =>
            `flex flex-col items-center justify-center flex-1 py-1 transition-all duration-200 ${
              isActive
                ? "text-[#FC3607] font-semibold"
                : "text-slate-400 hover:text-slate-600"
            }`
          }
        >
          <LuHeart className="text-xl mb-0.5" />
          <span className="text-[10px]">Likelar</span>
        </NavLink>

        {/* 5. Telegram */}
        <a
          href="https://t.me/avtotekuz"
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center flex-1 py-1 text-slate-400 hover:text-sky-500 transition-all duration-200"
        >
          <FaTelegramPlane className="text-xl mb-0.5 text-sky-500" />
          <span className="text-[10px]">Telegram</span>
        </a>
      </div>
    </div>
  );
};

export default BottomNav;
