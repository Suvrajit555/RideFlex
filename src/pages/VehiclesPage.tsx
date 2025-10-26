import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Car, Bike, ArrowLeft, ChevronDown, X, Mountain, Zap } from 'lucide-react';
import suv from "../components/suv.jpg"
import creata from "../components/sedan.jpg"
import dzire from "../components/dzire.jpg"
import apache from "../components/apachertr.jpg"
import pulsar from "../components/bajaj pulsar.jpg"
import hero from "../components/hero splendor.jpg"
import hondacity from "../components/hondacity.jpg"
import sedan from "../components/sedan.jpg"
import bmwx from "../components/mwx1.jpg"
import raider from "../components/raider.jpg"
import royal from "../components/royal.jpg"
import seltos from "../components/seltos.jpg"
import tatanexon from "../components/tatanexon.jpg"
import toyato from "../components/toyato.jpg"
import verna from "../components/verna.jpg"
import Navbar from '../components/Navbar';
// --- Navbar Placeholder ---
function NavbarPlaceholder() {
  return (
    //   <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
    //     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    //       <div className="flex justify-between items-center h-16">
    //         <div className="flex items-center space-x-2">
    //           <Car className="h-8 w-8 text-blue-600 dark:text-blue-500" />
    //           <span className="text-2xl font-bold text-gray-900 dark:text-white">RideFlex</span>
    //         </div>
    //         {/* <div className="hidden md:flex items-center space-x-4">
    //           <a href="/" className="text-gray-700 dark:text-gray-300">Home</a>
    //           <a href="/vehicles" className="text-gray-700 dark:text-gray-300">Vehicles</a>
    //           <a href="/login" className="text-gray-700 dark:text-gray-300">Log In</a>
    //           <a href="/bookings" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">My Bookings</a>
    //         </div> */}
    //         <Navbar />
    //       </div>
    //     </div>
    //   </nav>
    <Navbar />
  );
}

// --- Vehicle Data ---
const carTypes = [
  {
    name: 'Sedans',
    description: 'Comfortable, stylish, perfect for city or highway driving.',
    icon: Car,
    imageUrl: sedan,
    models: [
      {
        name: 'Maruti Suzuki Dzire',
        price: 400,
        unit: 'dzire',
        imageUrl: dzire
      },
      {
        name: 'Honda City',
        price: 500,
        unit: 'hr',
        imageUrl: hondacity
      },
      {
        name: 'Hyundai Verna',
        price: 550,
        unit: 'hr',
        imageUrl: verna
      },
      {
        name: 'Toyota Corolla',
        price: 600,
        unit: 'hr',
        imageUrl: toyato
      }
    ]
  },
  {
    name: 'SUVs',

    description: 'Spacious, versatile, ready for family adventures.',
    icon: Car,
    imageUrl: suv,
    models: [
      {
        name: 'Hyundai Creta',
        price: 700,
        unit: 'hr',
        imageUrl: creata
      },
      {
        name: 'Kia Seltos',
        price: 720,
        unit: 'hr',
        imageUrl: seltos
      },
      {
        name: 'Tata Nexon',
        price: 650,
        unit: 'hr',
        imageUrl: tatanexon
      },
      {
        name: 'BMW X1',
        price: 1500,
        unit: 'hr',
        imageUrl: bmwx
      }
    ]
  }
];


const bikeTypes = [
  {
    name: 'Popular Bikes',
    description: 'Top bikes from Indian manufacturers for city and highway rides.',
    icon: Bike,
    imageUrl: hero,
    models: [
      {
        name: 'Bajaj Pulsar 150',
        price: 150,
        unit: 'hr',
        imageUrl: pulsar
      },
      {
        name: 'TVS Apache RTR 160',
        price: 160,
        unit: 'hr',
        imageUrl: apache
      },
      {
        name: 'Hero Splendor Plus',
        price: 100,
        unit: 'hr',
        imageUrl: hero
      },
      {
        name: 'pulsar Raider',
        price: 180,
        unit: 'hr',
        imageUrl: raider
      },
      {
        name: 'Royal Enfield Classic 350',
        price: 200,
        unit: 'hr',
        imageUrl: royal
      }
    ]
  }
];


