import React, { useState } from "react";

const App = () => {
  const [count, setCount] = useState(1);

  function decrementCount() {
    if (count == 1) {
      setCount(1);
    } else {
      setCount(count - 1);
    }
  }

  function incrementCount() {
    if (count == 3) {
      setCount(3);
    } else {
      setCount(count + 1);
    }
  }
  const stepChanger = (
    <>
      {count === 1 && (
        <span className="flex justify-center  text-black font-bold">
          Step 1 : Ichukwu
        </span>
      )}
      {count === 2 && (
        <span className="flex justify-center  text-black font-bold">
          Step 2 : Usman
        </span>
      )}
      {count === 3 && (
        <span className="flex justify-center text-black font-bold">
          Step 3 : Eric
        </span>
      )}
    </>
  );

  return (
    <>
      <div className="justify-center rounded-lg bg-gray-50 border-0 border-purple-500 shadow-lg mt-50 h-screen w-screen ">
        <div className="flex justify-center space-x-6 p-6 rounded-lg">
          <span className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-400 text-black font-bold">
            1
          </span>
          <span className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-400 text-black font-bold">
            2
          </span>
          <span className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-400 text-black font-bold">
            3
          </span>
        </div>

        <div>{stepChanger}</div>

        <div className="flex justify-center space-x-7">
          <button
            onClick={decrementCount}
            className="border-1 rounded-2xl h-10 w-25 medium bg-purple-800 text-white font-bold"
          >
            previous
          </button>
          <button
            onClick={incrementCount}
            className="border-1 rounded-2xl h-10 w-20 medium bg-purple-800 text-white font-bold"
          >
            next
          </button>
        </div>
      </div>
    </>
  );
};

export default App;
