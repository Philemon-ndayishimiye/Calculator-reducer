import React, { useReducer, useState } from "react";
import { Actions } from "../reducer/calculator";
import calculator from "../reducer/calculator.js";

export default function Calculator() {
  const [num1, setNum1] = useState(0);
  const [num2, setNum2] = useState(0);

  const [num, dispatch] = useReducer(calculator, 0);

  const handleAdd = () => {
    dispatch({
      type: Actions.Add,
      payload: {
        num1: Number(num1),
        num2: Number(num2),
      },
    });
  };

  const handleSub = () => {};

  const handleMult = () => {};

  const handleDivide = () => {};

  return (
    <div className="ml-5">
      <input
        type="number"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
        className="w-[70px] py-2 my-3 border block"
      />

      <input
        type="number"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
        className="w-[70px] py-2 my-3 border"
      />

      <h3 className="pb-[20px]"> Answer:{num} </h3>

      <button
        onClick={handleAdd}
        className="border py-1 px-4 ml-2 cursor-pointer"
      >
        Add
      </button>
      <button
        onClick={handleSub}
        className="border py-1 px-4 ml-2 cursor-pointer"
      >
        sub
      </button>
      <button
        onClick={handleMult}
        className="border py-1 px-4 ml-2 cursor-pointer"
      >
        Multi
      </button>
      <button
        onClick={handleDivide}
        className="border py-1 px-4 ml-2 cursor-pointer"
      >
        divide
      </button>
    </div>
  );
}
