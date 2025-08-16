import React, { useEffect, useState } from "react";
import { PiCoffeeBeanFill } from "react-icons/pi";

const Title = (props) => {
  const [positions, setPositions] = useState([]);
  useEffect(() => {
    const beans = [];
    for (let i = 0; i < 110; i++) {
      beans.push({
        top: Math.random() * 90,
        left: Math.random() * 95, 
      });
    }
    setPositions(beans);
  }, []);
  return (
    <div className="w-screen h-56 bg-green-400 relative z-10 ">
      {positions.map((pos, index) => (
        <PiCoffeeBeanFill
          key={index}
          className="text-2xl text-white opacity-50 absolute"
          style={{
            top: `${pos.top}%`,
            left: `${pos.left}%`,
            transform: "translate(-50%, -50%)",
          }}
        />
      ))}
      <h1 className="text-4xl font-serif border-y-2 py-2 px-20 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
       {props.title}
      </h1>
    </div>
  );
};

export default Title;
