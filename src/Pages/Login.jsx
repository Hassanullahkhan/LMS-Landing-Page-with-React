import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "react-router-dom";

import element1 from "../assets/element-01.png";
import element2 from "../assets/element-02.png";
import element3 from "../assets/element-03.png";
import element4 from "../assets/element-04.png";
import element5 from "../assets/element-05.png";
import learningimg from "../assets/learning_image.png";
import { faHome } from "@fortawesome/free-solid-svg-icons";

const Login = () => {
  return (
    <div>
      <div className="section-banner h-full bg-[#f3f9ff] lg:py-32 flex flex-col justify-center items-center relative">
        <h1 className="font-bold text-5xl lg:text-6xl mb-5 text-[#222e48]">
          Log In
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
            <Link to="/login">
              <span className="text-sm md:text-md text-[#f37739] font-semibold">
                Log In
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

      <div className="px-[2%] lg:px-[12%] sm:px-[8%] py-12.5 lg:py-20 w-full flex flex-col lg:flex-row gap-10 justify-between items-center xl:gap-20 z-10 relative">
        <div className="lg:w-1/2 w-full">
          <form
            method="post"
            className="w-full bg-[#f3f9ff] border border-[#ebecef] p-10 rounded-2xl"
          >
            <h2 className="text-[#222e48] text-2xl lg:text-4xl font-semibold pb-2">
              Welcome Back!
            </h2>
            <p className="text-[#404a60] text-sm lg:text-md">
              Sign in to your account and join us.
            </p>

            <div className="mt-4 flex flex-col gap-2">
              <label className="text-[#404a60] font-normal pb-1 text-sm lg:text-lg">
                Enter Email ID
              </label>
              <input
                type="text"
                placeholder="Enter Your Email ID"
                required
                className="h-11 border border-[#ebecef] bg-white ps-4 rounded-lg outline-none"
              />

              <label className="text-[#404a60] font-normal pb-1 text-sm lg:text-lg">
                Enter Your Password
              </label>
              <input
                type="password"
                placeholder="Enter Your Password"
                required
                className="h-11 border border-[#ebecef] bg-white ps-4 rounded-lg outline-none"
              />
            </div>

            <Link
              to="/"
              className="text-[#ff9f29] text-end font-medium pt-1 text-sm lg:text-md"
            >
              Forgot Password?
            </Link>
            <p className="text-[#404a60] mb-4 text-sm lg:text-md">
              Don't have an account?
            </p>

            <button
              className="btn custom-btn bg-[#076dcb] hover:bg-black text-white px-5 py-3 rounded-full w-fit text-sm cursor-pointer 
            transition-colors duration-300"
              type="submit"
            >
              Log In
              <i className="bi bi-arrow-up-right ps-2"></i>
            </button>
          </form>
        </div>
        <div className="lg:w-1/2 w-full">
          <div className="learning-image lg:mx-0 mx-auto bg-[#f3f9ff] rounded-[50%] w-full sm:w-150 h-150 p-10">
            <img src={learningimg} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
