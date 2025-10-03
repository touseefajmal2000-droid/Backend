import React from "react";
import { motion } from "framer-motion";
import Tuseef from "../assets/Tuseef.png"; // Make sure the path is correct

// Example team members with image URLs
const teamMembers = [
  { name: "Mr Saad", role: "Civil Engineer", img: "https://files.idyllic.app/files/static/95147" },
  { name: "Mr Hamza", role: "Mechanical Engineer", img: "https://media.gettyimages.com/id/941796726/photo/confident-male-engineer-examining-car-chassis.jpg?s=612x612&w=gi&k=20&c=ZdG2cbptw0pj2zM9vmCI8NkenMFlBd--wBPCR7AD5-s=" },
  { name: "Mr Rizwan", role: "Electrical Engineer", img: "https://static.vecteezy.com/system/resources/previews/039/857/965/non_2x/young-asian-man-is-engineer-wearing-helmet-standing-with-crossed-arms-and-smiling-with-confident-architect-or-contractor-worker-or-labor-industrial-concept-photo.jpg" },
  { name: "Mr Tuseef", role: "Software Engineer", img: Tuseef }, // <-- use imported variable
];

const fadeIn = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const About = () => {
  return (
    <div className="bg-gray-50 text-gray-800 min-h-screen p-6 md:p-20 space-y-20">
      
      {/* Header */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-blue-700">
          Engineering Excellence, Delivered with Precision
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          We don’t just provide engineering solutions—we craft innovations that shape the future.
        </p>
      </motion.section>

      {/* Our Story */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="grid md:grid-cols-2 items-center gap-10 max-w-6xl mx-auto"
      >
        <img
          src="https://media.gettyimages.com/id/591168865/photo/female-engineer-measuring-voltage.jpg?s=612x612&w=0&k=20&c=CxhNRjvuagf--azLMiiz4tyL7oWRiaq_MRNNhMB2lAQ="
          alt="Our Story"
          className="w-full rounded-xl shadow-lg object-cover h-80"
        />
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold text-blue-600">Our Story</h2>
          <p>
            Founded on integrity, innovation, and impact, we began as a small team of passionate engineers. Today, we serve clients across industries, transforming ideas into tangible solutions.
          </p>
        </div>
      </motion.section>

      {/* Team Members */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="max-w-6xl mx-auto"
      >
        <h2 className="text-3xl font-semibold text-blue-600 text-center mb-12">
          Meet Our Professionals
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-500 flex flex-col items-center text-center"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-blue-200"
              />
              <h4 className="font-semibold text-lg">{member.name}</h4>
              <p className="text-gray-500">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Why Choose Us */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="max-w-4xl mx-auto space-y-4"
      >
        <h2 className="text-3xl font-semibold text-blue-600 text-center mb-6">
          Why Choose Us?
        </h2>
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          <li>Expert Team: Professionals with years of industry experience.</li>
          <li>Innovative Solutions: Using latest technology and best practices.</li>
          <li>Client-Centric Approach: Your goals are our blueprint for success.</li>
          <li>Sustainable Practices: Engineering solutions that last for generations.</li>
        </ul>
      </motion.section>

      {/* Commitment */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeIn}
        className="bg-blue-700 text-white p-10 rounded-xl max-w-4xl mx-auto text-center space-y-4"
      >
        <h2 className="text-3xl font-semibold">Our Commitment</h2>
        <p>From consultation to implementation, we ensure every detail is meticulously planned, every solution innovative, and every client satisfied.</p>
      </motion.section>

    </div>
  );
};

export default About;
