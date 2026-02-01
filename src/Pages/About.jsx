import { faHome } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import element1 from "../assets/element-01.png";
import element2 from "../assets/element-02.png";
import element3 from "../assets/element-03.png";
import element4 from "../assets/element-04.png";
import element5 from "../assets/element-05.png";
import element6 from "../assets/element-06.png";
import featureimg01 from "../assets/features-icon1.png";
import featureimg02 from "../assets/features-icon2.png";
import featureimg03 from "../assets/features-icon3.png";
import choose from "../assets/about-img.png";

import chooseimg01 from "../assets/choose-icon1.png";
import chooseimg02 from "../assets/choose-icon2.png";
import chooseimg03 from "../assets/choose-icon3.png";
import chooseimg04 from "../assets/choose-icon4.png";

import testimg01 from "../assets/testi-img1.png";
import testimg02 from "../assets/testi-img2.png";
import testimg03 from "../assets/testi-img3.png";

import quoteimg from "../assets/quote-icon.png";

const About = () => {
  const testimonials = [
    {
      rating: 4.5,
      text: `"I've taken several courses through, and each one has exceeded my expectations. I've gained valuable skills that have helped me advance in my career. Highly recommend!"`,
      author: "John D.",
      role: "Graphic Designer",
      img: testimg01,
    },
    {
      rating: 4.5,
      text: `"I've taken several courses through, and each one has exceeded my expectations. I've gained valuable skills that have helped me advance in my career. Highly recommend!"`,
      author: "John D.",
      role: "UI/UX Designer",
      img: testimg02,
    },
    {
      rating: 5,
      text: `"The instructors are incredibly knowledgeable and patient. The curriculum is well-structured and easy to follow. I completed my certification in just 2 months!"`,
      author: "Sarah M.",
      role: "Data Analyst",
      img: testimg03,
    },
  ];

  return (
    <div>
      <div className="section-banner bg-[#f3f9ff] h-100 py-12.5 flex flex-col items-center justify-center relative">
        <h1 className="font-bold text-5xl lg:text-6xl mb-5 text-[#222e48]">
          About Us
        </h1>
        <ul className="flex items-center gap-2">
          <li className="cursor-pointer">
            <Link to="/">
              <FontAwesomeIcon icon={faHome} className="pr-1" />
              <span className="text-sm xl:text-md text-[#404a60]">Home </span>
            </Link>
          </li>
          /
          <li className="cursor-pointer">
            <Link to="/About">
              <span className="text-sm xl:text-md text-[#404a60]">About</span>
            </Link>
          </li>
        </ul>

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
          className="element3 hero-shape3 absolute right-96 bottom-10 z-2 object-contain hidden lg:block"
        />
        <img
          src={element4}
          alt="shape-image"
          className="element4 hero-shape4 absolute right-40 bottom-50 z-2 object-contain hidden lg:block"
        />
        <img
          src={element5}
          alt="shape-image"
          className="element5 hero-shape5 absolute right-30 bottom-50 z-2 object-contain w-5 h-5 hidden sm:flex "
        />
        <img
          src={element5}
          alt="shape-image"
          className="element5 hero-shape6 absolute left-10 bottom-50 w-5.5 hidden sm:flex "
        />

        <img
          src={element6}
          alt="shape-image"
          className="element6 hero-shape7 absolute right-50 top-20 w-5.5 hidden lg:block"
        />
      </div>

      <div className="learning relative px-[2%] lg:px-[12%] py-12 lg:py-22">
        <div className="course-cntent z-2 pt-10 lg:pt-0 flex justify-between items-center flex-col lg:flex-row w-full gap-3">
          <h2 className="text-[#222e48] text-2xl md:leading-10 sm:text-4xl font-semibold lg:w-[50%]">
            Build Better Growth Skills , Faster , Ignite your learning journey.
          </h2>
          <div className="lg:w-[50%] w-full">
            <p className="text-[#576070] text-sm">
              Explore New Skills, Deepen existing passions, and get lost in
              creativity. what you find just might
            </p>
            <Link to="/Courses">
              <button
                className="btn font-medium text-[#076dcb] hover:text-black rounded-full w-fit text-sm cursor-pointer transition-colors duration-300"
                type="button"
              >
                Read More <i className="bi bi-arrow-up-right ps-2"></i>
              </button>
            </Link>
          </div>
        </div>

        <div className="grid gird-cols-1 lg:grid-cols-3 gap-6 mt-15">
          <div className="feature-item hover:bg-[#066dca] group flex justify-center items-center flex-col bg-white shadow-xl rounded-xl py-12 px-5 transition-all duration-300">
            <div className="feature-icon bg-[#f3f9ff] rounded-[50%] w-22 h-22 flex justify-center items-center">
              <img src={featureimg01} alt="feature-icon" />
            </div>
            <div className="feature-info pt-8 text-center">
              <h4 className="text-[#222e48] text-xl pb-2 font-semibold group-hover:text-white transition-colors">
                Learn the Latest Skills
              </h4>
              <p className="text-[#576070] text-sm group-hover:text-white transition-colors">
                Quality education shouldn't break the bank . we offer
                competitive pricing and payment ...
              </p>
            </div>
          </div>

          <div className="feature-item hover:bg-[#066dca] group flex justify-center items-center flex-col bg-white shadow-xl rounded-xl py-12 px-5 transition-all duration-300">
            <div className="feature-icon bg-[#f3f9ff] rounded-[50%] w-22 h-22 flex justify-center items-center">
              <img src={featureimg02} alt="feature-icon" />
            </div>
            <div className="feature-info pt-8 text-center">
              <h4 className="text-[#222e48] text-xl pb-2 font-semibold group-hover:text-white transition-colors">
                Get Ready for a career
              </h4>
              <p className="text-[#576070] text-sm group-hover:text-white transition-colors">
                QuaEngage in dynamic and interactive learning experiences. Our
                course are designed ...
              </p>
            </div>
          </div>

          <div className="feature-item hover:bg-[#066dca] group flex justify-center items-center flex-col bg-white shadow-xl rounded-xl py-12 px-5 transition-all duration-300">
            <div className="feature-icon bg-[#f3f9ff] rounded-[50%] w-22 h-22 flex justify-center items-center">
              <img src={featureimg03} alt="feature-icon" />
            </div>
            <div className="feature-info pt-8 text-center">
              <h4 className="text-[#222e48] text-xl pb-2 font-semibold group-hover:text-white transition-colors">
                Earn a certificate
              </h4>
              <p className="text-[#576070] text-sm group-hover:text-white transition-colors">
                Join a vibrant and supportive learning community . connect with
                fellow listeners ....
              </p>
            </div>
          </div>
          <img
            src={element2}
            alt="shape-image"
            className="element2 hero-shape2 absolute left-20 top-60 object-contain hidden md:block"
          />
          <img
            src={element3}
            alt="shape-image"
            className="element3 hero-shape3 absolute right-96 bottom-10 z-2 object-contain hidden lg:block"
          />
          <img
            src={element4}
            alt="shape-image"
            className="element4 hero-shape4 absolute right-40 bottom-50 z-2 object-contain hidden lg:block"
          />
          <img
            src={element5}
            alt="shape-image"
            className="element5 hero-shape5 absolute right-30 bottom-50 z-2 object-contain w-5 h-5 hidden sm:flex "
          />
          <img
            src={element5}
            alt="shape-image"
            className="element5 hero-shape6 absolute left-10 bottom-50 w-5.5 hidden sm:flex "
          />

          <img
            src={element6}
            alt="shape-image"
            className="element6 hero-shape7 absolute right-50 top-20 w-5.5 hidden lg:block"
          />
        </div>
      </div>
      <div className="info mt-4 rounded bg-[#006dca]">
        <div className="px-[8%] lg:px-[12%] py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="info-section flex items-center gap-2 w-full">
              <div className="info-icons bg-white text-[#006dca] min-w-12 h-12 rounded-full flex justify-center items-center">
                <i className="bi bi-camera-video"></i>
              </div>
              <div className="info-text">
                <h2 className="text-white text-md font-semibold">
                  50,000 online courses
                </h2>
                <p className="text-white text-xs">
                  Enjoy a variety of fresh topics
                </p>
              </div>
            </div>
            <div className="info-section flex items-center gap-2 w-full">
              <div className="info-icons bg-white text-[#006dca] min-w-12 h-12 rounded-full flex justify-center items-center">
                <i className="bi bi-people"></i>
              </div>
              <div className="info-text">
                <h2 className="text-white text-md font-semibold">
                  100+ Industry Experts
                </h2>
                <p className="text-white text-xs">
                  Find a right instructor for you
                </p>
              </div>
            </div>
            <div className="info-section flex items-center gap-2 w-full">
              <div className="info-icons bg-white text-[#006dca] min-w-12 h-12 rounded-full flex justify-center items-center">
                <i className="bi bi-clock"></i>
              </div>
              <div className="info-text">
                <h2 className="text-white text-md font-semibold">
                  Lifetime Access
                </h2>
                <p className="text-white text-xs">Learn on your schedule</p>
              </div>
            </div>
            <div className="info-section flex items-center gap-2 w-full">
              <div className="info-icons bg-white text-[#006dca] min-w-12 h-12 rounded-full flex justify-center items-center">
                <i className="bi bi-award"></i>
              </div>
              <div className="info-text">
                <h2 className="text-white text-md font-semibold">
                  Get Certified
                </h2>
                <p className="text-white text-xs">When Courses Complete</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="why-choose-us flex lg:flex-row flex-col justify-between items-center gap-10 px-[2%] lg:px-[12%] sm:px-[8%] py-12.5 lg:py-22.5 h-screen relative">
        <div className="why-choose-us-image group w-full lg:w-1/2 h-125 overflow-hidden rounded-lg">
          <img
            src={choose}
            alt="why-choose-us-image"
            className="w-full h-full group-hover:scale-110 object-cover transition-all duration-500"
          />
        </div>

        <div className="why-choose-us-content flex flex-col lg:w-1/2 w-full">
          <span className="text-[#076dcb] font-semibold pb-1">
            <i className="bi bi-book pe-2">Why Choose Us</i>
          </span>
          <h2 className="text-[#222e48] text-3xl md:text-5xl md:leading-10 font-semibold">
            Our Commitment to Excellence, Grow and Success.
          </h2>
          <p className="text-[#576070] pt-3 pb-8 text-sm">
            We are passionate about transforming lives through education.
            Founded with a vision to make learning accessible to all, we believe
            in the power of knowledge to..
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-3 pb-10">
            <div className="about-section flex items-center gap-5">
              <div className="about-sec-img min-h-12 min-w-12 p-4 rounded-full border-gray-800 shadow-lg flex items-center justify-center">
                <img src={chooseimg01} alt="" />
              </div>
              <div className="about-sec-content">
                <h2 className="text-[#13203b] font-semibold text-md mb-1">
                  Academic Excellence
                </h2>
                <p className="text-[#404a60] text-xs">
                  Through our curated courses , interactive content .
                </p>
              </div>
            </div>
            <div className="about-section flex items-center gap-5">
              <div className="about-sec-img min-h-12 min-w-12 p-4 rounded-full border-gray-800 shadow-lg flex items-center justify-center">
                <img src={chooseimg02} alt="" />
              </div>
              <div className="about-sec-content">
                <h2 className="text-[#13203b] font-semibold text-md mb-1">
                  Course Excellence
                </h2>
                <p className="text-[#404a60] text-xs">
                  Personalized Learning Path , We Empower Learners to ...
                </p>
              </div>
            </div>
            <div className="about-section flex items-center gap-5">
              <div className="about-sec-img min-h-12 min-w-12 p-4 rounded-full border-gray-800 shadow-lg flex items-center justify-center">
                <img src={chooseimg03} alt="" />
              </div>
              <div className="about-sec-content">
                <h2 className="text-[#13203b] font-semibold text-md mb-1">
                  Innovative Learning
                </h2>
                <p className="text-[#404a60] text-xs">
                  Immerse yourself in an innovative learning
                </p>
              </div>
            </div>
            <div className="about-section flex items-center gap-5">
              <div className="about-sec-img min-h-12 min-w-12 p-4 rounded-full border-gray-800 shadow-lg flex items-center justify-center">
                <img src={chooseimg04} alt="" />
              </div>
              <div className="about-sec-content">
                <h2 className="text-[#13203b] font-semibold text-md mb-1">
                  Susainability Initiative
                </h2>
                <p className="text-[#404a60] text-xs">
                  be a part of a university that cares about the planet.
                </p>
              </div>
            </div>
          </div>
          <div className="border-t-2 border-dotted border-[#c1c4cc] pt-5 flex items-center gap-8">
            <button
              className="btn custom-btn bg-[#076dcb] hover:bg-black text-white px-5 py-3 rounded-full w-fit text-sm cursor-pointer 
            transition-colors duration-300"
              type="submit"
            >
              Read More
              <i className="bi bi-arrow-up-right ps-2"></i>
            </button>
          </div>
        </div>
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

      <div className="testimonials px-[2%] lg:px-[12%] sm:px-[8%] py-12 lg:py-22 flex flex-col gap-3 relative">
        <div className="feature-content z-2 flex flex-col text-center w-full lg:w-[60%] mx-auto xl:w-[50%]">
          <span className="text-[#076dcb] font-semibold pb-1">
            <i className="bi bi-book pe-2"></i>
            Testimonials from Happy Learners
          </span>
          <h2 className="text-[#222e48] text-2xl sm:text-3xl md:text-4xl md:learning-10 sora-font font-semibold">
            What our Students Says
          </h2>
          <p className="text-[#576070] pt-3 pb-8 text-sm sm:text-md">
            Our Students Success stories speak volumes . Here are just a few
            Testimonials from our students
          </p>
        </div>
      </div>

      <Swiper
        modules={[Navigation]}
        spaceBetween={20}
        slidesPerView={2}
        loop={true}
        navigation={{
          nextEl: ".swiper-testi-next",
          prevEl: ".swiper-testi-prev",
        }}
        breakpoints={{
          1199: { slidesPerView: 2 },
          767: { slidesPerView: 1.5 },
          0: { slidesPerView: 1 },
        }}
        className="w-full"
      >
        {testimonials.map((testimonial, idx) => (
          <SwiperSlide key={idx}>
            <div className="bg-[#f3faff] rounded-xl p-5">
              <div className="testi-icons flex gap-3 text-[#ff92f9] mb-2">
                {Array.from({ length: 5 }, (_, i) => (
                  <i
                    className={`bi ${i < Math.floor(testimonial.rating) ? "bi-star-fill" : i < testimonial.rating ? "bi-star-half" : "bi-star"}`}
                    key={i}
                  ></i>
                ))}
              </div>
              <p className="text-[#222e48] text-md sm:text-lg font-semibold mb-4">
                {testimonial.text}
              </p>

              <div className="testimonials-section border-t border-dashed border-[#ebecef] flex justify-center items-center">
                <div className="testimonials-content mt-5 flex gap-3 items-center">
                  <div className="testimonials-author">
                    <img src={testimonial.img} alt={testimonial.author} />
                  </div>
                  <div className="testimonials-text">
                    <h2 className="text-[#222e48] font-semibold text-lg md:text">
                      {testimonial.author}
                    </h2>
                    <p className="text-[#222e48] font-medium">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
                <div className="quote-img">
                  <img src={quoteimg} className="opacity-25 mt-5" />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="flex swiper-btn flex-col items-center mt-6 justify-center">
        <div className="flex gap-3">
          <div className="swiper-testi-prev cursor-pointer">
            <i className="bi bi-arrow-left"></i>
          </div>
          <div className="swiper-testi-next cursor-pointer">
            <i className="bi bi-arrow-right"></i>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
