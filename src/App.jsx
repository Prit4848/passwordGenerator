import React, { useCallback, useEffect, useState, useRef } from "react";

const App = () => {
  const [length, setlength] = useState(8);
  const [numberInsert, setnumberInsert] = useState(false);
  const [charInsert, setcharInsert] = useState(false);
  const [password, setpassword] = useState("");
  const passwordRef = useRef(null);

  const changePassword = useCallback(() => {
    let len = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numberInsert) {
      str += "0123456789";
    }
    if (charInsert) {
      str += "!@#$%^&*()_+=-`~[]{}|;:.<>/?";
    }

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      len += str.charAt(char);
    }

    setpassword(len);
  }, [length, numberInsert, charInsert]);

  const copyText = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    changePassword();
  }, [numberInsert, charInsert, length, changePassword]);

  return (
    <div className="bg-gray-700 grid place-items-center mt-9 mx-4 sm:mx-10 lg:mx-40 border-none rounded-lg p-4 sm:p-8 gap-5">
      <h1 className="text-2xl sm:text-3xl lg:text-4xl text-white text-center">
        Password Generator
      </h1>

      {/* Password field and copy button */}
      <div className="flex flex-col sm:flex-row w-full max-w-xl">
        <input
          ref={passwordRef}
          type="text"
          value={password}
          readOnly
          className="bg-gray-500 flex-1 h-12 border-none rounded-t-lg sm:rounded-l-lg sm:rounded-t-none text-orange-500 p-2 text-lg"
        />
        <button
          onClick={copyText}
          className="bg-blue-700 text-white h-12 w-full sm:w-28 rounded-b-lg sm:rounded-r-lg sm:rounded-b-none active:bg-blue-950"
        >
          COPY
        </button>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row text-orange-500 gap-6 sm:gap-10">
        {/* Length Slider */}
        <div className="flex flex-col sm:flex-row items-center gap-2">
          <input
            type="range"
            min={8}
            max={100}
            value={length}
            onChange={(e) => setlength(Number(e.target.value))}
            className="w-40 sm:w-56"
          />
          <p className="text-sm sm:text-base">Length : {length}</p>
        </div>

        {/* Number Checkbox */}
        <div className="flex items-center gap-2">
          <label className="text-sm sm:text-base">Number</label>
          <input
            type="checkbox"
            checked={numberInsert}
            onChange={() => setnumberInsert((prev) => !prev)}
            className="w-4 h-4"
          />
        </div>

        {/* Character Checkbox */}
        <div className="flex items-center gap-2">
          <label className="text-sm sm:text-base">Character</label>
          <input
            type="checkbox"
            checked={charInsert}
            onChange={() => setcharInsert((prev) => !prev)}
            className="w-4 h-4"
          />
        </div>
      </div>
    </div>
  );
};

export default App;
