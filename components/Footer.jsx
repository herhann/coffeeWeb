import React from "react";

const Footer = () => {
  return (
    <div className="flex w-full  bg-[#024f25] text-white py-4">
      <div className="container mx-auto text-center">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Coffee Project. Tüm Hakları
          Saklıdır.
        </p>
        <p className="text-sm">
          <a href="/privacy-policy" className="text-gray-400 hover:text-white">
            Gizlilik Politikası
          </a>{" "}
          |
          <a
            href="/terms-of-service"
            className="text-gray-400 hover:text-white"
          >
            {" "}
            Hizmet Şartları
          </a>
        </p>
      </div>
    </div>
  );
};

export default Footer;
