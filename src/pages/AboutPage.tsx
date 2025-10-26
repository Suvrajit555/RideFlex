import Navbar from '../components/Navbar';
import { Award, Users, Target } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About RideFlex</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We're passionate about providing exceptional rental experiences and making transportation accessible to everyone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mx-auto mb-4">
              <Award className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Quality Fleet</h3>
            <p className="text-gray-600">
              Premium vehicles maintained to the highest standards
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mx-auto mb-4">
              <Users className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Customer First</h3>
            <p className="text-gray-600">
              Dedicated team committed to your satisfaction
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <div className="flex items-center justify-center h-16 w-16 rounded-full bg-blue-100 mx-auto mb-4">
              <Target className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Our Mission</h3>
            <p className="text-gray-600">
              Making mobility simple, affordable, and accessible
            </p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 md:p-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
          <div className="space-y-4 text-gray-600 leading-relaxed">
            <p>
              Founded in 2020, RideFlex Rentals began with a simple vision: to revolutionize the way people think about vehicle rentals. We believed that renting a car or bike shouldn't be complicated, expensive, or stressful.
            </p>
            <p>
              Today, we're proud to serve thousands of customers across the country, offering a diverse fleet of meticulously maintained vehicles and an unmatched commitment to customer service. Our team works tirelessly to ensure every rental experience is smooth, affordable, and memorable.
            </p>
            <p>
              Whether you're planning a weekend getaway, need a reliable vehicle for business, or just want to experience the thrill of riding a premium bike, RideFlex is here to make it happen.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
