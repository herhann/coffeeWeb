import React from 'react'

const Booking = () => {
  return (
   <div className=" bg-white relative shadow-2xl z-10 -mt-[70px] rounded-xl flex-row flex  w-[75%] h-[100%]  items-center justify-center">
          <div className="flex-1 flex flex-row  h-full">
            <div className="flex-1 h-full rounded-l-lg border-[#cfcfcf] items-start justify-start border-r-2 bg-white">
              <p className="text-gray-300 font-bold text- ml-4 mt-2 mb-4">
                İsim
              </p>
              <input
                type="text"
                placeholder="İsim Giriniz"
                className="text-black ml-4 font-semibold text-base outline-none bg-transparent placeholder-gray-500"
              />
            </div>
            <div className="flex-1 h-full  border-r-2 border-[#cfcfcf] bg-white">
              <p className="text-gray-300 font-bold text- ml-4 mt-2 mb-4">
                Telefon Numarası
              </p>
              <input
                type="text"
                placeholder="Telefon Giriniz"
                className="text-black ml-4 font-semibold text-base outline-none bg-transparent placeholder-gray-500"
              />
            </div>
            <div className="flex-1 h-full  border-r-2 border-[#cfcfcf] bg-white">
              <p className="text-gray-300 font-bold text- ml-4 mt-2 mb-4">
                İsim
              </p>
              <input
                type="text"
                placeholder="İsim Giriniz"
                className="text-black ml-4 font-semibold text-base outline-none bg-transparent placeholder-gray-500"
              />
            </div>
            <div className="flex-1 h-full  border-r-2 border-[#cfcfcf] bg-white">
              <p className="text-gray-300 font-bold text- ml-4 mt-2 mb-4">
                Tarih
              </p>
              <input
                type="text"
                placeholder="İsim Giriniz"
                className="text-black ml-4 font-semibold text-base outline-none bg-transparent placeholder-gray-500"
              />
            </div>
          </div>
          <div className="p-3 bg-green-600 hover:bg-green-900 cursor-pointer rounded-lg mx-2 ">Rezarvasyon</div>
        </div>
  )
}

export default Booking