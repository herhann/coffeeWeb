import React from "react";
import { Link } from "react-router-dom";

const Offers = () => {
  const offers = [
    {
      id: 1,
      discount: 10,
      header: "Sıcak İçeceklerde %10 indirim",
      details:
        "Sıcak içeceklerde geçerli olan bu kampanya ile kahve keyfinizi artırın!",
      photo: "../src/assets/sicakIcecek.png",
    },
    {
      id: 2,
      discount: 20,
      header: "Soğuk İçeceklerde %20 indirim",
      details:
        "Soğuk içeceklerde yazın tadını çıkarın, %20 indirim fırsatını kaçırmayın!",
      photo: "../src/assets/sogukIcecek.png",
    },
    {
      id: 3,
      discount: 15,
      header: "Bitkisel İçeceklerde %15 indirim",
      details: "Bitkisel içeceklerde sağlıklı bir seçim yapın, %15 indirimle!",
      photo: "../src/assets/tatliKahve.png",
    },
  ];

  return (
    <div className="py-16 bg-gradient-to-r from-amber-100 via-yellow-50 to-amber-100 rounded-3xl mx-4 my-16">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">
          🔥 Fırsatlarımızı Kaçırmayın
        </h2>
        <p className="text-gray-600 text-lg">Sınırlı süreli özel kampanyalar</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-8">
        {offers.map((i) => (
          <div
            key={i.id}
            className="group relative bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:scale-105"
          >
            {/* Special offer badge */}
            <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold z-20 shadow-lg">
              %{i.discount} İndirim
            </div>

            <div className="relative overflow-hidden">
              <img
                src={i.photo}
                alt={`Fırsat ${i.id}`}
                className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                {i.header}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                {i.details}
              </p>
              <Link
                to={`/offers/${i + 1}`}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold rounded-full hover:from-orange-600 hover:to-red-600 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Fırsatı Yakala
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Offers;
