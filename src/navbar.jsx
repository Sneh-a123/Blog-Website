import { useState, useEffect } from "react";
import Logo from "./Components/logo";
import Image1 from "./assets/Cooking.png";
import Image2 from "./assets/Technology.png";
import Image3 from "./assets/Family.png";
import Btn from "./Components/button";
import { Link } from "react-router-dom";
import LounchingBlog from "./LounchingBlog";
import Footer from "./footer";

const Navbar = () => {
  const Images = [
    { src: Image1, alt: "Cooking", bgColor: "bg-orange-500" },
    { src: Image2, alt: "Technology", bgColor: "bg-blue-500" },
    { src: Image3, alt: "Family", bgColor: "bg-pink-500" },
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Images.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [Images.length]);

  return (
    <>
      <div
        className={`relative h-160 md:h-230 w-full overflow-hidden transition-colors duration-1000 ${Images[currentIndex].bgColor}`}
      >
        <div className="relative flex flex-col">
          <div className="flex items-center justify-between p-4 sm:p-6 text-white">
            <Logo />

            <Link
              to="/Signin"
              className="text-white font-bold text-sm sm:text-base py-2 px-3 sm:px-4 rounded hover:opacity-80"
            >
              Sign In
            </Link>
          </div>
          {/* Hero text */}
          <div className="relative top-30 flex flex-col items-center justify-center text-center text-white px-4 sm:px-3 space-y-6 sm:space-y-1 ">
          
            <div className="flex flex-col items-center space-y-3 sm:space-y-4 max-w-2xl">
            
              <h1 className="text-4xl sm:text-4xl md:text-5xl font-semibold leading-tight">
            
                Publish your passions, your way
              </h1>
              <h3 className="text-base sm:text-lg md:text-xl opacity-90">
                
                Create a unique and beautiful blog easily.
              </h3>
            </div>
            <Btn>Create Your Blog</Btn>
          </div>
          {/* Image carousel */}
          <div className="relative md:absolute top-10 md:top-80 w-screen flex justify-center px-4 sm:px-8 pb-0">
            
            <img
              src={Images[currentIndex].src}
              alt={Images[currentIndex].alt}
              className="object-contain transition-opacity duration-700 ease-in-out w-400 h-100 md:max-h-[80vh]"
            />
          </div>
        </div>
      </div>

      <LounchingBlog />
      <Footer />
    </>
  );
};

export default Navbar;
