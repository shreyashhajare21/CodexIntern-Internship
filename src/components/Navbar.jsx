import { useState } from "react";
import React from "react";
import { FaArrowDown } from "react-icons/fa";
import Login from "./Login";

const Navbar = ({ openLogin }) => {
  const [showCollege, setShowCollege] = useState(false);
  const [showWorking, setShowWorking] = useState(false);

  return (
    <div className="navbar h-28 bg-black flex flex-col relative">
      <div className="upper h-12 text-white flex text-center items-center justify-center bg-gradient-to-r from-pink-300 via-purple-300 via-blue-300 via-green-300 to-yellow-300">
        <span>
          Become AI ready{" "}
          <a href="#h" className="underline cursor-pointer hover:text-red-600">
            check our AI courses
          </a>
        </span>
      </div>

      <nav className="lower flex items-center justify-between bg-white px-10 h-16 relative">
        <div>
          <img
            src="https://files.codingninjas.in/new_cn_logo-29829.svg"
            alt="Logo"
            className="h-8"
          />
        </div>

        <div
          className="relative"
          onMouseEnter={() => setShowWorking(true)}
          onMouseLeave={() => setShowWorking(false)}
        >
          <div className="flex items-center gap-1 cursor-pointer px-2 py-1 rounded-md hover:bg-gray-200">
            For working professionals <FaArrowDown className="text-sm" />
          </div>

          {showWorking && (
            <div className="absolute top-16 left-0 bg-white shadow-lg w-[700px] p-6 rounded-lg flex gap-6 animate-fadeIn z-50">
              <div className="w-1/3 border-r pr-4">
                <h2 className="font-semibold mb-2">Domains</h2>
                <div className="flex flex-col gap-3">
                  <span className="cursor-pointer hover:text-orange-500">
                    Data Science
                  </span>
                  <span className="cursor-pointer hover:text-orange-500">
                    Cloud Computing
                  </span>
                  <span className="cursor-pointer hover:text-orange-500">
                    Cybersecurity
                  </span>
                  <span className="cursor-pointer hover:text-orange-500">
                    DevOps
                  </span>
                </div>
              </div>

              <div className="flex-1">
                <h2 className="font-semibold mb-2">Professional Courses</h2>

                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-2">
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/5968/5968252.png"
                      className="h-8"
                    />
                    <div>
                      <h3 className="font-semibold">
                        Advanced Certification in Cloud Computing
                      </h3>
                      <p className="text-sm text-gray-600">
                        E&ICT, IIT Roorkee
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/1822/1822439.png"
                      className="h-8"
                    />
                    <div>
                      <h3 className="font-semibold">
                        Cybersecurity & Ethical Hacking Program
                      </h3>
                      <p className="text-sm text-gray-600">IIT Kanpur</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <div
          className="relative"
          onMouseEnter={() => setShowCollege(true)}
          onMouseLeave={() => setShowCollege(false)}
        >
          <div className="flex items-center gap-1 cursor-pointer px-2 py-1 rounded-md hover:bg-gray-200">
            For College Students <FaArrowDown className="text-sm" />
          </div>

          {showCollege && (
            <div className="absolute top-16 left-0 bg-white shadow-lg w-[700px] p-6 rounded-lg flex gap-6 animate-fadeIn z-50">
              <div className="w-1/3 border-r pr-4">
                <h2 className="font-semibold mb-2">Domain</h2>
                <div className="flex flex-col gap-3">
                  <span className="cursor-pointer hover:text-orange-500">
                    Data Analytics
                  </span>
                  <span className="cursor-pointer hover:text-orange-500">
                    Generative AI
                  </span>
                  <span className="cursor-pointer hover:text-orange-500">
                    Full Stack Development
                  </span>
                </div>
              </div>

              <div className="flex-1">
                <h2 className="font-semibold mb-2">Certification with IIT</h2>

                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-2">
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/1822/1822445.png"
                      className="h-8"
                    />
                    <div>
                      <h3 className="font-semibold">
                        Training & Internship Program in Data Analytics
                      </h3>
                      <p className="text-sm text-gray-600">
                        Vishleshan i-hub, IIT Patna
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/1822/1822448.png"
                      className="h-8"
                    />
                    <div>
                      <h3 className="font-semibold">
                        PG Certification in Data Analytics with GenAI
                      </h3>
                      <p className="text-sm text-gray-600">
                        E&ICT, IIT Guwahati
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={openLogin}
          className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-bold hover:opacity-80"
        >
          Login
        </button>
      </nav>
    </div>
  );
};

export default Navbar;
