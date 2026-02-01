import React from "react";
import { Link } from "react-router-dom";
import certimg from "../assets/certificate-img.png";

import element5 from "../assets/element-05.png";
import element6 from "../assets/element-06.png";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faTwitter,
  faInstagram,
  faPinterest,
} from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelopeOpen,
  faMap,
  faPaperPlane,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
const Footer = () => {
  return (
    <div>
      <div className="banner px-[2%] lg:px-[12%] sm:px-[8%] py-7.5 lg:py-15 relative">
        <div className="banner-content w-full z-2 bg-[#076dcb] p-5 h-75 flex justify-center items-start flex-col rounded-xl relative">
          <span className="text-white font-semibold pb-1">
            <i className="bi bi-book pe-2"></i>
            Get Certificate
          </span>
          <h2 className="text-white w-full md:w-140 text-xl sm:text-2xl lg:text-3xl md:leading-10 font-semibold pb-4">
            Get Quality Skills Certificate From the EduCourse Platform
          </h2>
          <button
            className="btn custom-btn bg-white hover:bg-black hover:text-[#076dcb] px-5 py-3 rounded-full w-fit text-sm cursor-pointer transition-colors duration-300"
            type="button"
          >
            Get Started Now
            <i className="bi bi-arrow-up-right ps-2"></i>
          </button>
          <div className="certificate-img lg:flex w-75 h-75 absolute bottom-0 right-10 xl:right-20">
            <img
              src={certimg}
              alt="certificate-img"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <img
          src={element5}
          alt="shape-image"
          className="element5 hero-shape4 absolute right-30 top-70 w-5 h-5 hidden sm:flex"
        />
        <img
          src={element6}
          alt="shape-image"
          className="element5 hero-shape6 absolute left-10 bottom-50 hidden sm:flex"
        />
      </div>

      <div className="footer px-[2%] lg:px-[12%] sm:px-[8%] pt-12.5 lg:pt-12.5 relative overflow-hidden">
        <div className="grid grid-cols-1 xl:grid-cols-5 lg:grid-cols-3 sm:grid-cols-2 gap-10 mb-8">
          <div className="w-full">
            <Link to="/">
              <h1 className="text-3xl font-semibold">LearnEducourse</h1>
            </Link>
            <p className="text-normal mt-4 text-[#404a60]">
              LearnEducaourse exceeded all my expectations! The instructors were
              not only experts
            </p>
            <div className="footer-icons flex gap-3 mt-6">
              <FontAwesomeIcon
                icon={faFacebook}
                className="text-[#006dca] cursor-pointer hover:text-black transition-colors duration-300"
              />
              <FontAwesomeIcon
                icon={faTwitter}
                className="text-[#006dca] cursor-pointer hover:text-black transition-colors duration-300"
              />
              <FontAwesomeIcon
                icon={faInstagram}
                className="text-[#006dca] cursor-pointer hover:text-black transition-colors duration-300"
              />
              <FontAwesomeIcon
                icon={faPinterest}
                className="text-[#006dca] cursor-pointer hover:text-black transition-colors duration-300"
              />
            </div>
          </div>
          <div className="w-full flex flex-col">
            <h3 className="text-[#222e48] font-semibold mb-3 text-xl">
              Navigation
            </h3>
            <Link
              to="/About"
              className="text-[#404a60] mb-1 hover:text-[#006dca] font-medium transition-colors duration-300"
            >
              About Us
            </Link>
            <Link
              to="/Courses"
              className="text-[#404a60] mb-1 hover:text-[#006dca] font-medium transition-colors duration-300"
            >
              Courses
            </Link>
            <Link
              to="/Blog"
              className="text-[#404a60] mb-1 hover:text-[#006dca] font-medium transition-colors duration-300"
            >
              Blog
            </Link>
            <Link
              to="/Contact"
              className="text-[#404a60] mb-1 hover:text-[#006dca] font-medium transition-colors duration-300"
            >
              Contact
            </Link>
          </div>
          <div className="w-full flex flex-col">
            <h3 className="text-[#222e48] font-semibold mb-3 text-xl">
              Category
            </h3>
            <Link
              to="/"
              className="text-[#404a60] mb-1 hover:text-[#006dca] font-medium transition-colors duration-300"
            >
              UI/UX Design
            </Link>
            <Link
              to="/"
              className="text-[#404a60] mb-1 hover:text-[#006dca] font-medium transition-colors duration-300"
            >
              Web Development
            </Link>
            <Link
              to="/"
              className="text-[#404a60] mb-1 hover:text-[#006dca] font-medium transition-colors duration-300"
            >
              Python Development
            </Link>
            <Link
              to="/"
              className="text-[#404a60] mb-1 hover:text-[#006dca] font-medium transition-colors duration-300"
            >
              Digital Marketing
            </Link>
            <Link
              to="/"
              className="text-[#404a60] mb-1 hover:text-[#006dca] font-medium transition-colors duration-300"
            >
              Graphic design
            </Link>
          </div>

          <div className="w-full flex flex-col">
            <h3 className="text-[#222e48] font-semibold mb-3 text-xl">
              Contact Us
            </h3>
            <div className="footer-section mb-3 flex items-center gap-5">
              <div className="footer-icons">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="hover:text-[#006dca] text-xl"
                />
              </div>
              <div className="footer-text">
                <p className="text-[#404a60] hover:text-[#006dca] font-medium transition-colors duration-300">
                  (207)555-0123
                </p>
                <p className="text-[#404a60] hover:text-[#006dca] font-medium transition-colors duration-300">
                  (704)555-0127
                </p>
              </div>
            </div>
            <div className="footer-section mb-3 flex items-center gap-5">
              <div className="footer-icons">
                <FontAwesomeIcon
                  icon={faEnvelopeOpen}
                  className="hover:text-[#006dca] text-xl"
                />
              </div>
              <div className="footer-text">
                <p className="text-[#404a60] hover:text-[#006dca] font-medium transition-colors duration-300">
                  dwallo@gmail.com
                </p>
                <p className="text-[#404a60] hover:text-[#006dca] font-medium transition-colors duration-300">
                  eduAll@gmail.com
                </p>
              </div>
            </div>

            <div className="footer-section mb-3 flex items-center gap-5">
              <div className="footer-icons">
                <FontAwesomeIcon
                  icon={faMap}
                  className="hover:text-[#006dca] text-xl"
                />
              </div>
              <div className="footer-text">
                <p className="text-[#404a60] hover:text-[#006dca] font-medium transition-colors duration-300">
                  5488 srkr Rd.
                </p>
                <p className="text-[#404a60] hover:text-[#006dca] font-medium transition-colors duration-300">
                  8745 doer Dr.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full flex flex-col">
            <h3 className="text-[#222e48] font-semibold mb-3 text-xl">
              Subscribe Here
            </h3>
            <p className="text-[#404a60] mb-6 text-sm">
              Enter your email address to register to our newsletter
            </p>
            <div className="footer-btn flex relative">
              <input
                type="email"
                placeholder="Email"
                className="w-full bg-white h-11.5 ps-5 rounded-full border border-[#ebecef] outline-none"
              />
              <button className="absolute right-1 top-0.5 rounded-full bg-[#066dca] text-white h-10 w-10 flex justify-center items-center p-3 cursor-pointer">
                <FontAwesomeIcon icon={faPaperPlane} className="btn-icon" />
              </button>
            </div>
          </div>
          <div className="border-t border-[#006dca] py-6">
            <p className="text-center text-md text-[#404a60]">
              2025 copyright All Rights Reserved By
              <a
                href="#"
                className="font-medium hover:text-[#006dca] transition-colors duration-300"
              >
                Hassan.Dev
              </a>
            </p>
          </div>
        </div>
        <img
          src={element5}
          alt="shape-image"
          className="element5 hero-shape4 absolute right-30 top-70 w-5 h-5 hidden sm:flex"
        />
        <img
          src={element6}
          alt="shape-image"
          className="element5 hero-shape6 absolute left-10 bottom-50 hidden sm:flex"
        />
      </div>
    </div>
  );
};

export default Footer;
