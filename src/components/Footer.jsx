import React from "react";

const Footer = () => {
  return (
    <div className="w-full bg-[#2b1b0f] text-white px-8 py-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">

        <div>
          <img
            src="https://files.codingninjas.com/new-cn-logos-31142.svg"
            className="h-8 mb-6"
            alt="logo"
          />
          <h3 className="text-sm font-semibold mb-4">Contact us</h3>

          <div className="flex flex-col gap-3 text-sm">
            <div className="flex items-center gap-2">
              <img
                src="https://files.codingninjas.com/phone-31845.svg"
                className="h-4"
              />
              <span>1800-123-3598</span>
            </div>

            <div className="flex items-center gap-2">
              <img
                src="https://files.codingninjas.com/email-fill-31846.svg"
                className="h-4"
              />
              <span>contact@codingninjas.com</span>
            </div>
          </div>

          <h3 className="text-sm font-semibold mt-6 mb-4">Our offerings</h3>

          <img
            src="https://files.codingninjas.in/new-cn-logos-4-31848.svg"
            className="h-10"
          />
        </div>

        <div className="text-sm">
          <h3 className="font-semibold mb-4">Coding Ninjas</h3>
          <ul className="space-y-2">
            <li>Careers</li>
            <li>Privacy policy</li>
            <li>Terms & conditions</li>
            <li>Pricing & refund policy</li>
            <li>Bug bounty</li>
            <li>Review</li>
            <li>Press release</li>
          </ul>
        </div>

        <div className="text-sm">
          <h3 className="font-semibold mb-4">Products</h3>
          <ul className="space-y-2">
            <li>Job Bootcamp</li>
            <li>Code 360</li>
            <li>Professional Certifications</li>
            <li>Student Certifications</li>
          </ul>
        </div>

        <div className="text-sm">
          <h3 className="font-semibold mb-4">Community</h3>
          <ul className="space-y-2">
            <li>10X Club</li>
            <li>Student Chapters</li>
            <li>Hire from us</li>
          </ul>

          <div className="flex gap-4 mt-6">
            <img
              src="https://files.codingninjas.com/group-48095591-31840.svg"
              className="h-5"
            />
            <img
              src="https://files.codingninjas.com/app-facebook-1-31841.svg"
              className="h-5"
            />
            <img
              src="https://files.codingninjas.in/group-48095609-31842.svg"
              className="h-5"
            />
            <img
              src="https://files.codingninjas.in/youtube-fill-31843.svg"
              className="h-5"
            />
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 border-t border-gray-600 pt-6 text-center text-xs">
        Copyright © Sunrise Mentors Pvt. Ltd.
      </div>
    </div>
  );
};

export default Footer;
