// import Navbar from '../components/Navbar';
// import { Check } from 'lucide-react';

// export default function PricingPage() {
//   const plans = [
//     {
//       name: 'Hourly',
//       price: '$15',
//       period: 'per hour',
//       features: ['Flexible timing', 'Basic insurance', 'Unlimited mileage', '24/7 support'],
//     },
//     {
//       name: 'Daily',
//       price: '$89',
//       period: 'per day',
//       features: ['Best value', 'Full insurance', 'Free GPS', 'Priority support', 'Free cancellation'],
//       popular: true,
//     },
//     {
//       name: 'Weekly',
//       price: '$499',
//       period: 'per week',
//       features: ['Save 20%', 'Premium insurance', 'Free delivery', 'Concierge service', 'Multiple drivers'],
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="text-center mb-12">
//           <h1 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h1>
//           <p className="text-lg text-gray-600">Choose the plan that fits your needs</p>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           {plans.map((plan) => (
//             <div
//               key={plan.name}
//               className={`bg-white rounded-lg shadow-md p-8 ${
//                 plan.popular ? 'ring-2 ring-blue-600 relative' : ''
//               }`}
//             >
//               {plan.popular && (
//                 <span className="absolute top-0 right-0 bg-blue-600 text-white px-4 py-1 text-sm font-medium rounded-bl-lg rounded-tr-lg">
//                   Popular
//                 </span>
//               )}
//               <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
//               <div className="mb-6">
//                 <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
//                 <span className="text-gray-600 ml-2">{plan.period}</span>
//               </div>
//               <ul className="space-y-3 mb-8">
//                 {plan.features.map((feature) => (
//                   <li key={feature} className="flex items-center text-gray-600">
//                     <Check className="h-5 w-5 text-green-500 mr-2" />
//                     {feature}
//                   </li>
//                 ))}
//               </ul>
//               <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
//                 Get Started
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }



import Navbar from '../components/Navbar';
import { Car, Bike, Star, Check } from 'lucide-react';

export default function PricingPage() {
  const plans = [
    {
      name: 'Sedan',
      icon: Car,
      price: '₹400',
      period: 'per hour',
      image: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg',
      features: [
        'Comfortable for city rides',
        'Basic insurance included',
        'Fuel efficient performance',
        'Air-conditioned interior',
      ],
    },
    {
      name: 'SUV',
      icon: Car,
      price: '₹700',
      period: 'per hour',
      image: 'https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg',
      features: [
        'Spacious family comfort',
        'Premium insurance',
        'Long-distance suitable',
        'Powerful engine & AC',
      ],
      popular: true,
    },
    {
      name: 'Bike',
      icon: Bike,
      price: '₹120',
      period: 'per hour',
      image: 'https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg',
      features: [
        'Ideal for quick commutes',
        'Helmet provided',
        'Lightweight & fuel-efficient',
        '24/7 roadside support',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-14">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Affordable Pricing for Every Ride
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Choose your vehicle type and enjoy a comfortable journey at transparent prices
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl ${plan.popular ? 'ring-2 ring-blue-600 dark:ring-blue-400' : ''
                }`}
            >
              {plan.popular && (
                <span className="absolute top-0 right-0 bg-blue-600 text-white px-4 py-1 text-sm font-medium rounded-bl-lg rounded-tr-lg flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-300 text-yellow-300" /> Best Deal
                </span>
              )}

              <img
                src={plan.image}
                alt={plan.name}
                className="w-full h-48 object-cover rounded-t-2xl"
              />

              <div className="p-8">
                <div className="flex items-center justify-center mb-4">
                  <plan.icon className="h-8 w-8 text-blue-600 dark:text-blue-400 mr-2" />
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                    {plan.name}
                  </h3>
                </div>

                <div className="text-center mb-8">
                  <span className="text-5xl font-extrabold text-blue-600 dark:text-blue-400">
                    {plan.price}
                  </span>
                  <span className="text-gray-600 dark:text-gray-300 ml-2">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center text-gray-700 dark:text-gray-300"
                    >
                      <Check className="h-5 w-5 text-green-500 mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 dark:hover:bg-blue-500 transition-colors font-semibold text-lg">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
