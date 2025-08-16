import React, { useEffect, useState } from "react";
import Title from "../../components/Title";
import { getAllCoffees } from "../api/coffeeApi";
import kahveBG from "../assets/kahveBG.png";

const Coffees = () => {
  const [coffees, setCoffees] = useState([]);
  const [selectedType, setSelectedType] = useState("Tümü"); // Seçilen filtre
  const [filteredCoffees, setFilteredCoffees] = useState([]);

  const fetchCoffees = async () => {
    try {
      const data = await getAllCoffees();
      setCoffees(data);
      setFilteredCoffees(data);
      console.log("Fetched coffees:", data);
    } catch (error) {
      console.error("Error fetching coffees:", error);
    }
  };

  useEffect(() => {
    fetchCoffees();
  }, []);

  useEffect(() => {
    if (selectedType === "Tümü") {
      setFilteredCoffees(coffees);
    } else {
      setFilteredCoffees(
        coffees.filter((coffee) => coffee.type === selectedType)
      );
    }
  }, [selectedType, coffees]);

  const getUniqueTypes = () => {
    const uniqueTypes = [...new Set(coffees.map((coffee) => coffee.type))];
    return ["Tümü", ...uniqueTypes];
  };

  const handleTypeClick = (type) => {
    setSelectedType(type);
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-r from-white to-green-50">
      <Title title="Kahvelerimiz" />
      <div className="flex flex-col px-9 py-8">
        <span className="text-3xl font-serif mb-8 text-black">
          Kahve çeşitlerimiz
        </span>

        <div className="w-full bg-gray-50 shadow-2xl mb-12 rounded-xl py-4">
          <div className="flex items-center justify-start flex-wrap gap-4 px-4">
            {getUniqueTypes().map((type) => (
              <button
                key={type}
                onClick={() => handleTypeClick(type)}
                className={`text-lg font-semibold rounded-lg p-3 transition-all duration-300 ${
                  selectedType === type
                    ? "bg-green-500 text-white shadow-lg"
                    : "bg-gray-300 text-white-800 hover:bg-gray-400"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4">
          <p className="text-lg text-gray-700">
            <span className="font-semibold">{selectedType}</span> kategorisinde
            <span className="font-bold text-green-600 ml-1">
              {filteredCoffees.length}
            </span>{" "}
            kahve bulundu.
          </p>
        </div>
        <div className="grid grid-cols-5 gap-6">
          {filteredCoffees.map((coffee) => (
            <div
              key={coffee.id}
              className="bg-white shadow-xl rounded-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="w-full h-48 bg-gray-50 flex items-center justify-center">
                <img
                  src={
                    coffee.image_path
                      ? `http://localhost:3000${coffee.image_path}`
                      : kahveBG
                  }
                  alt={coffee.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    console.error(
                      "Image load error for:",
                      coffee.name,
                      coffee.image_path
                    );
                    e.target.src = kahveBG; // Fallback resim
                  }}
                />
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg text-gray-800 mb-2">
                  {coffee.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-3">
                  {coffee.description}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                    {coffee.type}
                  </span>
                  {coffee.price && (
                    <span className="font-semibold text-green-600">
                      ₺{coffee.price}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        {filteredCoffees.length === 0 && coffees.length > 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              "{selectedType}" kategorisinde kahve bulunamadı.
            </p>
          </div>
        )}

        {coffees.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Henüz kahve eklenmemiş...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Coffees;
