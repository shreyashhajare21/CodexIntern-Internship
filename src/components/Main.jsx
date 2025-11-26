import React from "react";

const Main = () => {
  return (
    <main className="bg-black w-full min-h-screen flex justify-center px-6 py-10">
      <div className="w-full max-w-7xl flex flex-col md:flex-row gap-10">

        {/* LEFT SIDE */}
        <div className="text-white flex-1 flex flex-col justify-center px-3">
          <p className="text-green-400 text-sm mb-2">Restricted by opportunities?</p>
          <h1 className="text-4xl font-bold leading-tight mb-4">
            Get the tech career <br /> you deserve. Faster.
          </h1>

          <div className="flex flex-col gap-5 mt-6">

            <div className="flex items-center gap-3">
              <span className="text-green-400 text-xl">✔</span>
              <p className="text-gray-300">128% average hike via our placement cell</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-green-400 text-xl">✔</span>
              <p className="text-gray-300">1.5 Lac+ learners cracked top tech companies</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-green-400 text-xl">✔</span>
              <p className="text-gray-300">1,400+ alumni in MAANG & unicorn startups</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE — FORM */}
        <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
          <h2 className="font-bold text-xl mb-4">Let's find the right course for you</h2>

          <form className="flex flex-col gap-4">
            
            <select className="border rounded-lg p-2">
              <option>Select your experience level</option>
              <option>Working Professional</option>
              <option>Student - Final Year</option>
              <option>Student - Pre-final Year</option>
            </select>

            <select className="border rounded-lg p-2">
              <option>Select topic of interest</option>
              <option>Data Analytics</option>
              <option>Full Stack Development</option>
              <option>Cloud Computing</option>
              <option>Generative AI</option>
            </select>

            <input
              type="text"
              placeholder="Enter your name"
              className="border rounded-lg p-2"
            />

            <input
              type="text"
              placeholder="Enter phone number"
              className="border rounded-lg p-2"
            />

            <input
              type="email"
              placeholder="Enter email"
              className="border rounded-lg p-2"
            />

            <button className="bg-orange-500 text-white p-3 rounded-lg font-semibold hover:opacity-90">
              Find your course
            </button>

          </form>
        </div>

      </div>
    </main>
  );
};

export default Main;
