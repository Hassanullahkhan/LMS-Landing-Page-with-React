import { Link } from "react-router-dom";

import element1 from "../assets/element-01.png";
import element2 from "../assets/element-02.png";
import element3 from "../assets/element-03.png";
import element4 from "../assets/element-04.png";
import element5 from "../assets/element-05.png";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHome } from "@fortawesome/free-solid-svg-icons";
import React, { useState } from "react";
import CoursesData from "../CoursesData.json";

const Courses = () => {
  const categories = ["All", ...Object.keys(CoursesData.Courses)];
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("Newest");

  const getCourses = () => {
    let selectedCourses = [];

    if (activeCategory === "All") {
      selectedCourses = Object.keys(CoursesData.Courses).flatMap((category) => {
        if (category === "Marketing")
          return CoursesData.Courses[category].slice(0, 2);
        return CoursesData.Courses[category].slice(0, 1);
      });
    } else {
      selectedCourses = CoursesData.Courses[activeCategory] || [];
    }

    // Apply sorting
    switch (sortBy) {
      case "Oldest":
        return [...selectedCourses].reverse();
      case "PriceLowHigh": // Fix indentation here
        return [...selectedCourses].sort((a, b) => a.price - b.price);
      case "PriceHighLow":
        return [...selectedCourses].sort((a, b) => b.price - a.price);
      default:
        return selectedCourses;
    }
  };

  const courses = getCourses();

  const totalCourses = Object.values(CoursesData.Courses).flat().length;

  return (
    <div>
      <div className="section-banner h-full bg-[#f3f9ff] lg:py-32 flex flex-col justify-center items-center relative">
        <h1 className="font-bold text-5xl lg:text-6xl mb-5 text-[#222e48]">
          Courses
        </h1>
        <ul className="flex items-center gap-2">
          <li className="cursor-pointer">
            <Link to="/">
              <FontAwesomeIcon icon={faHome} className="pr-1" />
              <span className="text-sm md:text-md text-[#404a60] font-semibold">
                Home /{" "}
              </span>
            </Link>
          </li>
          <li className="cursor-pointer">
            <Link to="/courses">
              <span className="text-sm md:text-md text-[#f37739] font-semibold">
                Courses
              </span>
            </Link>
          </li>
        </ul>

        <img
          src={element1}
          alt="shape-image"
          className="element1 shape1 absolute left-30 top-30 object-contain hidden md:block"
        />
        <img
          src={element2}
          alt="shape-image"
          className="element2 shape2 absolute left-20 top-60 object-contain hidden md:block"
        />
        <img
          src={element3}
          alt="shape-image"
          className="element3 shape3 absolute right-96 bottom-10 z-2 object-contain hidden lg:block"
        />
        <img
          src={element4}
          alt="shape-image"
          className="element4 shape4 absolute right-30 bottom-30 z-2 object-contain hidden lg:block"
        />
        <img
          src={element5}
          alt="shape-image"
          className="element5 shape5 absolute right-30 bottom-70 z-2 object-contain w-5 h-5 hidden sm:flex "
        />
        <img
          src={element5}
          alt="shape-image"
          className="element5 shape6 absolute left-10 bottom-50 w-5.5 hidden sm:flex "
        />
      </div>

      {/* Courses Section */}
      <div className="courses px-[2%] lg:px-[12%] sm:px-[8%] py-22.5 lg:py-37.5 bg-[#f3f9ff] relative">
        <div className="courses-content z-2 pt-10 md:pt-0 flex justify-between items-center flex-col lg:flex-row w-full gap-3">
          <h2 className="text-[#222e48] text-2xl sm:text-3xl md:text-4xl md:leading-10 font-semibold lg:w-[50%]">
            Explore 4,000+ Free Online Courses For Students
          </h2>
          <div className="lg:w-[50%] w-full">
            <p className="text-[#576070] text-sm pb-2">
              Welcome to our diverse and dynamic course catalog. we're dedicated
              to providing you with access to high-quality education
            </p>
            <Link to="/courses">
              <button
                type="button"
                className="btn font-medium bg-[#076dcb] hover:text-black text-white px-5 py-3 rounded-full w-fit text-sm cursor-pointer transition-colors duration-300"
              >
                See All Courses
                <i className="bi bi-arrow-up-right ps-2"></i>
              </button>
            </Link>
          </div>
        </div>

        {/* Sort By */}

        <div className="flex justify-between items-center flex-wrap gap-3 mb-6 cursor-pointer">
          <p className="text-gray-600">
            Showing{" "}
            <span className="font-semibold text-[#006dca]">
              {courses.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-[#006dca]">{totalCourses}</span>{" "}
            courses
          </p>
          <div className="cursor-pointer">
            <label className="mr-2 text-gray-600">{" "} {sortBy} {" "}</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 appearance-none outline-none bg-[#f3f9ff] rounded-full text-sm cursor-pointer border border-[#ebecef] shadow-lg"
            >
              <option value="Newest">Newest</option>
              <option value="Oldest">Oldest</option>
              <option value="PriceLowHigh">Price: Low to High</option>
              <option value="PriceHighLow">Price: High to Low</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 my-8 p-2 bg-white rounded-xl shadow-xl">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full shadow-md text-sm cursor-pointer font-medium transition ${
                activeCategory === category
                  ? "bg-blue-500 text-white shadow-md"
                  : "bg-[#f3f9ff] text-[#404a60]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {courses.length > 0 ? (
            courses.map((course) => (
              <div
                key={course.title}
                className="course-item bg-white p-3 rounded-xl group hover:shadow-lg transition z-2 relative"
              >
                <div className="course-image h-57 rounded-xl overflow-hidden relative bg-gray-200">
                  <div className="absolute inset-0 animate-pulse bg-gray-300"></div>
                  <img
                    src={`/${course.CourseImage}`}
                    alt={course.title}
                    loading="lazy"
                    decoding="async"
                    className="relative z-10 group-hover:scale-110 transition-all duration-500 w-full h-full object-cover"
                    onLoad={(e) => {
                      e.target.previousSibling.style.display = "none";
                    }}
                  />
                </div>
                <div className="course-content p-3">
                  <h4 className="my-3 font-bold text-md sm:text-xl text-[#222e48] hover:text-[#006dca] transition-colors duration-500">
                    {course.title}
                  </h4>

                  <div className="flex justify-between items-center gap-2 mb-2">
                    <div className="text-[#222e48] font-medium">
                      <i className="bi bi-camera-video pe-2 text-lg"></i>
                      <span>{course.lessons}</span>
                    </div>
                    <div className="text-[#222e48] font-medium">
                      <i className="bi bi-bar-chart pe-2 text-lg"></i>
                      <span>{course.level}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center gap-2 mb-4">
                    <div className="text-[#222e48] font-medium">
                      <i className="bi bi-star-fill text-yellow-400 pe-2"></i>
                      <span>
                        {course.rating}{" "}
                        <span className="text-[#768090] text-sm">
                          ({course.reviews})
                        </span>
                      </span>
                    </div>
                    <div className="text-[#222e48] font-medium flex items-center">
                      <img
                        src={course.InstructorImage}
                        alt={course.instructor}
                        loading="lazy"
                        className="rounded-[50%] h-11.25 w-11.25 object-cover pe-1"
                      />
                      <span>{course.instructor}</span>
                    </div>
                  </div>

                  <div className="border-t-2 border-dotted border-[#c1c4cc] pt-5 flex items-center justify-between gap-8">
                    <h4 className="text-[#f37739] text-2xl font-semibold">
                      ${course.price}
                    </h4>
                    <Link to="/courses">
                      <button
                        type="button"
                        className="btn font-medium text-[#076dcb] hover:text-black px-5 py-3 rounded-full w-fit text-sm cursor-pointer transition-colors duration-300"
                      >
                        {course.enrollLink}
                        <i className="bi bi-arrow-up-right ps-2"></i>
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-600">
              No course available
            </p>
          )}
        </div>

        <img
          src={element1}
          alt="shape-image"
          className="element1 hero-shape1 absolute left-30 top-30 object-contain hidden md:block"
        />
        <img
          src={element2}
          alt="shape-image"
          className="element2 hero-shape2 absolute left-20 top-60 object-contain hidden md:block"
        />
        <img
          src={element3}
          alt="shape-image"
          className="element3 hero-shape3 absolute right-96 bottom-10 z-2 object-contain hidden md:block"
        />
        <img
          src={element4}
          alt="shape-image"
          className="element3 hero-shape4 absolute right-40 bottom-50 z-2 object-contain hidden md:block"
        />
        <img
          src={element5}
          alt="shape-image"
          className="element5 hero-shape5 absolute right-30 bottom-70 w-5 h-5 object-contain hidden md:block"
        />
      </div>
    </div>
  );
};

export default Courses;