// --- Vehicle Card ---
function VehicleCategoryCard({ name, description, imageUrl, icon: Icon, models, categoryName, onModelSelect, navigate }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleModelClick = (model) => {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (!loggedInUser) {
      navigate('/signup');
      return;
    }
    onModelSelect(model);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden transition-all duration-300">
      <div className="flex flex-col md:flex-row">
        <img src={imageUrl} alt={name} className="w-full md:w-1/3 h-48 md:h-auto object-cover" />
        <div className="p-6 flex flex-col justify-between flex-1">
          <div>
            <div className="flex items-center mb-2">
              <Icon className="h-6 w-6 mr-2 text-blue-600 dark:text-blue-400" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{name}</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">{description}</p>
          </div>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center justify-center w-full md:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Select {categoryName}
            <ChevronDown className={`h-5 w-5 ml-2 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {isDropdownOpen && (
        <div className="bg-gray-50 dark:bg-gray-800/50 p-4 border-t border-gray-200 dark:border-gray-700 grid md:grid-cols-2 gap-4">
          {models.map((model) => (
            <div
              key={model.name}
              onClick={() => handleModelClick(model)}
              className="flex items-center gap-4 p-3 bg-white dark:bg-gray-700 rounded-lg cursor-pointer hover:scale-105 hover:shadow-lg transition-transform"
            >
              <img
                src={model.imageUrl}
                alt={model.name}
                className="w-20 h-20 object-cover rounded-lg"
              />
              <div className="flex-1">
                <h5 className="text-gray-800 dark:text-gray-200 font-semibold">{model.name}</h5>
                <p className="text-blue-600 dark:text-blue-400 font-bold">₹{model.price}/{model.unit}</p>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

// --- Booking Form ---
function BookingForm({ vehicle, onClose }) {
  const [days, setDays] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    aadhaar: '',
    license: '',
    fromDate: '',
    toDate: ''
  });

  const [offerCode, setOfferCode] = useState('');
  const [discount, setDiscount] = useState(0);
  const promoCodes = {
    RIDE10: 0.1, // 10% discount
    SAVE50: 0.5,  // Flat ₹50 discount
    FAST5: 0.05  // 5% discount
  };
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [codeMessage, setCodeMessage] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  useEffect(() => {
    if (formData.fromDate && formData.toDate) {
      const from = new Date(formData.fromDate);
      const to = new Date(formData.toDate);
      const diffTime = Math.abs(to - from);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) || 1;
      setDays(diffDays);
    }
  }, [formData.fromDate, formData.toDate]);

  const totalPrice = vehicle.unit === 'hr'
    ? vehicle.price * 24 * days
    : vehicle.price * days;

  const finalPrice = totalPrice - discount;

  // Inside BookingForm component

  // Apply offer code
  const applyOfferCode = () => {
    const code = offerCode.toUpperCase().trim();
    if (promoCodes[code] !== undefined) {
      if (promoCodes[code] < 1) {
        setDiscount(Math.round(totalPrice * promoCodes[code]));
      } else {
        setDiscount(promoCodes[code]);
      }
      setCodeMessage(`Promo applied! You saved ₹${discount.toLocaleString('en-IN')}`);
    } else {
      setDiscount(0);
      setCodeMessage('Invalid promo code');
    }
  };

  // Autocomplete suggestions
  const filteredSuggestions = Object.keys(promoCodes).filter(c =>
    c.startsWith(offerCode.toUpperCase()) && offerCode.length > 0
  );


  const handleSubmit = (e) => {
    e.preventDefault();
    const newBooking = {
      vehicle: vehicle.name,
      price: vehicle.price,
      unit: vehicle.unit,
      days,
      total: totalPrice,
      discount,
      finalTotal: finalPrice,
      ...formData
    };

    const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    existingBookings.push(newBooking);
    localStorage.setItem('bookings', JSON.stringify(existingBookings));
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-2xl mx-auto p-8 bg-white dark:bg-gray-800 rounded-lg shadow-xl text-center">
        <h2 className="text-3xl font-bold text-green-600 dark:text-green-400 mb-4">Booking Successful!</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          Thank you, {formData.name}. Your booking for {vehicle.name} is confirmed.
        </p>
        <button onClick={onClose} className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          Book Another Vehicle
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-8 rounded-lg shadow-xl relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: 'url(https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg)' }}
      ></div>
      <div className="relative bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">{vehicle.name} Booking</h2>
        <form onSubmit={handleSubmit} className="space-y-10 bg-white dark:bg-gray-900 p-8 rounded-3xl shadow-2xl transition-all duration-500">
          <div className="grid md:grid-cols-2 gap-10">
            {/* User Info */}
            <div className="space-y-6">
              <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-4 border-b-2 border-indigo-500 inline-block pb-1">User Information</h3>
              <div>
                <label className="block text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Full Name</label>
                <input name="name" value={formData.name} onChange={handleChange} required className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-2xl focus:ring-4 focus:ring-indigo-400 transition-all duration-300 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
              </div>
              <div>
                <label className="block text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Address</label>
                <textarea name="address" value={formData.address} onChange={handleChange} required className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-2xl focus:ring-4 focus:ring-indigo-400 transition-all duration-300 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Aadhaar</label>
                  <input name="aadhaar" value={formData.aadhaar} onChange={handleChange} required pattern="\d{12}" className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-2xl focus:ring-4 focus:ring-indigo-400 transition-all duration-300 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
                </div>
                <div>
                  <label className="block text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">License</label>
                  <input name="license" value={formData.license} onChange={handleChange} required className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-2xl focus:ring-4 focus:ring-indigo-400 transition-all duration-300 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
                </div>
              </div>
            </div>

            {/* Booking Info */}
            <div className="space-y-6">
              <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-4 border-b-2 border-indigo-500 inline-block pb-1">Booking Information</h3>

              {/* From & To Dates */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">From Date</label>
                  <input type="date" name="fromDate" value={formData.fromDate} onChange={handleChange} required className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-2xl focus:ring-4 focus:ring-indigo-400 transition-all duration-300 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
                </div>
                <div>
                  <label className="block text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">To Date</label>
                  <input type="date" name="toDate" value={formData.toDate} onChange={handleChange} required className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-2xl focus:ring-4 focus:ring-indigo-400 transition-all duration-300 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100" />
                </div>
              </div>

              {/* Days Input */}
              <input type="number" value={days} readOnly className="w-full border border-gray-300 dark:border-gray-600 p-3 rounded-2xl bg-gray-100 dark:bg-gray-700 cursor-not-allowed text-gray-800 dark:text-gray-300" />

              {/* Offer Code */}
              <div className="mt-4 relative">
                <label className="block text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">Offer Code</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter promo code"
                    value={offerCode}
                    onChange={(e) => {
                      setOfferCode(e.target.value);
                      setCodeMessage('');
                    }}
                    className="flex-1 border border-gray-300 dark:border-gray-600 p-3 rounded-2xl focus:ring-4 focus:ring-indigo-400 transition-all duration-300 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                  />
                  <button
                    type="button"
                    onClick={applyOfferCode}
                    className="px-6 py-3 bg-green-600 text-white rounded-2xl hover:bg-green-700 transition-colors"
                  >
                    Apply
                  </button>
                </div>

                {/* Autocomplete Suggestions */}
                {filteredSuggestions.length > 0 && (
                  <ul className="absolute z-10 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 mt-1 rounded-xl w-full max-h-40 overflow-auto">
                    {filteredSuggestions.map((s) => (
                      <li
                        key={s}
                        onClick={() => setOfferCode(s)}
                        className="p-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                )}

                {codeMessage && (
                  <p className={`mt-2 font-semibold ${discount > 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {codeMessage}
                  </p>
                )}
              </div>


              {/* Booking Summary */}
              <div className="p-6 bg-gradient-to-br from-indigo-100 to-blue-100 dark:from-gray-800 dark:to-gray-700 rounded-3xl shadow-2xl hover:scale-105 transition-transform duration-300">
                <h4 className="text-2xl font-bold text-indigo-700 dark:text-indigo-300 mb-4">Booking Summary</h4>
                <div className="flex justify-between text-lg text-gray-800 dark:text-gray-200 mb-1">
                  <span className="font-medium">{vehicle.name}</span>
                  <span className="font-semibold text-indigo-600 dark:text-indigo-400">₹{vehicle.price}/{vehicle.unit}</span>
                </div>
                <div className="flex justify-between text-gray-700 dark:text-gray-300 mb-1">
                  <span>Days</span>
                  <span>{days}</span>
                </div>
                <div className="flex justify-between text-gray-700 dark:text-gray-300 mb-1">
                  <span>Discount</span>
                  <span>₹{discount}</span>
                </div>
                <div className="border-t border-gray-300 dark:border-gray-600 my-2"></div>
                <div className="flex justify-between font-bold text-gray-900 dark:text-gray-100 text-xl">
                  <span>Total</span>
                  <span className="text-indigo-600 dark:text-indigo-400">₹{finalPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center pt-6">
            <button type="submit" className="w-1/2 px-8 py-4 bg-green-600 text-white text-lg font-bold rounded-2xl hover:bg-green-700 transition-all duration-300 shadow-lg">
              Confirm & Book
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// --- Main Vehicles Page ---
export default function VehiclesPage() {
  const navigate = useNavigate();
  const [view, setView] = useState('main');
  const [bookingVehicle, setBookingVehicle] = useState(null);

  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (!loggedInUser) navigate('/signup');
  }, [navigate]);

  const renderMainView = () => (
    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      <div onClick={() => setView('cars')} className="p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg cursor-pointer hover:scale-105 transition-transform">
        <div className="flex justify-center h-48 mb-6"><Car className="h-24 w-24 text-blue-600 dark:text-blue-400" /></div>
        <h3 className="text-center text-2xl font-bold text-gray-900 dark:text-white">Cars</h3>
      </div>
      <div onClick={() => setView('bikes')} className="p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg cursor-pointer hover:scale-105 transition-transform">
        <div className="flex justify-center h-48 mb-6"><Bike className="h-24 w-24 text-blue-600 dark:text-blue-400" /></div>
        <h3 className="text-center text-2xl font-bold text-gray-900 dark:text-white">Bikes</h3>
      </div>
    </div>
  );

  const renderCarsView = () => (
    <>
      <button onClick={() => setView('main')} className="text-blue-600 mb-4 flex items-center"><ArrowLeft className="mr-2" />Back</button>
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        {carTypes.map(car => (
          <VehicleCategoryCard key={car.name} {...car} categoryName="Car" onModelSelect={setBookingVehicle} navigate={navigate} />
        ))}
      </div>
    </>
  );

  const renderBikesView = () => (
    <>
      <button onClick={() => setView('main')} className="text-blue-600 mb-4 flex items-center"><ArrowLeft className="mr-2" />Back</button>
      <div className="max-w-4xl mx-auto flex flex-col gap-8">
        {bikeTypes.map(bike => (
          <VehicleCategoryCard key={bike.name} {...bike} categoryName="Bike" onModelSelect={setBookingVehicle} navigate={navigate} />
        ))}
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 font-sans">
      <NavbarPlaceholder />
      <div className="max-w-7xl mx-auto px-4 py-12">
        {bookingVehicle ? (
          <BookingForm vehicle={bookingVehicle} onClose={() => setBookingVehicle(null)} />
        ) : (
          view === 'main' ? renderMainView() :
            view === 'cars' ? renderCarsView() :
              view === 'bikes' ? renderBikesView() : null
        )}
      </div>
    </div>
  );
}
