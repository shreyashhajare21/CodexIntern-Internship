import React, { useState } from "react";

const Login = ({ close }) => {
  const [email, setEmail] = useState("");

  // simple email validation
  const isValidEmail = /\S+@\S+\.\S+/.test(email);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white w-[420px] rounded-xl p-6 shadow-xl relative">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <img
              src="https://www.codingninjas.com/assets-landing/images/CNLOGO.svg"
              alt="logo"
              className="w-8"
            />
            <h1 className="text-xl font-semibold">codingninjas</h1>
          </div>
          <button onClick={close} className="text-gray-500 text-sm">
            Close ✕
          </button>
        </div>

        <h2 className="text-lg font-semibold mb-4">Login with</h2>

        <button className="w-full border rounded-lg py-3 mb-4 flex items-center justify-center gap-3 text-[16px]">
          <img
            src="https://files.codingninjas.in/google-icon-19642.svg"
            alt=""
            className="w-5"
          />
          Google
        </button>

        <button className="w-full border rounded-lg py-3 mb-4 flex items-center justify-center gap-3 text-[16px]">
          <img
            src="https://files.codingninjas.in/naukri-logo-1710924674.svg"
            alt=""
            className="w-5"
          />
          Naukri
        </button>

        <div className="flex items-center gap-4 my-3">
          <span className="flex-1 h-px bg-gray-300"></span>
          <span className="text-gray-500 text-sm">OR</span>
          <span className="flex-1 h-px bg-gray-300"></span>
        </div>

        <label className="text-sm text-gray-600">Enter email</label>
        <input
          type="email"
          placeholder="Enter email here"
          className="w-full border rounded-lg py-3 px-3 mt-1 mb-5"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Button color changes based on email validity */}
        <button
          disabled={!isValidEmail}
          className={`w-full rounded-lg py-3 text-[16px] flex items-center justify-center gap-2 
          ${isValidEmail ? "bg-orange-500 text-white" : "bg-gray-200 text-gray-500"}`}
        >
          Continue →
        </button>

        <div className="absolute bottom-4 right-4">
          <img
            src="https://www.codingninjas.com/assets-landing/images/CNLOGO.svg"
            alt=""
            className="w-7 opacity-60"
          />
        </div>
      </div>
    </div>
  );
};

export default Login;
