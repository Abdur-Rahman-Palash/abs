'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  };

  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.2,
      },
    },
    tap: {
      scale: 0.95,
    },
  };

  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Headline */}
          <motion.h1
            className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight"
            variants={itemVariants}
          >
            Book Your Appointment
            <motion.span
              className="block text-blue-600 mt-2"
              variants={itemVariants}
            >
              With Confidence
            </motion.span>
          </motion.h1>

          {/* Description */}
          <motion.p
            className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            Schedule appointments with our simple and intuitive booking system. 
            No hassle, no waiting — just efficient scheduling that works for you.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
            variants={containerVariants}
          >
            <motion.div variants={buttonVariants}>
              <Link
                href="/booking"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-200 shadow-lg"
              >
                Book Now
              </Link>
            </motion.div>

            <motion.div variants={buttonVariants}>
              <Link
                href="#features"
                className="inline-block bg-white hover:bg-gray-50 text-blue-600 font-bold py-3 px-8 rounded-lg border-2 border-blue-600 transition duration-200"
              >
                Learn More
              </Link>
            </motion.div>
          </motion.div>

          {/* Trust Badge */}
          <motion.div
            className="pt-8 flex justify-center items-center space-x-4"
            variants={itemVariants}
          >
            <div className="flex items-center space-x-1">
              <span className="text-yellow-400">★★★★★</span>
              <span className="text-gray-700 font-semibold">4.9/5</span>
            </div>
            <div className="text-gray-600">|</div>
            <div className="text-gray-700">
              <span className="font-semibold">500+</span> Happy Customers
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
