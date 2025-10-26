// import { ArrowRight, Zap, Shield, Clock } from 'lucide-react';
// import { Link } from 'react-router-dom';

// export default function HeroSection() {
//   return (
//     <div
//       className="relative bg-cover bg-center overflow-hidden"
//       style={{
//         // --- NEW COLORFUL CAR IMAGE ---
//         backgroundImage:
//           'url("https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2")',
//       }}
//     >
//       {/* --- Dark/Light Mode Overlay --- */}
//       <div
//         className="absolute inset-0 bg-gradient-to-br from-blue-50/90 to-indigo-50/90 
//                    dark:from-gray-900/80 dark:to-blue-900/80" // This dark: class will now work
//         aria-hidden="true"
//       />

//       {/* --- Main Hero Content --- */}
//       <div className="relative z-10 max-w-7xl mx-auto">
//         <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:pb-28 xl:pb-32">
//           <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
//             <div className="text-center lg:text-left">
//               <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl 
//                              dark:text-white"> {/* This dark: class will now work */}
//                 <span className="block">Your Journey,</span>
//                 <span className="block text-blue-600 dark:text-blue-400"> {/* This dark: class will now work */}
//                   Our Wheels
//                 </span>
//               </h1>
//               <p className="mt-3 text-base text-gray-600 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0
//                             dark:text-gray-300"> {/* This dark: class will now work */}
//                 Experience the freedom of the open road with RideFlex Rentals.
//                 Choose from our premium fleet of cars and bikes for your next
//                 adventure.
//               </p>
//               <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
//                 <div className="rounded-md shadow">
//                   <Link
//                     to="/vehicles"
//                     className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10 transition-all hover:shadow-lg"
//                   >
//                     Explore Vehicles
//                     <ArrowRight className="ml-2 h-5 w-5" />
//                   </Link>
//                 </div>
//                 <div className="mt-3 sm:mt-0 sm:ml-3">
//                   <Link
//                     to="/about"
//                     className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 transition-all shadow-md hover:shadow-lg
//                                dark:bg-gray-800 dark:text-blue-400 dark:hover:bg-gray-700" // This dark: class will now work
//                   >
//                     Learn More
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           </main>
//         </div>
//       </div>

//       {/* --- Features Section --- */}
//       <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">

//           <div className="flex flex-col items-center text-center">
//             <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-600 text-white">
//               <Zap className="h-6 w-6" />
//             </div>
//             <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white"> {/* This dark: class will now work */}
//               Instant Booking
//             </h3>
//             <p className="mt-2 text-base text-gray-600 dark:text-gray-300"> {/* This dark: class will now work */}
//               Book your ride in seconds with our streamlined process
//             </p>
//           </div>

//           <div className="flex flex-col items-center text-center">
//             <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-600 text-white">
//               <Shield className="h-6 w-6" />
//             </div>
//             <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white"> {/* This dark: class will now work */}
//               Fully Insured
//             </h3>
//             <p className="mt-2 text-base text-gray-600 dark:text-gray-300"> {/* This dark: class will now work */}
//               Drive with confidence knowing you're fully covered
//             </p>
//           </div>

//           <div className="flex flex-col items-center text-center">
//             <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-600 text-white">
//               <Clock className="h-6 w-6" />
//             </div>
//             <h3 className="mt-4 text-lg font-medium text-gray-900 dark:text-white"> {/* This dark: class will now work */}
//               24/7 Support
//             </h3>
//             <p className="mt-2 text-base text-gray-600 dark:text-gray-300"> {/* This dark: class will now work */}
//               Our team is always here to assist you
//             </p>
//           </div>

//         </div>
//       </div>
//     </div>
//   );
// }


import { ArrowRight, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function HeroSection() {
  const reviews = [
    {
      name: "Aarav Mehta",
      review:
        "Amazing experience! The car was in perfect condition, and booking was effortless.",
      rating: 5,
    },
    {
      name: "Sneha Kapoor",
      review:
        "RideFlex made my weekend trip unforgettable. Super smooth process!",
      rating: 4,
    },
    {
      name: "Rohit Das",
      review:
        "Affordable and reliable! Customer support was also very helpful.",
      rating: 5,
    },
  ];

  return (
    <div className="relative flex flex-col min-h-screen overflow-hidden">
      {/* HERO SECTION */}
      <div
        className="relative bg-cover bg-center flex items-center justify-center min-h-[90vh]"
        style={{
          backgroundImage:
            'url("https://images.pexels.com/photos/3764984/pexels-photo-3764984.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2")',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-white/60 to-transparent dark:from-gray-900/90 dark:via-gray-800/80 dark:to-gray-900/60" />

        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 text-center max-w-2xl px-6"
        >
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-tight mb-6">
            Your Journey,
            <br />
            <span className="text-blue-600 dark:text-blue-400">Our Wheels</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed mb-10">
            Experience the freedom of the open road with{" "}
            <span className="font-semibold text-blue-600 dark:text-blue-400">
              RideFlex Rentals
            </span>
            . Choose from our premium fleet of cars and bikes and hit the road
            with confidence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/vehicles"
              className="flex items-center justify-center px-10 py-4 rounded-full text-lg font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-300/50 transition-all duration-300"
            >
              Explore Vehicles
              <ArrowRight className="ml-3 h-6 w-6" />
            </Link>

            <Link
              to="/about"
              className="flex items-center justify-center px-10 py-4 rounded-full text-lg font-semibold text-blue-600 bg-white border border-blue-100 hover:bg-blue-50 dark:bg-gray-800 dark:text-blue-400 dark:border-gray-700 dark:hover:bg-gray-700 shadow-md transition-all duration-300"
            >
              Learn More
            </Link>
          </div>
        </motion.div>
      </div>

      {/* REVIEWS FOOTER */}
      <motion.footer
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-white dark:bg-gray-900 py-16 border-t border-gray-200 dark:border-gray-700"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12">
            What Our Customers Say
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {reviews.map((r, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.03 }}
                className="p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl shadow-md border border-gray-100 dark:border-gray-700 transition-all"
              >
                <div className="flex justify-center mb-4">
                  {[...Array(r.rating)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-5 w-5 text-yellow-400 fill-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-4">
                  “{r.review}”
                </p>
                <h3 className="font-semibold text-blue-600 dark:text-blue-400">
                  — {r.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.footer>
    </div>
  );
}


