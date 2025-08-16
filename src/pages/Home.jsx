import React, { useEffect, useState } from "react";
import kahveBG from "../assets/kahveBG.png";
import Booking from "../../components/booking";
import { Link } from "react-router";
import Offers from "../../components/Offers";
import { getAllCoffees } from "../api/coffeeApi";

const Home = () => {
  const [coffees, setCoffees] = useState([]);
  const [displayCoffees, setDisplayCoffees] = useState([]);

  const fetchCoffees = async () => {
    try {
      const coffees = await getAllCoffees();
      const justCoffee = coffees.filter(
        (coffee) =>
          coffee.type === "Sıcak İçecek" ||
          coffee.type === "Soğuk İçecek" ||
          coffee.type === "Bitkisel İçecek"
      );
      setCoffees(coffees);

      const shuffled = [...justCoffee].sort(() => 0.5 - Math.random());
      setDisplayCoffees(shuffled.slice(0, 5));
    } catch (error) {
      console.error("Error fetching coffees:", error);
    }
  };

  useEffect(() => {
    fetchCoffees();
  }, []);

  return (
    <div className="w-screen min-h-screen bg-gradient-to-br from-amber-50 via-white to-green-50">
      <div className="w-full h-[73vh] bg-gradient-to-br from-[#024f25] via-[#036b33] to-[#024f25] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-32 right-32 w-48 h-48 bg-amber-200 rounded-full blur-3xl"></div>
        </div>

        <div className="w-full h-[75vh] flex relative z-10">
          <div className="w-full h-[75vh] flex items-center justify-center">
            <img
              src={kahveBG}
              alt="Kahve Arka Planı"
              className="w-[80%] h-[80%] object-contain drop-shadow-2xl"
            />
          </div>
          <div className="w-full h-[75vh] flex flex-col items-center justify-center px-8">
            <h1 className="text-white text-5xl font-bold mb-6 text-center leading-tight">
              Eşsiz Bir Kahve <br />
              <span className="text-amber-300">Deneyimi</span> İçin <br />
              Doğru Adres
            </h1>
            <p className="text-green-100 text-xl text-center max-w-md">
              Kahve detayları için aşağı kaydırın
            </p>
            <div className="mt-8 animate-bounce">
              <svg
                className="w-6 h-6 text-amber-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 w-full h-20 bg-gradient-to-t from-white to-transparent"></div>
      </div>
      <div className="w-full py-8   flex items-center justify-center relative -mt-5 z-20">
        <Booking />
      </div>
      <div className="w-full min-h-screen bg-gradient-to-b from-white to-amber-50 px-8">
        <div className="text-center py-16">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-green-700 via-amber-600 to-green-700 bg-clip-text text-transparent mb-6">
            Kahve Fabrikası Hoş Geldiniz
          </h2>
          <p className="text-gray-600 text-xl max-w-3xl mx-auto leading-relaxed">
            Kahve, sadece bir içecek değil, aynı zamanda bir deneyimdir. Bizimle
            bu eşsiz kahve yolculuğuna çıkın ve her yudumda farklı bir hikaye
            keşfedin.
          </p>
        </div>

        {/* Coffee Cards - Backend verilerini kullan */}
        <div className="py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {displayCoffees.map((coffee, i) => (
              <div
                key={coffee.id}
                className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-green-400/20 via-transparent to-amber-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"></div>
                <div className="relative overflow-hidden rounded-t-3xl">
                  <img
                    src={
                      coffee.image_path
                        ? `http://localhost:3000${coffee.image_path}`
                        : ``
                    }
                    alt={coffee.name}
                    className="w-full h-48  object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 relative z-20">
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {coffee.name}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {coffee.description}
                  </p>
                  <div className="mb-4">
                    <span className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
                      {coffee.type}
                    </span>
                  </div>
                  <Link
                    to={`/coffees/${coffee.id}`}
                    className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-600 to-amber-600 text-white font-semibold rounded-full hover:from-green-700 hover:to-amber-700 transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    Detaylar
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
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            ))}

            <div className="group relative bg-gradient-to-br from-green-600 to-amber-600 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-2">
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="flex flex-col items-center justify-center h-full p-6 text-center min-h-[320px]">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Daha Fazla Kahve
                </h3>
                <p className="text-white/90 text-sm mb-6 max-w-xs">
                  {coffees.length > 5
                    ? `${
                        coffees.length - 5
                      } adet daha kahve keşfetmeyi bekliyor!`
                    : "Tüm kahve çeşitlerimizi keşfedin!"}
                </p>
                <Link
                  to="/coffees"
                  className="inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-full hover:bg-white/30 transition-all duration-300 border border-white/30"
                >
                  Tümünü Gör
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
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>

        <Offers />

        <div className="text-center py-16">
          <h3 className="text-3xl font-bold text-gray-800 mb-8">
            Bizi Sosyal Medyada Takip Edin
          </h3>
          <div className="flex justify-center space-x-6">
            {["Instagram", "Facebook", "Twitter"].map((platform, i) => (
              <a
                key={platform}
                className="group flex items-center cursor-pointer space-x-2 bg-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-amber-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">
                    {platform[0]}
                  </span>
                </div>
                <span className="text-gray-700 font-medium group-hover:text-green-600 transition-colors">
                  {platform}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
