import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";


const HeroSection = () => {

 const navigate = useNavigate();

  // ✅ Define the handleClick function inside the component
  const handleClick = () => {
    navigate("/findConsultant"); // Navigate to FindConsultant page
  };


  return (
    <section className="bg-white py-16 overflow-hidden">
      <div className="container mx-auto flex flex-col-reverse md:flex-row items-center px-6 md:px-12 lg:px-20">
        
        {/* Left Side - Text */}
        <motion.div 
          className="md:w-1/2 md:pr-12 mt-10 md:mt-0"
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Click,connect <br /> Consult 
          </h1>
          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            Revolutionize Your Business Landscape with Our Customized Consulting
            Solutions, Fueled by Data-driven Insights and Backed by Decades of
            Industry Expertise.
          </p>

          {/* Button with arrow animation */}
          <div className="mt-8">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={handleClick}
              className="bg-purple-500 text-white px-6 py-3 rounded-full text-lg font-medium hover:bg-purple-600 transition flex items-center gap-2"
            >
              <span>Find consultant</span>
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="bg-white text-purple-600 p-1 rounded-full"
              >
                →
              </motion.span>
            </motion.button>
          </div>

          {/* Features */}
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-sm font-bold text-gray-900">
                Client-Centric Approach
              </h3>
              <p className="text-xs text-gray-500">
                Your Business Goals Are Our Mission
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <h3 className="text-sm font-bold text-gray-900">
                Innovation-Driven Solutions
              </h3>
              <p className="text-xs text-gray-500">
                Future Strategies for Sustainable Growth
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 }}
            >
              <h3 className="text-sm font-bold text-gray-900">
                Integrity and Trust
              </h3>
              <p className="text-xs text-gray-500">
                We Prioritize Transparent, The Ethical
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
            >
              <h3 className="text-2xl font-extrabold text-purple-500">23K+</h3>
              <p className="text-xs text-gray-500">
                Our Successful Projects
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Side - Image */}
        <motion.div
          className="md:w-1/2 relative flex justify-center"
          initial={{ x: 80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <img
            src="https://as2.ftcdn.net/v2/jpg/15/21/88/67/1000_F_1521886736_g26Vx1gnOkFhmkRXYgtljNNrhPsBU03K.jpg"
            alt="Consultant"
            className="rounded-2xl shadow-xl w-full h-[500px] object-cover"
          />

          {/* Overlay card */}
          <div className="absolute bottom-6 right-6 bg-white shadow-lg p-4 rounded-xl flex flex-col items-center w-40">
            <p className="text-xs font-semibold text-gray-500 mb-2">
              MARKET POPULARITY GROWTH
            </p>
            <img
              src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png"
              alt="Growth Chart"
              className="h-10 w-10"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
