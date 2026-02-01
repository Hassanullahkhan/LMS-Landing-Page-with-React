import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faCircleUser,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsActive(true);
      } else {
        setIsActive(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div>
      <nav
        className={`w-full flex justify-between items-center px-[2%] lg:px-[10%] sm:px-[8%] h-22.5 fixed top-0 left-0 right-0 z-50
    border border-[#045eb014] tranition-all duration-500 
    ${isActive ? "bg-white shadow-lg" : ""}`}
      >
        <div className="nav-left flex items-center ">
          <div className="nav-logo">
            <Link to="/">
              <h1 className="text-3xl font-semibold text-gray-800">
                LearnEducourse
              </h1>
            </Link>
          </div>
          <ul className="hidden md:flex gap-8 items-center ms-22 nav-menu ">
            <li className="relative px-4 py-1.5 group">
              <Link
                className="font-semibold text-md relative z-1 group-hover:text-gray-500 transition-colors duration-300"
                to="/home"
              >
                Home
              </Link>
            </li>

            <li className="relative px-4 py-1.5 group">
              <Link
                className="font-semibold text-md relative z-1 group-hover:text-gray-500 transition-colors duration-300"
                to="/about"
              >
                About
              </Link>
            </li>

            <li className="relative px-4 py-1.5 group">
              <Link
                className="font-semibold text-md relative z-1 group-hover:text-gray-500 transition-colors duration-300"
                to="/courses"
              >
                Courses
              </Link>
            </li>

            <li className="relative px-4 py-1.5 group">
              <Link
                className="font-semibold text-md relative z-1 group-hover:text-gray-500 transition-colors duration-300"
                to="/blog"
              >
                Blog
              </Link>
            </li>

            <li className="relative px-4 py-1.5 group">
              <Link
                className="font-semibold text-md relative z-1 group-hover:text-gray-500 transition-colors duration-300"
                to="/contact"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
        <div className="nav-right flex gap-2 items-center">
          <div className="user text-xl min-h-10 bg-white hover:bg-[#006dca] hover:text-white transition-colors duration-300 shadow-xl flex justify-center items-center rounded-full cursor-pointer">
            <Link to="/login">
              <FontAwesomeIcon icon={faCircleUser} />
            </Link>
          </div>
          <div
            onClick={() => setIsOpen(true)}
            className="open-sidebar min-h-10 min-w-10 text-xl bg-white hover:bg-[#006dca] hover:text-white transition-colors duration-300 shadow-xl p-1 justify-center items-center rounded-full flex md:hidden"
          >
            <FontAwesomeIcon icon={faBars} />
          </div>
        </div>
      </nav>

      <div className={`sidebar overflow-y-scroll ${isOpen ? "active" : ""}`}>
        <div className="">
          <Link to="/">
            <h1 className="text-xl font-semibold">
              Learning Management System
            </h1>
          </Link>
        </div>
        <ul className="flex gap-6 items-start flex-col pt-10 w-full">
          <li className="relative w-full">
            <Link
              to="/"
              className="font-bold text-gray-700 hover:text-[#006dca] transition-colors duration-300 text-md relative uppercase text-5xl border-b border-gray-300 pb-2 w-full block"
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              to="/About"
              className="font-bold text-gray-700 hover:text-[#006dca] transition-colors duration-300 text-md relative uppercase text-5xl border-b border-gray-300 pb-2 w-full block"
            >
              About
            </Link>
          </li>{" "}
          <li>
            <Link
              to="/Courses"
              className="font-bold text-gray-700 hover:text-[#006dca] transition-colors duration-300 text-md relative uppercase text-5xl border-b border-gray-300 pb-2 w-full block"
            >
              Courses
            </Link>
          </li>
          <li>
            <Link
              to="/Blog"
              className="font-bold text-gray-700 hover:text-[#006dca] transition-colors duration-300 text-md relative uppercase text-5xl border-b border-gray-300 pb-2 w-full block"
            >
              Blog
            </Link>
          </li>
          <li>
            <Link
              to="/Contact"
              className="font-bold text-gray-700 hover:text-[#006dca] transition-colors duration-300 text-md relative uppercase text-5xl border-b border-gray-300 pb-2 w-full block"
            >
              Contact
            </Link>
          </li>
        </ul>

        <div
          className="close-btn absolute top-5 right-10 text-2xl md:text-3xl cursor-pointer"
          onClick={() => setIsOpen(false)}
        >
          <FontAwesomeIcon icon={faXmark} />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
