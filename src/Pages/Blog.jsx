import {
  faCalendar,
  faHome,
  faMessage,
  faUserCircle,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

import element1 from "../assets/element-01.png";
import element2 from "../assets/element-02.png";
import element3 from "../assets/element-03.png";
import element4 from "../assets/element-04.png";
import element5 from "../assets/element-05.png";
import element6 from "../assets/element-06.png";

import "swiper/css";

import article1 from "../assets/articles-01.jpg";
import article2 from "../assets/articles-02.jpg";
import article3 from "../assets/articles-03.jpg";

const Blog = () => {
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

      <div className="articles bg-[#f3f9ff] px-[2%] lg:px-[12%] sm:px-[8%] py-22.5 lg:py-37.5 relative gap-10 flex flex-col">
        <div className="articles-content flex flex-col lg:w-1/2 w-full mx-auto text-center z-2">
          <span className="text-[#076dcb] font-semibold sora-font pb-1">
            <i className="bi bi-book pe-2"></i>
            Articles
          </span>
          <h2 className="text-[#222e48] text-3xl md:leading-10 font-semibold">
            Recent Articles
          </h2>

          <p className="text- pt-3 pb-5 text-sm sm:text-md">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate
            fugit inventore placeat quasi quia veritatis maiores voluptatibus
            quod praesentium molestiae?
          </p>
        </div>

        <div className="articles-wrapper grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5 xl:gap-8 z-2">
          <div className="articles-item bg-white p-5 pb-3 rounded-xl group shadow-lg">
            <div className="articles-image w-full rounded-xl overdlow-hidden">
              <img
                src={article1}
                alt="articles-image"
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
              />
            </div>
            <div className="articles-content py-5">
              <span className="bg-[#f37638] text-white rounded-sm px-2 font-semibold py-1">
                Student Life
              </span>
              <h4 className="my-3 font-semibold text-md sm:text-xl text-[#222e48] hover:text-[#006dca] transition-colors duration-500">
                The Importance of Diversity in Higher Education
              </h4>
              <div className="flex flex-wrap gap-3">
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faUserCircle} className="pe-1" />
                  <span>Pradip</span>
                </div>
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faCalendar} className="pe-1" />
                  <span>10 October, 25</span>
                </div>
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faMessage} className="pe-1" />
                  <span>25</span>
                </div>
              </div>
              <p className="text-sm py-2 text-[#404a60] pb-5">
                Unlock the secrets to effective time management in the digital
                learning space...
              </p>
              <div className="border-t-2 border-dotted border-[#c1c4cc] pt-5">
                <Link to="/blog">
                  Read More
                  <i className="bi bi-arrow-up-right ps-2"></i>
                </Link>
              </div>
            </div>
          </div>

          <div className="articles-item bg-white p-5 pb-3 rounded-xl group shadow-lg">
            <div className="articles-image w-full rounded-xl overdlow-hidden">
              <img
                src={article2}
                alt="articles-image"
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
              />
            </div>
            <div className="articles-content py-5">
              <span className="bg-[#16a34a] text-white rounded-sm px-2 font-semibold py-1">
                Freedom
              </span>
              <h4 className="my-3 font-semibold text-md sm:text-xl text-[#222e48] hover:text-[#006dca] transition-colors duration-500">
                The Importance of Diversity in Higher Education
              </h4>
              <div className="flex flex-wrap gap-3">
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faUserCircle} className="pe-1" />
                  <span>Megha</span>
                </div>
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faCalendar} className="pe-1" />
                  <span>12 October, 25</span>
                </div>
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faMessage} className="pe-1" />
                  <span>25</span>
                </div>
              </div>
              <p className="text-sm py-2 text-[#404a60] pb-5">
                Unlock the secrets to effective time management in the digital
                learning space...
              </p>
              <div className="border-t-2 border-dotted border-[#c1c4cc] pt-5">
                <Link to="/blog">
                  Read More
                  <i className="bi bi-arrow-up-right ps-2"></i>
                </Link>
              </div>
            </div>
          </div>

          <div className="articles-item bg-white p-5 pb-3 rounded-xl group shadow-lg">
            <div className="articles-image w-full rounded-xl overdlow-hidden">
              <img
                src={article3}
                alt="articles-image"
                className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
              />
            </div>
            <div className="articles-content py-5">
              <span className="bg-[#f37638] text-white rounded-sm px-2 font-semibold py-1">
                Online
              </span>
              <h4 className="my-3 font-semibold text-md sm:text-xl text-[#222e48] hover:text-[#006dca] transition-colors duration-500">
                The Importance of Diversity in Higher Education
              </h4>
              <div className="flex flex-wrap gap-3">
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faUserCircle} className="pe-1" />
                  <span>Mihir</span>
                </div>
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faCalendar} className="pe-1" />
                  <span>18 October, 25</span>
                </div>
                <div className="text-[#404a60] text-md font-medium">
                  <FontAwesomeIcon icon={faMessage} className="pe-1" />
                  <span>26</span>
                </div>
              </div>
              <p className="text-sm py-2 text-[#404a60] pb-5">
                Unlock the secrets to effective time management in the digital
                learning space...
              </p>
              <div className="border-t-2 border-dotted border-[#c1c4cc] pt-5">
                <Link to="/blog">
                  Read More
                  <i className="bi bi-arrow-up-right ps-2"></i>
                </Link>
              </div>
            </div>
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
            className="element3 hero-shape3 right-96 bottom-10 z-2 object-contain hidden md:block"
          />
          <img
            src={element4}
            alt="shape-image"
            className="element3 hero-shape4 right-40 bottom-50 z-0 object-contain hidden md:block"
          />
          <img
            src={element5}
            alt="shape-image"
            className="element5 hero-shape4 absolute right-30 top-40 w-5 h-5 hidden sm:flex"
          />
          <img
            src={element6}
            alt="shape-image"
            className="element5 hero-shape6 absolute right-50 top-20 hidden lg:flex z-2"
          />
        </div>
      </div>
    </div>
  );
};

export default Blog;
