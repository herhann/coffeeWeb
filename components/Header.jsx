import React, { useState } from "react";
import { Link } from "react-router-dom";

export const Header = () => {
  const [activePage, setActivePage] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { name: "Ana Sayfa", id: "" },
    { name: "Hakkımızda", id: "about-us" },
    { name: "Kahvelerimiz", id: "coffees" },
    { name: "İletişim", id: "contact-us" },
  ];

  return (
    <div className="bg-[#024f25] sticky top-0 z-50 p-3">
      <div className="hidden lg:flex flex-row items-center">
        <div className="flex-1 flex justify-center lg:justify-start">
          <p className="text-2xl lg:text-3xl font-semibold text-white">
            Kahve Fabrikası
          </p>
        </div>
        <div className="flex-2 flex justify-center">
          <div className="flex flex-row space-x-8">
            {navItems.map((item) => (
              <Link
                to={`/${item.id === "" ? "" : item.id}`}
                key={item.id}
                className={`text-base p-2 hover:text-gray-200 no-underline cursor-pointer transition-colors ${
                  activePage === item.id
                    ? "border-b-2 border-white text-white"
                    : "text-white"
                }`}
                onClick={() => setActivePage(item.id)}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex-1 flex justify-end">
          <div className="flex flex-row items-center space-x-3">
            <div className="px-4 py-2 rounded-md cursor-pointer hover:bg-[#035a2b] transition-colors">
              <p className="text-white text-sm hover:text-gray-200">Kayıt Ol</p>
            </div>
            <div className="bg-white hover:bg-gray-200 rounded-md px-4 py-2 cursor-pointer transition-colors">
              <p className="text-black text-sm font-medium">Giriş Yap</p>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:hidden flex items-center justify-between">
        <div>
          <p className="text-xl font-semibold text-white">Kahve Fabrikası</p>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="text-white p-2 hover:bg-[#035a2b] rounded-md transition-colors"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isMobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>
      {isMobileMenuOpen && (
        <div className="lg:hidden mt-4 pb-4">
          <div className="flex flex-col space-y-3 mb-4">
            {navItems.map((item) => (
              <Link
                to={`/${item.id === "" ? "" : item.id}`}
                key={item.id}
                className={`text-base p-2 hover:text-gray-200 no-underline cursor-pointer transition-colors ${
                  activePage === item.id
                    ? "border-l-4 border-white text-white bg-[#035a2b]"
                    : "text-white"
                }`}
                onClick={() => {
                  setActivePage(item.id);
                  setIsMobileMenuOpen(false);
                }}
              >
                {item.name}
              </Link>
            ))}
          </div>
          <div className="flex flex-col space-y-2">
            <div className="text-center py-2 rounded-md cursor-pointer hover:bg-[#035a2b] transition-colors">
              <p className="text-white text-sm">Kayıt Ol</p>
            </div>
            <div className="bg-white hover:bg-gray-200 rounded-md text-center py-2 cursor-pointer transition-colors">
              <p className="text-black text-sm font-medium">Giriş Yap</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};