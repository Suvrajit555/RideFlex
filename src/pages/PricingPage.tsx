import Navbar from '../components/Navbar';
import { Check } from 'lucide-react';

export default function PricingPage() {
  const plans = [
    {
      name: 'Hourly',
      price: '$15',
      period: 'per hour',
      features: ['Flexible timing', 'Basic insurance', 'Unlimited mileage', '24/7 support'],
    },
    {
      name: 'Daily',
      price: '$89',
      period: 'per day',
      features: ['Best value', 'Full insurance', 'Free GPS', 'Priority support', 'Free cancellation'],
      popular: true,
    },
    {
      name: 'Weekly',
      price: '$499',
      period: 'per week',
      features: ['Save 20%', 'Premium insurance', 'Free delivery', 'Concierge service', 'Multiple drivers'],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Simple, Transparent Pricing</h1>
          <p className="text-lg text-gray-600">Choose the plan that fits your needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`bg-white rounded-lg shadow-md p-8 ${
                plan.popular ? 'ring-2 ring-blue-600 relative' : ''
              }`}
            >
              {plan.popular && (
                <span className="absolute top-0 right-0 bg-blue-600 text-white px-4 py-1 text-sm font-medium rounded-bl-lg rounded-tr-lg">
                  Popular
                </span>
              )}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-600 ml-2">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center text-gray-600">
                    <Check className="h-5 w-5 text-green-500 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
